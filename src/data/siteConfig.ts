/**
 * Configuração centralizada do site — Túlio Martins | Mestre Churrasqueiro.
 *
 * Para adicionar novas fotos à galeria, basta inserir um novo item em GALLERY_ITEMS.
 * Para atualizar o telefone de WhatsApp, altere apenas WHATSAPP_NUMBER_DIGITS.
 */

export const SITE_CONFIG = {
  brandName: 'Túlio Martins',
  displayTitle: 'Túlio Mestre Churrasqueiro',
  handle: '@tuliomartinsbbq',
  profession: 'Churrasqueiro Profissional',
  region: 'João Monlevade e região',
  clientsServed: '1.700+',
  whatsappNumberDigits: '5531999674871',
  whatsappDisplay: '(31) 99967-4871',
  instagramUrl: 'https://www.instagram.com/tuliomartinsbbq/?hl=pt_BR',
  defaultMessage:
    'Olá! Vi seu site e gostaria de solicitar um orçamento para um churrasco.',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.defaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberDigits}?text=${message}`;
}

export interface PhotoAsset {
  src: string;
  fallbackSrc: string;
  alt: string;
}

export const PHOTOS = {
  hero: {
    src: '/src/assets/photos/hero.jpg',
    fallbackSrc: 'https://i.imgur.com/p7Czh6Hh.jpg',
    alt: 'Túlio Martins preparando e afiando a faca diante da tábua de cortes em evento ao ar livre',
  },
  about: {
    src: '/src/assets/photos/so5t.jpg',
    fallbackSrc: 'https://i.imgur.com/So5THb2h.jpg',
    alt: 'Túlio Martins de avental de couro ao lado da churrasqueira artesanal com cortes na brasa',
  },
  carvingDay: {
    src: '/src/assets/photos/1pyq.jpg',
    fallbackSrc: 'https://i.imgur.com/1PYQC2mh.jpg',
    alt: 'Corte preciso de carne assada na tábua profissional durante evento diurno',
  },
  carvingNight: {
    src: '/src/assets/photos/8lzs.jpg',
    fallbackSrc: 'https://i.imgur.com/8LzSR0ah.jpg',
    alt: 'Túlio Martins fatiando carnes diretamente para os convidados em evento noturno',
  },
  emberClose: {
    src: '/src/assets/photos/hvwj.jpg',
    fallbackSrc: 'https://i.imgur.com/hVwJ9ESh.jpg',
    alt: 'Brasa viva sob grelhas com carnes, peça de porco enrolada, pimentões e cebolas roxas',
  },
  grillNightRig: {
    src: '/src/assets/photos/pytu.jpg',
    fallbackSrc: 'https://i.imgur.com/PYTUoh1h.jpg',
    alt: 'Estrutura completa de churrasqueira vertical em funcionamento durante evento noturno',
  },
  grillNightDetail: {
    src: '/src/assets/photos/ugaj.jpg',
    fallbackSrc: 'https://i.imgur.com/uGAjaVih.jpg',
    alt: 'Detalhes de carnes, linguiças na grelha e preparo artesanal sob iluminação quente',
  },
  grillDayRig: {
    src: '/src/assets/photos/g3d8.jpg',
    fallbackSrc: 'https://i.imgur.com/G3D8iDOh.jpg',
    alt: 'Churrasco ao ar livre com linguiças enroladas, abacaxis, legumes e pururuca sobre a brasa',
  },
  grillPineapples: {
    src: '/src/assets/photos/etja.jpg',
    fallbackSrc: 'https://i.imgur.com/EtJanZUh.jpg',
    alt: 'Espetos recheados, linguiças e abacaxis suspensos na churrasqueira durante a noite',
  },
  firePitOutdoor: {
    src: '/src/assets/photos/b5jb.jpg',
    fallbackSrc: 'https://i.imgur.com/B5jb8S1h.jpg',
    alt: 'Fogo de chão com estrutura suspensa de frangos, abacaxis e pimentões em evento externo',
  },
  roastPresentation: {
    src: '/src/assets/photos/p1ac.jpg',
    fallbackSrc: 'https://i.imgur.com/p1AcS3ph.jpg',
    alt: 'Túlio Martins apresentando peça inteira assada na tábua em comemoração noturna',
  },
  eventCollage: {
    src: '/src/assets/photos/yuzz.jpg',
    fallbackSrc: 'https://i.imgur.com/YUZzEkUh.jpg',
    alt: 'Registro de bastidores, cortes servidos e equipe atuando em evento noturno',
  },
} satisfies Record<string, PhotoAsset>;

export const ABOUT_HIGHLIGHTS = [
  'Preparação cuidadosa',
  'Atenção à qualidade dos ingredientes',
  'Organização durante o evento',
  'Atendimento personalizado',
  'Compromisso com cada detalhe',
] as const;

export interface ExperiencePhoto {
  id: string;
  title: string;
  caption: string;
  photo: PhotoAsset;
  objectPosition?: string;
}

export const EXPERIENCE_SHOWCASE: ExperiencePhoto[] = [
  {
    id: 'brasa',
    title: 'Brasa e controle de calor',
    caption: 'Temperatura ajustada para cada corte entregar maciez e suculência no tempo certo.',
    photo: PHOTOS.emberClose,
    objectPosition: 'object-center',
  },
  {
    id: 'montagem',
    title: 'Estrutura vertical e preparo artesanal',
    caption: 'Carnes, linguiças e acompanhamentos no ponto com apresentação marcante na grelha.',
    photo: PHOTOS.grillDayRig,
    objectPosition: 'object-center',
  },
  {
    id: 'corte',
    title: 'Serviço atento na tábua',
    caption: 'Cortes fatiados na hora, mantendo o ritmo do evento e todos os convidados bem servidos.',
    photo: PHOTOS.carvingNight,
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'noite',
    title: 'Atmosfera que reúne pessoas',
    caption: 'Um preparo pensado para encantar no visual, no aroma e no sabor do começo ao fim.',
    photo: PHOTOS.grillPineapples,
    objectPosition: 'object-center',
  },
];

export interface OccasionItem {
  id: string;
  title: string;
  description: string;
  photo: PhotoAsset;
  objectPosition?: string;
  whatsappMessage: string;
  imgClassName?: string;
}

export const OCCASIONS: OccasionItem[] = [
  {
    id: 'aniversarios',
    title: 'Aniversários',
    description:
      'Curta a comemoração com família e amigos enquanto eu mantenho a brasa acesa e os cortes saindo no ponto.',
    photo: PHOTOS.carvingDay,
    objectPosition: 'object-[center_20%]',
    whatsappMessage: 'Olá! Gostaria de um orçamento para churrasco de aniversário.',
  },
  {
    id: 'confraternizacoes',
    title: 'Confraternizações',
    description:
      'Encontros de amigos, equipes ou grupos com ritmo de serviço organizado para ninguém ficar esperando.',
    photo: PHOTOS.roastPresentation,
    objectPosition: 'object-[center_18%]',
    whatsappMessage: 'Olá! Gostaria de um orçamento para uma confraternização com churrasco.',
  },
  {
    id: 'casamentos',
    title: 'Casamentos',
    description:
      'Uma experiência gastronômica marcante, cuidada com capricho e apresentação à altura do seu grande dia.',
    photo: PHOTOS.grillNightRig,
    objectPosition: 'object-center',
    whatsappMessage: 'Olá! Gostaria de solicitar um orçamento de churrasco para casamento.',
  },
  {
    id: 'corporativos',
    title: 'Eventos corporativos',
    description:
      'Pontualidade, estrutura profissional e atendimento sob medida para receber clientes e colaboradores.',
    photo: PHOTOS.firePitOutdoor,
    objectPosition: 'object-center',
    imgClassName: 'scale-[1.06]',
    whatsappMessage: 'Olá! Gostaria de um orçamento de churrasco para evento corporativo.',
  },
  {
    id: 'particulares',
    title: 'Festas particulares',
    description:
      'Do encontro intimista à grande comemoração, o formato é ajustado conforme o perfil da sua festa.',
    photo: PHOTOS.grillNightDetail,
    objectPosition: 'object-center',
    whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para festa particular.',
  },
  {
    id: 'familia',
    title: 'Churrascos em família',
    description:
      'Residências e áreas gourmet atendidas com tranquilidade para você aproveitar cada conversa à mesa.',
    photo: PHOTOS.eventCollage,
    objectPosition: 'object-top',
    whatsappMessage: 'Olá! Gostaria de um orçamento para churrasco em família.',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Fogo de chão',
    description:
      'Preparo artesanal em estrutura de fogo aberto para assados lentos, visual marcante e sabor defumado.',
  },
  {
    number: '02',
    title: 'Parrilha',
    description:
      'Cortes preparados em grelha sob brasa controlada, valorizando a crosta e a suculência de cada peça.',
  },
  {
    number: '03',
    title: 'Legumes e vegetais grelhados',
    description:
      'Acompanhamentos frescos e coloridos feitos diretamente na brasa para equilibrar o cardápio e agradar a todos.',
  },
  {
    number: '04',
    title: 'Churrasco tradicional de Espetos',
    description:
      'O clássico preparo no espeto, fatiado na hora com agilidade para manter todos os convidados bem servidos.',
  },
  {
    number: '05',
    title: 'Churrasco tradicional de Grelhas',
    description:
      'Variedade de cortes e linguiças feitos na grelha com controle preciso de altura e temperatura.',
  },
  {
    number: '06',
    title: 'Hambúrgueres',
    description:
      'Hambúrgueres preparados na brasa, opção descontraída e muito pedida em festas e confraternizações.',
  },
  {
    number: '07',
    title: 'Sobremesas na brasa',
    description:
      'Finalização doce feita no calor da churrasqueira, como frutas caramelizadas e acompanhamentos especiais.',
  },
];

export type BenefitIconKey = 'shield' | 'clock' | 'flame' | 'check' | 'users' | 'sliders';

export interface BenefitItem {
  id: string;
  icon: BenefitIconKey;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'tranquilidade',
    icon: 'shield',
    title: 'Mais tranquilidade',
    description: 'Você não precisa ficar preso à churrasqueira durante o próprio evento.',
  },
  {
    id: 'organizacao',
    icon: 'clock',
    title: 'Organização',
    description: 'Planejamento claro da execução para que os cortes saiam no momento certo.',
  },
  {
    id: 'qualidade',
    icon: 'flame',
    title: 'Qualidade',
    description: 'Atenção rigorosa ao preparo, ao ponto das carnes e à apresentação.',
  },
  {
    id: 'praticidade',
    icon: 'check',
    title: 'Praticidade',
    description: 'Atendimento direcionado às necessidades reais do local e do público.',
  },
  {
    id: 'experiencia',
    icon: 'users',
    title: 'Experiência',
    description: 'Mais tempo livre para brindar, conversar e aproveitar seus convidados.',
  },
  {
    id: 'personalizacao',
    icon: 'sliders',
    title: 'Personalização',
    description: 'Orçamento montado conforme a data, o espaço e o formato da comemoração.',
  },
];

export type GalleryCategory =
  | 'Todos'
  | 'Carnes e cortes'
  | 'Preparação'
  | 'Churrasqueira e brasa'
  | 'Eventos realizados'
  | 'Resultado final';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Todos',
  'Carnes e cortes',
  'Preparação',
  'Churrasqueira e brasa',
  'Eventos realizados',
  'Resultado final',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todos'>;
  photo: PhotoAsset;
  objectPosition?: string;
  span?: 'tall' | 'wide' | 'normal';
  imgClassName?: string;
}

/**
 * Galeria modular: para incluir uma nova foto, basta adicionar um novo objeto abaixo.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Cortes na grelha e brasa viva',
    category: 'Churrasqueira e brasa',
    photo: PHOTOS.emberClose,
    span: 'tall',
  },
  {
    id: 'gal-02',
    title: 'Churrasqueira vertical completa ao ar livre',
    category: 'Preparação',
    photo: PHOTOS.grillDayRig,
    span: 'normal',
  },
  {
    id: 'gal-03',
    title: 'Fatiamento na tábua durante o evento',
    category: 'Carnes e cortes',
    photo: PHOTOS.carvingDay,
    objectPosition: 'object-[center_20%]',
    span: 'normal',
  },
  {
    id: 'gal-04',
    title: 'Fogo de chão em evento aberto',
    category: 'Churrasqueira e brasa',
    photo: PHOTOS.firePitOutdoor,
    imgClassName: 'scale-[1.06]',
    span: 'normal',
  },
  {
    id: 'gal-05',
    title: 'Apresentação de assado inteiro',
    category: 'Resultado final',
    photo: PHOTOS.roastPresentation,
    objectPosition: 'object-[center_18%]',
    span: 'tall',
  },
  {
    id: 'gal-06',
    title: 'Atendimento direto aos convidados',
    category: 'Eventos realizados',
    photo: PHOTOS.carvingNight,
    objectPosition: 'object-[center_20%]',
    span: 'normal',
  },
  {
    id: 'gal-07',
    title: 'Espetos e acompanhamentos na brasa noturna',
    category: 'Preparação',
    photo: PHOTOS.grillPineapples,
    span: 'normal',
  },
  {
    id: 'gal-08',
    title: 'Bastidores e estrutura completa',
    category: 'Eventos realizados',
    photo: PHOTOS.about,
    objectPosition: 'object-[center_25%]',
    span: 'wide',
  },
  {
    id: 'gal-09',
    title: 'Montagem noturna com cortes variados',
    category: 'Carnes e cortes',
    photo: PHOTOS.grillNightDetail,
    span: 'normal',
  },
  {
    id: 'gal-10',
    title: 'Mesa farta e serviço em equipe',
    category: 'Resultado final',
    photo: PHOTOS.eventCollage,
    objectPosition: 'object-top',
    span: 'normal',
  },
  {
    id: 'gal-11',
    title: 'Estrutura completa iluminada para eventos',
    category: 'Churrasqueira e brasa',
    photo: PHOTOS.grillNightRig,
    span: 'normal',
  },
];

export interface FeedbackItem {
  id: string;
  author: string;
  context: string;
  excerpt: string;
  photo: PhotoAsset;
}

/**
 * Feedbacks reais enviados em capturas de WhatsApp pelo próprio profissional.
 */
export const FEEDBACKS: FeedbackItem[] = [
  {
    id: 'fb-larissa',
    author: 'Larissa',
    context: 'Casamento',
    excerpt:
      '“Uma das melhores decisões que tomei foi ter escolhido o mestre do churrasco para o meu casamento. Me deixou super tranquila em questão da alimentação... O churrasco sai super rápido, serve todos.”',
    photo: {
      src: '/src/assets/photos/fb2.jpg',
      fallbackSrc: 'https://i.imgur.com/tL9XvJ1h.jpg',
      alt: 'Captura de mensagem no WhatsApp de Larissa elogiando o churrasco do casamento',
    },
  },
  {
    id: 'fb-lukinha',
    author: 'Lukinha',
    context: 'Cliente recorrente',
    excerpt:
      '“Não tem nem o que falar do seu trabalho como churrasqueiro que é impecável, que chama atenção onde passa... Um profissionalismo e caráter que é raro hoje em dia!”',
    photo: {
      src: '/src/assets/photos/fb1.jpg',
      fallbackSrc: 'https://i.imgur.com/v8IXBBLh.jpg',
      alt: 'Captura de mensagem no WhatsApp de Lukinha elogiando o profissionalismo',
    },
  },
  {
    id: 'fb-indicacao',
    author: 'Cliente por indicação',
    context: 'Evento particular',
    excerpt:
      '“Tudo de primeira, desde as carnes até os ajudantes. O churrasqueiro é nota 1000. Não deixa os convidados na espera, sempre servindo. Fiquei muito feliz por ter contratado o serviço de vocês.”',
    photo: {
      src: '/src/assets/photos/fb4.jpg',
      fallbackSrc: 'https://i.imgur.com/HEtti5Kh.jpg',
      alt: 'Captura de mensagem no WhatsApp agradecendo o atendimento e agilidade no evento',
    },
  },
  {
    id: 'fb-crystian',
    author: 'Crystian',
    context: 'Evento realizado',
    excerpt: '“O brabo tem nome!”',
    photo: {
      src: '/src/assets/photos/fb3.jpg',
      fallbackSrc: 'https://i.imgur.com/HsWaePEh.jpg',
      alt: 'Captura de mensagem no WhatsApp de Crystian elogiando o trabalho',
    },
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Entre em contato',
    description: 'Envie uma mensagem pelo WhatsApp e conte um pouco sobre o seu evento.',
  },
  {
    number: '02',
    title: 'Receba seu orçamento',
    description: 'Conversamos sobre a data, local, quantidade de convidados e formato do churrasco.',
  },
  {
    number: '03',
    title: 'Reserve sua data',
    description: 'Após alinhar os detalhes e as condições, confirmamos a contratação.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-orcamento',
    question: 'Como faço para solicitar um orçamento?',
    answer:
      'Basta clicar em qualquer botão de WhatsApp desta página e enviar uma mensagem informando a data prevista, o local e o número estimado de convidados. O atendimento é direto comigo para montar a melhor proposta para o seu evento.',
  },
  {
    id: 'faq-cidades',
    question: 'Você atende eventos em outras cidades?',
    answer:
      'O atendimento é focado em João Monlevade e região. Para eventos em cidades próximas ou mais distantes, envie o endereço pelo WhatsApp para verificarmos disponibilidade e deslocamento.',
  },
  {
    id: 'faq-minimo',
    question: 'Qual a quantidade mínima de convidados?',
    answer:
      'Cada evento é avaliado de forma personalizada. Mesmo para encontros menores em família ou festas particulares, você pode entrar em contato pelo WhatsApp para consultar o formato disponível.',
  },
  {
    id: 'faq-antecedencia',
    question: 'Com quanto tempo de antecedência devo contratar?',
    answer:
      'Recomendo consultar a disponibilidade assim que definir a data do evento — especialmente para finais de semana, feriados, confraternizações de fim de ano e casamentos, que costumam preencher mais rápido.',
  },
  {
    id: 'faq-ingredientes',
    question: 'Os ingredientes e as carnes estão inclusos?',
    answer:
      'O formato é definido de acordo com o que for melhor para o seu evento. Na conversa pelo WhatsApp alinhamos se você prefere apenas a contratação do serviço de churrasqueiro ou um formato personalizado.',
  },
  {
    id: 'faq-equipamentos',
    question: 'Você leva os equipamentos necessários?',
    answer:
      'Durante o orçamento alinhamos exatamente o que o local já oferece e quais estruturas e utensílios levo para a execução do churrasco, garantindo que tudo funcione sem imprevistos.',
  },
  {
    id: 'faq-pagamento',
    question: 'Como funciona o pagamento?',
    answer:
      'As condições e formas de pagamento são informadas diretamente no orçamento pelo WhatsApp e combinadas antes da confirmação e reserva da sua data.',
  },
];
