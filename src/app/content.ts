import type { IconName } from './icon';

export const CONTENT = {
  name: 'Samara',
  from: 'Cauã Bernardo',

  hero: {
    promise: ['Sua voz.', 'Nossa oração.'],
    answer: 'Seu canto é luz, é graça de Deus.',
    note: 'Um presente com palavras de quem vê o seu serviço e vê a luz de Cristo através dele.',
    cta: 'Uma surpresa te espera',
  },

  about: {
    kicker: 'Sobre você',
    title: 'Quem você é.',
    photo: 'media/Samara.jpg',
    intro:
      'Samara Louise, não te conheço muito bem, mas para mim você é, além de uma EXCELENTE artista, uma excelente pessoa. Com um coração puro e uma dedicação pelo bem, alguém que apróxima as pessoas de Deus através da música e da sua personalidade.',
    blocks: [
      {
        tag: 'Pessoa',
        title: 'Como pessoa',
        text: 'Você é uma pessoa divertida e acolhedora, com um testemunho de vida que edifica, e que eu nunca escutei uma palavra negativa se quer. E concordo com tudo isso, apesar de você sempre cerrar os olhos quando me vê KKKKKKKKKKKKKKKKKKKKK.',
      },
      {
        tag: 'Artista',
        title: 'Como artista',
        text: 'Como artista eu não preciso nem falar, você é incrível por completo, umas das vozes mais marcantes que eu já escutei com certeza e também ainda toca muito bem, ou seja, uma artista completa.',
      },
    ],
  },

  devotions: {
    kicker: 'Fé e devoções',
    title: 'O que sustenta o seu canto.',
    intro:
      'Sua fé algo que transparece no seu cantar e principalmente no seu testemunho, e como os melhores, também é devota de São José.',
    emblemCaption: 'Ide a José',
    quote: 'Como José, que serviu em silêncio, você serve com a voz.',
    items: [
      { icon: 'lily' as IconName, tag: 'Devoção', title: 'Devoção a São José', text: 'Não sei como ela começou para você, como ele se tornou algo importante, mas sei que assim como São José fez e faz comigo, ele também fará por você!!! Nunca deixe de entregar seus planos para ele e confiar que grandes coisas acontecerão para você através da interceção dele.' },
      { icon: 'square' as IconName, tag: 'Oração', title: 'Prática de fé', text: 'Acho muito legal o fato de você sempre estar com um terço junto a si, é uma prática simples e bonita de transparecer a fé e de fortalecer os lugares por onde você passa.' },
    ],
  },

  videos: {
    kicker: 'Palavras para você',
    title: 'Quem te ouve, agradece.',
    intro: 'Pessoas especiais gravaram estas mensagens para você. Desliza aí pro lado.',
    items: [
      { drive: 'https://drive.google.com/file/d/1BcoNNI2ZWGzrcQvqZrXMS13XVJxVuvMk/view?usp=sharing', name: 'Hilda', role: 'Do Ágape' },
      { drive: 'https://drive.google.com/file/d/1renMvojhVuxhvJyYZ-sJvV6PXo0_BgNi/view?usp=sharing', name: 'Michelly', role: 'Do Ágape' },
      { drive: 'https://drive.google.com/file/d/1VtoOkVv9K-2zRxY2bn_nDoYu55QhRICR/view?usp=sharing', name: 'Sarah Tirza', role: 'Dos Adoradores' },
      { drive: 'https://drive.google.com/file/d/1UDCehMZFP6QG-XuxsxxsQs0oCL8Xlj0b/view?usp=sharing', name: 'Sarah Freire', role: 'Tua Irmã' },
    ],
  },

  closing: {
    title: ['Seu canto', 'faz falta', 'quando falta.'],
    note: 'Obrigado por servir com a sua voz.',
    photos: ['media/final-1.jpg', 'media/final-2.jpg', 'media/final-3.jpg'],
  },

  footer: {
    phrase: 'Que cada canto seja oração.',
    links: [
      { label: 'Sobre', href: '#sobre' },
      { label: 'Fé', href: '#fe' },
      { label: 'Vídeos', href: '#videos' },
    ],
  },
};