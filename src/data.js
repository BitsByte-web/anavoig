// Todo o conteúdo do site fica aqui. Fonte: Instagram @anavoig.aguiar (bio + legendas) e bio.site/ANAVOIG.
// Itens marcados com TODO precisam ser confirmados com a cliente.

export const contact = {
  whatsapp: '5531987169139',
  whatsappDisplay: '(31) 98716-9139',
  email: 'contato.anavoig@gmail.com',
  agency: { handle: '@base_mgt', url: 'https://www.instagram.com/base_mgt/' },
  instagram: { handle: '@anavoig.aguiar', url: 'https://www.instagram.com/anavoig.aguiar/' },
  tiktok: { handle: '@anavoig.aguiar', url: 'https://www.tiktok.com/@anavoig.aguiar' },
  // o link do bio.site está quebrado (pinterest.com/https://pin.it/...); usamos o pin.it direto
  pinterest: { handle: 'Pinterest', url: 'https://pin.it/3oAKn6uGQ' },
}

export const stats = {
  followers: '14,7 mil', // Instagram, dez/2026
  followersEn: '14.7K',
  posts: '606',
  // TODO: alcance médio, engajamento, seguidores no TikTok e público (idade/cidades) — pedir prints do Insights
}

// TODO: confirmar todas as medidas com a cliente/agência. Só "cabelo" é visível nas fotos.
export const measures = [
  { k: { pt: 'Altura', en: 'Height' }, v: null },
  { k: { pt: 'Busto', en: 'Bust' }, v: null },
  { k: { pt: 'Cintura', en: 'Waist' }, v: null },
  { k: { pt: 'Quadril', en: 'Hips' }, v: null },
  { k: { pt: 'Manequim', en: 'Dress' }, v: null },
  { k: { pt: 'Calçado', en: 'Shoes' }, v: null },
  { k: { pt: 'Olhos', en: 'Eyes' }, v: null },
  { k: { pt: 'Cabelo', en: 'Hair' }, v: { pt: 'Platinado, curto', en: 'Platinum, short' } },
]

// Sequência do flash (seção fixada no scroll). Cada disparo revela um trabalho.
export const shots = [
  {
    img: '/img/spfw-forca.webp',
    title: 'SPFW',
    sub: { pt: 'Desfile · Força Studio', en: 'Runway · Força Studio' },
    credit: '@spfw @forcastudio',
  },
  {
    img: '/img/pedro-sampaio-the-town.webp',
    title: 'Pedro Sampaio',
    sub: { pt: 'Job · The Town Festival', en: 'Job · The Town Festival' },
    credit: '@pedrosampaio @thetownfestival',
  },
  {
    img: '/img/fati-studios-ss26.webp',
    title: 'Fati Studios',
    sub: { pt: 'Campanha SS’26 Libertación', en: 'SS’26 Libertación campaign' },
    credit: 'Photo @lazarodeusdedith · DC @pedroobrandao',
  },
  {
    img: '/img/mabre-editorial.webp',
    title: 'Mabre',
    sub: { pt: 'Editorial de campanha', en: 'Campaign editorial' },
    credit: 'Foto @camilamarcarini · DC @rayannedias',
  },
  {
    img: '/img/minas-fashion-week.webp',
    title: 'Minas Fashion Week',
    sub: { pt: 'Desfile · Re.trama', en: 'Runway · Re.trama' },
    credit: '@re.trama @minasfashionweekoficial',
  },
  {
    img: '/img/high-company.webp',
    title: 'HIGH Company',
    sub: { pt: 'Shooting', en: 'Shoot' },
    credit: 'Ph @joshvellis',
  },
]

// Hero: o clique no flash alterna entre estas
export const heroShots = ['/img/hero-couro.webp', '/img/perfil-platinado.webp', '/img/angel-pb.webp']

export const works = [
  {
    group: { pt: 'Passarela', en: 'Runway' },
    items: [
      { name: 'SPFW', detail: 'Força Studio', img: '/img/spfw-forca-2.webp' },
      { name: 'SPFW', detail: 'Al.Ter Custom', img: '/img/spfw-altercustom.webp' },
      { name: 'Minas Fashion Week', detail: 'Re.trama', img: '/img/minas-fashion-week.webp' },
    ],
  },
  {
    group: { pt: 'Campanhas & editoriais', en: 'Campaigns & editorials' },
    items: [
      { name: 'Fati Studios', detail: 'SS’26 Libertación', img: '/img/fati-studios-ss26.webp' },
      { name: 'Mabre', detail: { pt: 'Editorial', en: 'Editorial' }, img: '/img/mabre-off-white.webp' },
      { name: 'HIGH Company', detail: 'Shooting', img: '/img/high-company.webp' },
      { name: 'Diesel Brasil', detail: '@diesel_brasil', img: '/img/diesel.webp' },
      { name: 'Boma', detail: '@weare_boma', img: '/img/boma.webp' },
      { name: 'Lab Xeque-Mate', detail: { pt: 'Coleção BH', en: 'BH collection' }, img: '/img/xeque-mate.webp' },
    ],
  },
  {
    group: { pt: 'Música & shows', en: 'Music & shows' },
    items: [
      { name: 'Pedro Sampaio', detail: 'The Town Festival', img: '/img/pedro-sampaio-the-town.webp' },
      { name: 'Lagum', detail: 'Ph @brenogaltier', img: '/img/lagum-cello.webp' },
    ],
  },
  {
    group: { pt: 'Aprovada para', en: 'Booked for' },
    items: [
      { name: 'Oral-B', detail: { pt: 'Aprovada pelas polas', en: 'Booked from polas' }, img: '/img/polas-digitais.webp' },
      { name: 'Avon', detail: { pt: 'Aprovada pelas polas', en: 'Booked from polas' }, img: '/img/polas-digitais.webp' },
      { name: 'Sicoob', detail: { pt: 'Aprovada pelas polas', en: 'Booked from polas' }, img: '/img/polas-digitais.webp' },
    ],
  },
]

// Marcas com publis/parcerias no feed (legendas com cupom, #ad ou *publi)
export const brands = [
  'SHEIN', 'C&A', 'PUMA × Your ID', 'New Balance', 'ASICS', 'Bershka', 'Droper', 'The Saint',
  'Mabre', 'Miw', 'Souu', 'Ace', 'Soho', 'Agui', 'Monteleste', 'Boê', 'Just Scuzzi',
]

// Galeria. cat: ed = editorial, rw = passarela/evento, ls = lifestyle
export const gallery = [
  { img: '/img/hero-couro.webp', cat: 'ed', credit: 'Ph @romulomonteeiro_' },
  { img: '/img/costas-pb.webp', cat: 'ed', credit: '@anavoig.aguiar' },
  { img: '/img/boxe-rosa.webp', cat: 'ed', credit: { pt: 'Make, styling, foto e direção: Anavoig', en: 'Make-up, styling, photo & direction: Anavoig' } },
  { img: '/img/spfw-forca-2.webp', cat: 'rw', credit: '@spfw @forcastudio' },
  { img: '/img/couro-mandruca.webp', cat: 'ed', credit: 'Ph @mandruca' },
  { img: '/img/vitor-conza.webp', cat: 'ed', credit: 'Ph @vitorconza' },
  { img: '/img/lagum-cello.webp', cat: 'ed', credit: 'Ph @brenogaltier · @lagumoficial' },
  { img: '/img/mabre-off-white.webp', cat: 'ed', credit: 'Mabre · Foto @camilamarcarini' },
  { img: '/img/pink-hair.webp', cat: 'ed', credit: 'Pink hair' },
  { img: '/img/romulo-shooting.webp', cat: 'ed', credit: 'Ph @romulomonteeiro_' },
  { img: '/img/spfw-altercustom.webp', cat: 'rw', credit: '@spfw · look @al.tercustom' },
  { img: '/img/retrato-phandbz.webp', cat: 'ed', credit: 'Ph @phandbz' },
  { img: '/img/angel-pb.webp', cat: 'ed', credit: 'Angel' },
  { img: '/img/rick-owens.webp', cat: 'ls', credit: '@rickowensonline' },
  { img: '/img/lace-miw.webp', cat: 'ed', credit: '@miw.br' },
  { img: '/img/polas-samantag.webp', cat: 'ed', credit: 'Polas by @samantagstudios' },
  { img: '/img/cea-paulista.webp', cat: 'rw', credit: { pt: 'Inauguração C&A Paulista', en: 'C&A Paulista opening' } },
  { img: '/img/renda-miw.webp', cat: 'ls', credit: '@miw.br' },
  { img: '/img/pelo-branco.webp', cat: 'ls', credit: 'Bershka' },
  { img: '/img/monteleste.webp', cat: 'ls', credit: '@monteleste' },
  { img: '/img/boma.webp', cat: 'ed', credit: '@weare_boma · @superagenciabr' },
  { img: '/img/justscuzzi.webp', cat: 'ls', credit: '@justscuzzi' },
  { img: '/img/grey-day-nb.webp', cat: 'rw', credit: 'Grey Day · New Balance' },
  { img: '/img/look-mabre.webp', cat: 'ls', credit: 'Mabre · Miw · Bershka' },
  { img: '/img/soho.webp', cat: 'ls', credit: '@soho_3s' },
  { img: '/img/boe.webp', cat: 'ls', credit: '@boeloja' },
  { img: '/img/rbsv.webp', cat: 'ed', credit: 'RBSV Edition' },
]

export const t = {
  pt: {
    nav: { portfolio: 'Portfólio', works: 'Trabalhos', card: 'Medidas', kit: 'Media kit', contact: 'Contato' },
    cta: 'Solicitar media kit',
    menu: { open: 'Abrir menu', close: 'Fechar menu' },
    ctaShort: 'Media kit',
    hero: {
      kicker: 'Modelo · Belo Horizonte / São Paulo',
      line: 'Giovana Aguiar, lida ao contrário.',
      fire: 'Toque no flash para disparar',
      fireTouch: 'Toque na foto para disparar',
      scroll: 'Role para disparar',
      ready: 'Pronto',
      charging: 'Carregando',
    },
    seq: { label: 'Na luz', title: 'Cada disparo, um trabalho.', of: 'de', standby: 'Flash armado', standbyHint: 'Role ou aguarde o disparo' },
    loader: { charging: 'Carregando o flash', ready: 'Pronto' },
    about: {
      label: 'Sobre',
      title: ['Anavoig é', 'Giovana', 'de trás para frente.'],
      body: [
        'Giovana Aguiar é modelo e trabalha entre Belo Horizonte e São Paulo. Já desfilou na SPFW e na Minas Fashion Week, fez campanha para marcas mineiras e paulistas e foi aprovada para trabalhos como Oral-B, Avon, Sicoob e Pedro Sampaio.',
        'Além de posar, cria: em projetos autorais ela assina make, styling, fotografia e direção.',
      ],
      agency: 'Agenciamento',
    },
    card: { label: 'Comp card', title: 'Medidas', pending: 'a confirmar', polas: 'Polas / digitais' },
    works: { label: 'Trabalhos', title: 'Passarela, campanha, palco.' },
    gallery: { label: 'Portfólio', title: 'Book', all: 'Tudo', ed: 'Editorial', rw: 'Passarela & eventos', ls: 'Lifestyle', close: 'Fechar', prev: 'Anterior', next: 'Próxima' },
    kit: {
      label: 'Media kit',
      title: 'Uma audiência que gosta de moda.',
      followers: 'seguidores no Instagram',
      posts: 'publicações',
      verified: 'perfil verificado',
      brandsTitle: 'Marcas que já passaram pelo feed',
      formatsTitle: 'Formatos',
      formats: ['Reels', 'Stories', 'Post no feed', 'Cupom exclusivo', 'Presença em evento', 'Conteúdo UGC'],
    },
    form: {
      label: 'Contato',
      title: 'Vamos fotografar?',
      lead: 'Conte sobre o projeto. A mensagem abre no WhatsApp, pronta para enviar.',
      name: 'Seu nome',
      brand: 'Marca / empresa',
      type: 'Tipo de trabalho',
      types: ['Campanha', 'Editorial', 'Desfile', 'Publi / UGC', 'Evento', 'Media kit'],
      date: 'Data prevista',
      msg: 'Detalhes',
      preview: 'Prévia da mensagem',
      send: 'Abrir no WhatsApp',
      errName: 'Diga seu nome para a Giovana saber quem é.',
      errBrand: 'Qual marca ou empresa?',
      errType: 'Escolha um tipo de trabalho.',
      hello: 'Olá, Giovana! Vim pelo seu site.',
      lName: 'Nome', lBrand: 'Marca', lType: 'Trabalho', lDate: 'Data', lMsg: 'Detalhes',
      or: 'ou fale por',
      head: 'Briefing',
      headNote: 'Resposta pelo WhatsApp',
      phName: 'Como podemos te chamar?',
      phBrand: 'Marca, agência ou estúdio',
      phMsg: 'Conceito, local, cachê, uso de imagem…',
      phDate: 'dd/mm/aaaa',
      required: 'obrigatório',
      errDateFormat: 'Use o formato dd/mm/aaaa.',
      errDateInvalid: 'Essa data não existe.',
      errDatePast: 'Escolha uma data a partir de hoje.',
      errDateFar: 'Escolha uma data nos próximos 2 anos.',
    },
    footer: { dev: 'Desenvolvido por' },
  },
  en: {
    nav: { portfolio: 'Portfolio', works: 'Work', card: 'Stats', kit: 'Media kit', contact: 'Contact' },
    cta: 'Request media kit',
    menu: { open: 'Open menu', close: 'Close menu' },
    ctaShort: 'Media kit',
    hero: {
      kicker: 'Model · Belo Horizonte / São Paulo',
      line: 'Giovana Aguiar, spelled backwards.',
      fire: 'Tap the strobe to fire',
      fireTouch: 'Tap the photo to fire',
      scroll: 'Scroll to fire',
      ready: 'Ready',
      charging: 'Charging',
    },
    seq: { label: 'In the light', title: 'Every flash, a job.', of: 'of', standby: 'Strobe armed', standbyHint: 'Scroll or wait for the flash' },
    loader: { charging: 'Charging the strobe', ready: 'Ready' },
    about: {
      label: 'About',
      title: ['Anavoig is', 'Giovana', 'spelled backwards.'],
      body: [
        'Giovana Aguiar is a model working between Belo Horizonte and São Paulo, Brazil. She has walked São Paulo Fashion Week and Minas Fashion Week, shot campaigns for Brazilian labels and was booked for Oral-B, Avon, Sicoob and Pedro Sampaio.',
        'She also creates: on personal projects she signs make-up, styling, photography and direction.',
      ],
      agency: 'Management',
    },
    card: { label: 'Comp card', title: 'Measurements', pending: 'to confirm', polas: 'Polas / digitals' },
    works: { label: 'Work', title: 'Runway, campaign, stage.' },
    gallery: { label: 'Portfolio', title: 'Book', all: 'All', ed: 'Editorial', rw: 'Runway & events', ls: 'Lifestyle', close: 'Close', prev: 'Previous', next: 'Next' },
    kit: {
      label: 'Media kit',
      title: 'An audience that loves fashion.',
      followers: 'Instagram followers',
      posts: 'posts',
      verified: 'verified profile',
      brandsTitle: 'Brands featured on her feed',
      formatsTitle: 'Formats',
      formats: ['Reels', 'Stories', 'Feed post', 'Exclusive coupon', 'Event appearance', 'UGC content'],
    },
    form: {
      label: 'Contact',
      title: 'Shall we shoot?',
      lead: 'Tell us about the project. The message opens in WhatsApp, ready to send.',
      name: 'Your name',
      brand: 'Brand / company',
      type: 'Type of job',
      types: ['Campaign', 'Editorial', 'Runway', 'Paid post / UGC', 'Event', 'Media kit'],
      date: 'Planned date',
      msg: 'Details',
      preview: 'Message preview',
      send: 'Open in WhatsApp',
      errName: 'Tell Giovana who you are.',
      errBrand: 'Which brand or company?',
      errType: 'Pick a type of job.',
      hello: 'Hi Giovana! I found you through your website.',
      lName: 'Name', lBrand: 'Brand', lType: 'Job', lDate: 'Date', lMsg: 'Details',
      or: 'or reach out via',
      head: 'Briefing',
      headNote: 'Reply via WhatsApp',
      phName: 'What should we call you?',
      phBrand: 'Brand, agency or studio',
      phMsg: 'Concept, location, fee, image rights…',
      phDate: 'dd/mm/yyyy',
      required: 'required',
      errDateFormat: 'Use the dd/mm/yyyy format.',
      errDateInvalid: 'That date does not exist.',
      errDatePast: 'Pick a date from today on.',
      errDateFar: 'Pick a date within the next 2 years.',
    },
    footer: { dev: 'Developed by' },
  },
}

// helper: aceita string ou {pt,en}
export const tr = (v, lang) => (v && typeof v === 'object' ? v[lang] ?? v.pt : v)
