import { UserProfile, Pet, Post, Story, Group, NotificationItem, Conversation } from '../src/types';

export const initialCurrentUser: UserProfile = {
  id: 'user_1',
  name: 'Elena Martínez',
  handle: '@elena_petlover',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
  coverPhoto: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=1200&auto=format&fit=crop&q=80',
  bio: 'Amante incondicional de los animales. Guardando los mejores momentos de mis compañeros de vida de cuatro patas🐾.',
  location: 'Madrid / Ciudad de México',
  joinDate: 'Septiembre 2023',
  pets: [
    {
      id: 'pet_1',
      userId: 'user_1',
      name: 'Max',
      species: 'dog',
      breed: 'Golden Retriever',
      birthDate: '12 de Mayo, 2012',
      passingDate: '18 de Octubre, 2023',
      isMemorial: true,
      avatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80',
      coverPhoto: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=1200&auto=format&fit=crop&q=80',
      bio: 'El perro más noble, alegre y paciente del universo. Nos enseñó el significado del amor incondicional durante 11 hermosos años.',
      memorialMessage: 'Siempre corriendo libre en los campos del arcoíris 🌈✨. Tu huella vivirá por siempre en nuestros corazones.',
      personalityTraits: ['Noble', 'Protector', 'Amante del agua', 'Juguetón'],
      favoriteThings: {
        food: 'Manzana con crema de cacahuate',
        toy: 'Pelota amarilla de tenis mordida',
        activity: 'Nadar en el río y dormir en mis pies',
        place: 'El parque del retiro bajo los sauces'
      },
      stats: {
        candlesCount: 142,
        memoriesCount: 38,
        followersCount: 89
      },
      milestones: [
        {
          id: 'm1',
          title: 'Día de Adopción',
          date: '15 de Julio, 2012',
          description: 'Llegó a casa siendo una pequeña bola de pelos dorada de apenas 2 meses.',
          icon: 'Heart'
        },
        {
          id: 'm2',
          title: 'Primer Chapuzón en la Playa',
          date: 'Agosto, 2014',
          description: 'Descubrió el mar y no paró de ladrarle a las olas con felicidad absoluta.',
          icon: 'Waves'
        },
        {
          id: 'm3',
          title: 'Su Décimo Cumpleaños',
          date: '12 de Mayo, 2022',
          description: 'Gran fiesta en el jardín con pastel de carne y todos sus amigos del vecindario.',
          icon: 'Cake'
        }
      ],
      healthNotes: [
        { date: '2022-03-10', title: 'Chequeo Geriátrico', note: 'Excelente estado cardíaco, suplementos de glucosamina recetados para articulaciones.' }
      ],
      medicalRecords: [
        {
          id: 'med_max_1',
          title: 'Último Chequeo Integral & Analítica',
          type: 'checkup',
          date: '10 de Marzo, 2022',
          veterinarian: 'Dra. Valeria Gómez',
          clinic: 'Hospital Veterinario Los Pinos',
          diagnosis: 'Salud general estable, artrosis leve acorde a su edad.',
          treatment: 'Suplementación de condroprotectores diarios.',
          medications: 'Glucosamina & Condroitina (Cosequin)',
          weightKg: 31.5,
          notes: 'Historial histórico resguardado en su memoria con todo nuestro amor.'
        }
      ]
    },
    {
      id: 'pet_2',
      userId: 'user_1',
      name: 'Luna',
      species: 'cat',
      breed: 'Siamés Mixto',
      birthDate: '4 de Abril, 2021',
      isMemorial: false,
      avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80',
      coverPhoto: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1200&auto=format&fit=crop&q=80',
      bio: 'Reina absoluta de la casa. Curiosa, parlanchina y fanática de mirar pájaros desde la ventana soleada.',
      personalityTraits: ['Curiosa', 'Vocal', 'Cariñosa', 'Ágil'],
      favoriteThings: {
        food: 'Atún fresco y premios crocantes de salmón',
        toy: 'Plumita con vara de bambú',
        activity: 'Siestas en el rayito de sol de las 3pm',
        place: 'La parte más alta del rascador'
      },
      stats: {
        candlesCount: 0,
        memoriesCount: 24,
        followersCount: 65
      },
      milestones: [
        {
          id: 'm4',
          title: 'Rescate en el tejado',
          date: 'Mayo 2021',
          description: 'La encontramos maullando bajo la lluvia y se convirtió en la dueña de la casa.',
          icon: 'Home'
        },
        {
          id: 'm5',
          title: 'Maestra del salto alto',
          date: 'Diciembre 2022',
          description: 'Logró subir al estante más alto sin tirar un solo adorno.',
          icon: 'Trophy'
        }
      ],
      medicalRecords: [
        {
          id: 'med_luna_1',
          title: 'Vacuna Trivalente Felina & Rabia',
          type: 'vaccine',
          date: '15 de Mayo, 2023',
          veterinarian: 'Dr. Roberto Mendoza',
          clinic: 'Clínica Felina San Francisco',
          diagnosis: 'Paciente en excelente condición nutricional y pelaje brillante.',
          treatment: 'Inmunización anual contra Panleucopenia, Rinotraqueítis y Calicivirus.',
          weightKg: 4.1,
          cost: '$45.00',
          notes: 'Toleró bien la vacuna sin reacción alérgica.',
          reminder: {
            id: 'rem_luna_1',
            title: 'Refuerzo Anual de Vacuna Trivalente & Chequeo',
            scheduledDate: '2026-09-20',
            scheduledTime: '10:30',
            notes: 'Llevar carnet de vacunación y muestra para coproparasitoscópico.',
            isCompleted: false,
            notifyInTodaMascota: true,
            alertDaysBefore: 1
          }
        },
        {
          id: 'med_luna_2',
          title: 'Desparasitación Interna y Pipeta Spot-On',
          type: 'deworming',
          date: '10 de Julio, 2023',
          veterinarian: 'Dra. Sofía Alarcón',
          clinic: 'Clínica Felina San Francisco',
          treatment: 'Aplicación de pipeta antiparasitaria amplia.',
          medications: 'Broadline Gatos (2.5 - 7.5 kg)',
          weightKg: 4.2,
          notes: 'Próxima dosis programada en 3 meses.',
          reminder: {
            id: 'rem_luna_2',
            title: 'Siguiente Dosis Desparasitante Trimestral',
            scheduledDate: '2026-10-10',
            scheduledTime: '09:00',
            notes: 'Aplicar en la nuca en ayunas suaves.',
            isCompleted: false,
            notifyInTodaMascota: true,
            alertDaysBefore: 0
          }
        }
      ],
      passportStamps: [
        {
          id: 'stamp_luna_1',
          country: 'Francia',
          countryCode: 'FR',
          flag: '🇫🇷',
          landmarkName: 'Torre Eiffel',
          city: 'París',
          photoUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1000&auto=format&fit=crop&q=80',
          date: '12 de Sep, 2026',
          style: 'Fotografía Realista',
          visaNumber: 'VISA-TM-948102',
          travelStory: '¡Luna posó como la verdadera aristócrata felina que es frente a la majestuosa Torre Eiffel en París! 🥐🗼'
        },
        {
          id: 'stamp_luna_2',
          country: 'Japón',
          countryCode: 'JP',
          flag: '🇯🇵',
          landmarkName: 'Cerezos en Flor (Sakura)',
          city: 'Tokio',
          photoUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1000&auto=format&fit=crop&q=80',
          date: '18 de Ago, 2026',
          style: 'Acuarela Artística',
          visaNumber: 'VISA-TM-819203',
          travelStory: '¡Luna disfrutó de los pétalos de sakura volando suavemente en los jardines imperiales de Tokio! 🌸🐈'
        }
      ]
    }
  ],
  stats: {
    petsCount: 2,
    memoriesShared: 62,
    candlesLit: 87,
    friendsCount: 148
  },
  settings: {
    theme: 'light',
    seniorMode: false,
    fontSize: 'normal',
    autoPlayMedia: true,
    notifyCandles: true,
    notifyComments: true,
    privacyLevel: 'public'
  }
};

export const initialPosts: Post[] = [
  {
    id: 'post_1',
    authorId: 'user_1',
    authorName: 'Elena Martínez',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    authorHandle: '@elena_petlover',
    petId: 'pet_1',
    petName: 'Max (En Memoria)',
    petSpecies: 'dog',
    petAvatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80',
    isMemorialPost: true,
    category: 'tribute',
    content: 'Hoy hace exactamente 1 año que cruzaste el Puente del Arcoíris, mi Max hermoso 🌈💛. Aún escucho el sonido de tus patitas por el pasillo y encuentro pelos dorados en mis abrigos favoritos. Gracias por los 11 años de mayor felicidad que una persona podría pedir. Siempre serás mi ángel guardián.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&auto=format&fit=crop&q=80'
    ],
    candleCount: 54,
    hasUserCandled: true,
    reactions: {
      paw: 28,
      love: 67,
      rainbow: 89,
      hug: 42,
      userReaction: 'rainbow'
    },
    commentsCount: 12,
    sharesCount: 7,
    timestamp: 'Hace 2 horas',
    location: 'Parque del Retiro',
    comments: [
      {
        id: 'c1',
        postId: 'post_1',
        authorId: 'user_2',
        authorName: 'Carlos Vega',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        authorPetName: 'Toby',
        content: 'Un abrazo enorme Elena. Max fue un perro increíble, recuerdo cuando jugaba con Toby en la fuente. Están corriendo juntos y felices.',
        timestamp: 'Hace 1 hora',
        likes: 8,
        userLiked: true
      },
      {
        id: 'c2',
        postId: 'post_1',
        authorId: 'user_3',
        authorName: 'Dra. Valeria Gómez',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        content: '🕯️ Enciendo una vela en su honor. Tuvo la familia más amorosa que un perrito pudo soñar jamás.',
        timestamp: 'Hace 45 minutos',
        likes: 14
      }
    ]
  },
  {
    id: 'post_2',
    authorId: 'user_4',
    authorName: 'Familia Ruiz',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    authorHandle: '@familia_ruiz',
    petId: 'pet_ext_1',
    petName: 'Rocky',
    petSpecies: 'dog',
    petAvatar: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&auto=format&fit=crop&q=80',
    isMemorialPost: false,
    category: 'adventure',
    content: '¡Primer día de Rocky en la montaña! Logró subir hasta la cima con toda la energía del mundo. Al regresar a casa se durmió durante 6 horas seguidas en su cojín favorito 🏔️🐶.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&auto=format&fit=crop&q=80'
    ],
    candleCount: 0,
    reactions: {
      paw: 45,
      love: 38,
      rainbow: 0,
      hug: 12,
      userReaction: 'paw'
    },
    commentsCount: 6,
    sharesCount: 3,
    timestamp: 'Hace 4 horas',
    location: 'Sierra de Guadarrama',
    comments: [
      {
        id: 'c3',
        postId: 'post_2',
        authorId: 'user_1',
        authorName: 'Elena Martínez',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
        authorPetName: 'Luna',
        content: '¡Qué hermosa foto! Se nota que disfrutó muchísimo el aire puro.',
        timestamp: 'Hace 3 horas',
        likes: 3
      }
    ]
  },
  {
    id: 'post_3',
    authorId: 'user_5',
    authorName: 'Mariana & Bella',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    authorHandle: '@mariana_catmom',
    petId: 'pet_ext_2',
    petName: 'Misi (En Memoria)',
    petSpecies: 'cat',
    petAvatar: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&auto=format&fit=crop&q=80',
    isMemorialPost: true,
    category: 'memory',
    content: 'Recordando cuando Misi se metía dentro de cualquier caja de cartón sin importar el tamaño. 15 años de ronroneos y paz inquebrantable. Hoy prendo su velita virtual.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=800&auto=format&fit=crop&q=80'
    ],
    candleCount: 78,
    hasUserCandled: false,
    reactions: {
      paw: 19,
      love: 52,
      rainbow: 64,
      hug: 33,
      userReaction: 'love'
    },
    commentsCount: 9,
    sharesCount: 4,
    timestamp: 'Ayer',
    comments: []
  },
  {
    id: 'post_4',
    authorId: 'user_3',
    authorName: 'Dra. Valeria Gómez',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    authorHandle: '@valeria_vet',
    isMemorialPost: false,
    category: 'health',
    content: '🐾 Consejo veterinario de la semana para mascotas mayores (Seniors): \n1. Mantén chequeos de sangre cada 6 meses.\n2. Protege sus articulaciones con camas ortopédicas y tapetes antideslizantes.\n3. Los juegos de olfato suaves mantienen su mente activa sin cansar su cuerpo.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&auto=format&fit=crop&q=80'
    ],
    candleCount: 0,
    reactions: {
      paw: 84,
      love: 61,
      rainbow: 0,
      hug: 15,
      userReaction: 'paw'
    },
    commentsCount: 15,
    sharesCount: 29,
    timestamp: 'Hace 1 día',
    comments: []
  }
];

export const initialStories: Story[] = [
  {
    id: 'story_1',
    petName: 'Luna',
    userName: 'Elena Martínez',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    petAvatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=600&auto=format&fit=crop&q=80',
    caption: 'Tomando el sol matutino en su trono ✨🐱',
    isMemorial: false,
    timestamp: 'Hace 2 horas'
  },
  {
    id: 'story_2',
    petName: 'Max (En Memoria)',
    userName: 'Elena Martínez',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    petAvatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=600&auto=format&fit=crop&q=80',
    caption: 'Recuerdo de su primer día en la playa 🌈🏖️',
    isMemorial: true,
    timestamp: 'Hace 5 horas'
  },
  {
    id: 'story_3',
    petName: 'Toby',
    userName: 'Carlos Vega',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    petAvatar: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=600&auto=format&fit=crop&q=80',
    caption: 'Listo para el paseo del mediodía 🎾',
    isMemorial: false,
    timestamp: 'Hace 6 horas'
  },
  {
    id: 'story_4',
    petName: 'Coco',
    userName: 'Sofia L.',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    petAvatar: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80',
    caption: 'Hora de su siesta de las 4pm 🐾',
    isMemorial: false,
    timestamp: 'Hace 8 horas'
  }
];

export const initialGroups: Group[] = [
  {
    id: 'group_1',
    name: 'Memorial del Puente del Arcoíris 🌈',
    category: 'Memorial & Apoyo',
    description: 'Comunidad cálida y respetuosa para compartir homenajes, prender velas y recordar con amor a nuestros compañeros que ya partieron.',
    coverImage: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800&auto=format&fit=crop&q=80',
    icon: 'Sparkles',
    membersCount: 3840,
    postsCount: 1420,
    isJoined: true,
    rules: [
      'Empatía y respeto mutuo ante el dolor del duelo.',
      'Espacio dedicado a fotos, anécdotas y homenajes.',
      'Cero juicio y acompañamiento amoroso.'
    ],
    tags: ['Memorial', 'DueloAnimal', 'Arcoiris', 'Homenaje']
  },
  {
    id: 'group_2',
    name: 'Club Golden Retriever & Amigos',
    category: 'Razas & Convivencia',
    description: 'Grupo para compartir fotos, consejos de cuidado, natación, cepillado y quedadas en el parque para Goldens y amigos.',
    coverImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&auto=format&fit=crop&q=80',
    icon: 'Dog',
    membersCount: 6120,
    postsCount: 3200,
    isJoined: true,
    rules: [
      'Fotos en alta calidad y buenas vibras.',
      'Recomendaciones de parques y playas pet friendly.',
      'No comercio ni venta de animales.'
    ],
    tags: ['GoldenRetriever', 'Perros', 'Paseos', 'Juegos']
  },
  {
    id: 'group_3',
    name: 'Cuidados para Mascotas Senior 👴🐾',
    category: 'Salud & Bienestar',
    description: 'Guías veterinarias, nutrición geriátrica, movilidad y cómo brindarles la vejez más cómoda y digna a nuestros abuelitos peludos.',
    coverImage: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&auto=format&fit=crop&q=80',
    icon: 'HeartPulse',
    membersCount: 2950,
    postsCount: 890,
    isJoined: false,
    rules: [
      'Consultas veterinarias orientativas con respeto.',
      'Compartir trucos para rampas y camas ortopédicas.',
      'Fomentar la adopción de mascotas ancianas.'
    ],
    tags: ['MascotasSenior', 'SaludVeterinaria', 'Geriátrico']
  },
  {
    id: 'group_4',
    name: 'Gatitos & Ronroneos Felices 🐱',
    category: 'Comunidad Felina',
    description: 'El rincón de los amantes de los gatos. Fotos graciosas, comportamiento felino, rascadores caseros y cuidados.',
    coverImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
    icon: 'Cat',
    membersCount: 8400,
    postsCount: 5410,
    isJoined: false,
    rules: [
      'Respeto y protección a colonias y felinos caseros.',
      'Consejos de enriquecimiento ambiental.'
    ],
    tags: ['Gatos', 'CatLovers', 'Ronroneos']
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    type: 'candle',
    actorName: 'Carlos Vega',
    actorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    petName: 'Max',
    text: 'ha encendido una vela virtual en memoria de tu querido Max 🕯️✨',
    timestamp: 'Hace 20 minutos',
    isRead: false
  },
  {
    id: 'notif_2',
    type: 'reaction',
    actorName: 'Dra. Valeria Gómez',
    actorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    petName: 'Max',
    text: 'reaccionó con un Arcoíris 🌈 a tu recuerdo de Max',
    timestamp: 'Hace 1 hora',
    isRead: false
  },
  {
    id: 'notif_3',
    type: 'anniversary',
    actorName: 'TodaMascota Recuerdos',
    actorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    petName: 'Luna',
    text: '¡Hoy hace 2 años que Luna aprendió su truco de dar la patita! Revisa su álbum.',
    timestamp: 'Hace 5 horas',
    isRead: true
  },
  {
    id: 'notif_4',
    type: 'comment',
    actorName: 'Mariana & Bella',
    actorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    text: 'comentó: "Un abrazo muy grande Elena, Max sigue brillando."',
    timestamp: 'Ayer',
    isRead: true
  }
];

export const initialConversations: Conversation[] = [
  {
    id: 'conv_1',
    participantId: 'user_2',
    participantName: 'Carlos Vega',
    participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    participantPetName: 'Toby',
    lastMessage: 'Elena, vi tu homenaje a Max. Fue muy emotivo, Toby y yo les mandamos mucho cariño.',
    lastMessageTime: '10:45 AM',
    unreadCount: 1,
    messages: [
      {
        id: 'msg_1',
        senderId: 'user_2',
        senderName: 'Carlos Vega',
        senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        recipientId: 'user_1',
        text: 'Hola Elena, ¿cómo estás hoy? Vi la foto de Max que compartiste.',
        timestamp: '10:40 AM'
      },
      {
        id: 'msg_2',
        senderId: 'user_2',
        senderName: 'Carlos Vega',
        senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        recipientId: 'user_1',
        text: 'Elena, vi tu homenaje a Max. Fue muy emotivo, Toby y yo les mandamos mucho cariño.',
        timestamp: '10:45 AM'
      }
    ]
  },
  {
    id: 'conv_2',
    participantId: 'user_3',
    participantName: 'Dra. Valeria Gómez',
    participantAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    participantPetName: 'Veterinaria TodaMascota',
    lastMessage: 'El carnet digital de Luna quedó actualizado con su vacuna anual.',
    lastMessageTime: 'Ayer',
    unreadCount: 0,
    messages: [
      {
        id: 'msg_3',
        senderId: 'user_3',
        senderName: 'Dra. Valeria Gómez',
        senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        recipientId: 'user_1',
        text: 'Hola Elena! Todo en orden con la revisión de Luna. Muy buen peso y pelaje brillante.',
        timestamp: 'Ayer 4:15 PM'
      },
      {
        id: 'msg_4',
        senderId: 'user_1',
        senderName: 'Elena Martínez',
        senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
        recipientId: 'user_3',
        text: '¡Muchas gracias doctora! Ya le dí su premio de salmón por portarse tan bien.',
        timestamp: 'Ayer 4:30 PM'
      },
      {
        id: 'msg_5',
        senderId: 'user_3',
        senderName: 'Dra. Valeria Gómez',
        senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        recipientId: 'user_1',
        text: 'El carnet digital de Luna quedó actualizado con su vacuna anual.',
        timestamp: 'Ayer 5:00 PM'
      }
    ]
  }
];
