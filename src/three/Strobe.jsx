import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { flash } from '../flash'

const HEAD_Y = 2.0 // altura da cabeça do flash no GLB (modelado no Blender)

function Env() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.45
    return () => { env.dispose(); pm.dispose() }
  }, [gl, scene])
  return null
}

// cone de luz aditivo, visível só no disparo
function makeCone() {
  const geo = new THREE.CylinderGeometry(0.42, 2.6, 5, 48, 1, true)
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uE: { value: 0 } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.);
      vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uE; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along=vUv.y; float rim=pow(abs(dot(vN,vV)),1.4);
      float a=uE*along*along*rim*0.5; gl_FragColor=vec4(vec3(1.,.985,.96)*a,a); }`,
  })
  const m = new THREE.Mesh(geo, mat)
  m.rotation.x = -Math.PI / 2
  m.position.z = 0.15 + 2.5
  m.renderOrder = 10
  return m
}

// posição/escala da cabeça do flash conforme o modo e a orientação da tela
function place(mode, v, mobile) {
  const portrait = v.width < v.height * 0.95
  if (mode === 'hero') {
    if (portrait) {
      const s = Math.min(v.width * 0.5, v.height * 0.3)
      return { x: v.width * 0.5 - s * 0.55, y: v.height * 0.5 - s * 0.95, s, ry: -1.0, rx: 0.3 }
    }
    const s = Math.min(v.height * 0.62, v.width * 0.36)
    return { x: v.width * 0.27, y: v.height * 0.1, s, ry: -1.25, rx: 0.04 }
  }
  // seq — no celular o canvas é uma faixa larga e baixa acima da foto
  if (mobile) {
    const s = Math.min(v.height * 0.95, v.width * 0.42)
    return { x: -v.width * 0.2, y: v.height * 0.02, s, ry: 0.9, rx: 0.5 }
  }
  const s = Math.min(v.height * 0.66, v.width * 0.72)
  return { x: -v.width * 0.06, y: v.height * 0.06, s, ry: 1.0, rx: 0.06 }
}

function StrobeModel({ channel, mode, onReady, onTap, follow, mobile }) {
  const gltf = useLoader(GLTFLoader, '/strobe.glb')
  const { viewport } = useThree()
  const group = useRef()
  const st = useRef({ e: 0, lamp: 1, ry: 0, rx: 0 })

  const rig = useMemo(() => {
    const scene = gltf.scene.clone(true)
    let tube, glass
    scene.traverse((o) => {
      if (!o.isMesh) return
      if (o.material?.name === 'FlashTube') {
        o.material = o.material.clone(); tube = o.material
        tube.emissive = new THREE.Color(1, 0.97, 0.92)
        tube.toneMapped = false
      }
      if (o.material?.name === 'Silver') {
        // interior do refletor: prata acetinada, clara mesmo com pouca luz
        o.material.color.set('#e9e9ec'); o.material.metalness = 0.35; o.material.roughness = 0.32
      }
      if (o.material?.name === 'Glass') {
        o.material = o.material.clone(); glass = o.material
        glass.emissive = new THREE.Color(1, 0.78, 0.5)
        glass.transparent = true; glass.opacity = 0.9
      }
    })
    const head = scene.getObjectByName('Head')
    const cone = makeCone()
    const light = new THREE.PointLight(0xfff6ea, 0, 0, 2)
    light.position.set(0, 0, 0.7)
    head.add(cone); head.add(light)
    scene.position.y = -HEAD_Y
    return { scene, tube, glass, head, cone, light, headRot: head.rotation.clone() }
  }, [gltf])

  useEffect(() => { onReady?.() }, [rig]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const off = flash.on(channel, () => { st.current.e = 1; st.current.lamp = 0 })
    return off
  }, [channel])

  const p = place(mode, viewport, mobile)

  useFrame((state, dt) => {
    const s = st.current
    const d = Math.min(dt, 0.05)
    s.e *= Math.exp(-d * 6.5)
    s.lamp = Math.min(1, s.lamp + d * 0.7)
    rig.tube.emissiveIntensity = 1.2 + s.e * 70
    rig.glass.emissiveIntensity = 0.15 + s.lamp * s.lamp * 1.4 + s.e * 25
    rig.light.intensity = s.e * 90
    rig.cone.material.uniforms.uE.value = s.e
    rig.cone.visible = s.e > 0.01
    // mira: base do modo + ponteiro (só onde segue o mouse) + respiro leve
    const t = state.clock.elapsedTime
    const tx = follow ? state.pointer.x * 0.22 : 0
    const ty = follow ? -state.pointer.y * 0.12 : 0
    s.ry += (p.ry + tx + Math.sin(t * 0.4) * 0.03 - s.ry) * Math.min(1, d * 3)
    s.rx += (p.rx + ty + Math.sin(t * 0.55) * 0.015 - s.rx) * Math.min(1, d * 3)
    const g = group.current
    g.position.set(p.x, p.y, 0)
    g.scale.setScalar(p.s)
    g.rotation.y = s.ry
    rig.head.rotation.x = rig.headRot.x + s.rx
  })

  return (
    <group ref={group}>
      <primitive
        object={rig.scene}
        onClick={onTap ? (e) => { e.stopPropagation(); if (e.delta <= 4) onTap() } : undefined}
      />
    </group>
  )
}

export default function Strobe({ channel, mode, onReady, onTap, follow = false, className }) {
  const wrap = useRef()
  const [visible, setVisible] = useState(false)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} className={className} aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 6], fov: 30 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Env />
        <ambientLight intensity={0.12} />
        <directionalLight position={[-3, 4, -4]} intensity={3.2} color="#dfe6ff" />
        <directionalLight position={[3, 1.5, 4]} intensity={0.55} />
        <StrobeModel channel={channel} mode={mode} onReady={onReady} onTap={onTap} follow={follow} mobile={mobile} />
      </Canvas>
    </div>
  )
}
