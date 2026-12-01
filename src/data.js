
/* ==============================
   CATÉGORIES DES VIDÉOS
============================== */

// Chaque vidéo utilise un numéro de catégorie
export const TH = [
  'Prévention',
  'Dépistage',
  'Traitement',
  'Soutien',
  'Témoignages'
]


/* ==============================
   VIDÉOS ÉDUCATIVES
============================== */

// th : catégorie de la vidéo
// tg : mots-clés utilisés pour les recommandations
// yt : identifiant YouTube
// src : organisme source
// url : lien de la vidéo

export const V = [
  {
    id: 1,
    t: 'Comment pratiquer l’auto-palpation des seins ?',
    th: 0,
    tg: ['prévention', 'autopalpation'],
    dt: '2022-08',
    yt: 'vCXKRSuqjiU',
    src: 'France Assos Santé',
    url: 'https://www.youtube.com/watch?v=vCXKRSuqjiU'
  },
  {
    id: 2,
    t: 'Une unité de prévention personnalisée contre le cancer du sein',
    th: 0,
    tg: ['prévention', 'risques', 'surveillance'],
    yt: 'AezxQ5DnYaM',
    src: 'Gustave Roussy',
    url: 'https://www.youtube.com/watch?v=AezxQ5DnYaM'
  },
  {
    id: 3,
    t: 'Cancer du sein : se faire dépister et limiter les risques',
    th: 1,
    tg: ['dépistage', 'mammographie', 'risques'],
    dt: '2023-10',
    yt: 'KK1_4VMW-ok',
    src: 'Gouvernement français',
    url: 'https://www.youtube.com/watch?v=KK1_4VMW-ok'
  },
  {
    id: 4,
    t: 'Comprendre les traitements du cancer du sein',
    th: 2,
    tg: ['traitement', 'soins', 'cancer du sein'],
    dt: '2022-09',
    yt: 'XP8S_osEpJo',
    src: 'Ligue contre le cancer',
    url: 'https://www.youtube.com/watch?v=XP8S_osEpJo'
  },
  {
    id: 5,
    t: 'Cancer du sein : informations, accompagnement et soutien',
    th: 3,
    tg: ['soutien', 'accompagnement', 'conseils'],
    dt: '2022-09',
    yt: 'XP8S_osEpJo',
    src: 'Ligue contre le cancer',
    url: 'https://www.youtube.com/watch?v=XP8S_osEpJo'
  },
  {
    id: 6,
    t: 'Pauline : avoir un cancer du sein à 29 ans',
    th: 4,
    tg: ['témoignage', 'parcours', 'jeune patiente'],
    dt: '2022-10',
    yt: '0QDxJ2Pxq34',
    src: 'Centre Georges-François Leclerc',
    url: 'https://www.youtube.com/watch?v=0QDxJ2Pxq34'
  },
  {
    id: 7,
    t: 'Mon parcours face à la maladie : de la découverte à la rémission',
    th: 4,
    tg: ['témoignage', 'parcours de soins', 'rémission'],
    dt: '2025-06',
    yt: 'pBoRgEtLJbQ',
    src: 'Hôpital Riviera-Chablais',
    url: 'https://www.youtube.com/watch?v=pBoRgEtLJbQ'
  }
]


/* ==============================
   FICHES ET RESSOURCES
============================== */

// Liens vers des documents et sites de référence

export const RESOURCES = [
  {
    t: 'Autopalpation : les 3 méthodes recommandées (fiche PDF)',
    src: 'Gustave Roussy',
    url: 'https://gustaveroussy.fr/sites/default/files/autopalpation-seins-021023.pdf'
  },
  {
    t: 'L’auto-palpation, je me fais un examen des seins (fiche FALC)',
    src: 'Ligue contre le cancer / SantéBD',
    url: 'https://www.ligue-cancer.net/sites/default/files/media/downloadable-files/2023-11/lauto_palpation_-_je_me_fais_un_examen_des_seins_-_patient_femme.pdf'
  },
  {
    t: 'Cancer du sein : on vous montre comment faire une autopalpation',
    src: 'Allo Docteurs (France 5)',
    url: 'https://www.allodocteurs.fr/cancer-du-sein-on-vous-montre-comment-faire-une-autopalpation-35754.html'
  }
]


/* ==============================
   AGENDA
============================== */

// Liste vide au démarrage
export const INITIAL_EVENTS = []


/* ==============================
   CARAVANE MÉDICALE
============================== */

// Coordonnées géographiques des villes
// Les dates et les contacts seront ajoutés après confirmation

export const CAR = [
  {
    c: 'Sfax',
    l: null,
    d: null,
    day: null,
    h: null,
    tel: null,
    lat: 34.7406,
    lng: 10.7603
  },
  {
    c: 'Sousse',
    l: null,
    d: null,
    day: null,
    h: null,
    tel: null,
    lat: 35.8256,
    lng: 10.6369
  },
  {
    c: 'Kairouan',
    l: null,
    d: null,
    day: null,
    h: null,
    tel: null,
    lat: 35.6781,
    lng: 10.0963
  }
]


/* ==============================
   QUESTIONS RAPIDES
============================== */

// Chaque question est associée à une clé de réponse

export const QR = [
  ['Comment prévenir le cancer du sein ?', 'p'],
  ['Quels sont les examens de dépistage ?', 'd'],
  ['Quels signes nécessitent une consultation ?', 's'],
  ['Où trouver une caravane médicale ?', 'c'],
  ['Comment gérer mes rendez-vous ?', 'r']
]


/* ==============================
   RÉPONSES DE L'ASSISTANT
============================== */

// Format :
// [réponse, texte du bouton, numéro de page, catégorie optionnelle]

export const AN = {
  p: [
    'Quelques repères généraux : activité physique régulière, alimentation équilibrée, alcool limité et bonne connaissance de vos seins. Votre médecin peut adapter le suivi à votre situation.',
    'Voir les vidéos de prévention',
    4,
    0
  ],

  d: [
    'Selon l’âge et l’avis du médecin, on parle souvent d’examen clinique, de mammographie et d’échographie.',
    'Voir les vidéos de dépistage',
    4,
    1
  ],

  s: [
    'Un changement de forme, une boule, un écoulement ou une rougeur de la peau mérite une consultation. Seul un professionnel peut en juger : prenez rendez-vous.',
    'Ouvrir mon agenda',
    6
  ],

  c: [
    'Consultez la carte pour voir les villes desservies par la caravane et les dates confirmées.',
    'Voir la caravane',
    7
  ],

  r: [
    'Vous pouvez ajouter vos rendez-vous et rappels dans l’agenda, avec des notifications personnalisables.',
    'Ouvrir mon agenda',
    6
  ],

  x: [
    'Je ne peux ni poser de diagnostic ni conseiller un traitement. Pour toute inquiétude, parlez-en à un médecin. Je peux vous orienter vers nos ressources.',
    'Parler à un professionnel',
    8
  ]
}


/* ==============================
   TÉMOIGNAGES
============================== */

// Ajouter uniquement des témoignages avec consentement
export const TESTIMONIALS = []


/* ==============================
   NAVIGATION
============================== */

// Format : [numéro de page, nom, icône]

export const NAV = [
  [3, 'Accueil', 'home'],
  [4, 'Vidéos', 'play'],
  [5, 'Assistant', 'chat'],
  [6, 'Agenda', 'cal'],
  [7, 'Caravane', 'pin']
]


/* ==============================
   RACCOURCIS DE L'ACCUEIL
============================== */

// Format : [page, titre, icône, catégorie optionnelle]

export const TILES = [
  [4, 'Prévention et dépistage', 'shield', 0],
  [4, 'Vidéos éducatives', 'play'],
  [5, 'Chatbot ROSE', 'chat'],
  [6, 'Calendrier et rappels', 'cal'],
  [7, 'Caravane médicale', 'pin'],
  [8, 'Témoignages et soutien', 'heart']
]
