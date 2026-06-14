export type Language = "en" | "es";

export interface NavData {
  why: string;
  pricing: string;
  trainer: string;
  layover: string;
  reviews: string;
  location: string;
}

export interface Review {
  name: string;
  duration: string;
  text: string;
  relation: string;
}

export interface TranslationSchema {
  nav: NavData;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaPass: string;
    ctaJoin: string;
    statsActive: string;
    statsReviews: string;
    statsLoyalty: string;
  };
  why: {
    heading: string;
    subheading: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  plans: {
    heading: string;
    subheading: string;
    bestValue: string;
    popular: string;
    noFees: string;
    features: {
      equipment: string;
      cardio: string;
      noTrap: string;
      bilingual: string;
      lockers: string;
    };
    items: {
      title: string;
      price: string;
      period: string;
      save: string | null;
      details: string;
      bulletPoints: string[];
      cta: string;
    }[];
  };
  trainer: {
    heading: string;
    subheading: string;
    trainerName: string;
    role: string;
    bio: string;
    points: string[];
    specialtiesTitle: string;
    specialties: string[];
    cta: string;
  };
  layover: {
    heading: string;
    subheading: string;
    badge: string;
    desc: string;
    layoverTips: {
      title: string;
      desc: string;
    }[];
    estimatorHeading: string;
    estimatorLabelFlight: string;
    estimatorLabelTransit: string;
    estimatorBtn: string;
    estimatorResultHeading: string;
    estimatorWorkoutLabel: string;
    workoutQuick: string;
    workoutQuickDesc: string;
    workoutFull: string;
    workoutFullDesc: string;
    workoutClose: string;
    workoutCloseDesc: string;
  };
  reviewsSection: {
    heading: string;
    subheading: string;
    reputation: string;
    count: string;
    verified: string;
  };
  faq: {
    heading: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    q3: string;
    a3: string;
    q4: string;
    a4: string;
  };
  visit: {
    heading: string;
    hoursTitle: string;
    hoursWeekdays: string;
    hoursSaturday: string;
    hoursSunday: string;
    addressTitle: string;
    phoneTitle: string;
    mapPlaceholder: string;
    formHeading: string;
    formName: string;
    formEmail: string;
    formPassType: string;
    formMessage: string;
    formBtn: string;
    formSuccess: string;
  };
  policies: {
    heading: string;
    subheading: string;
    compactTitle: string;
    compactDesc: string;
    bilingualTitle: string;
    bilingualDesc: string;
    bagsTitle: string;
    bagsDesc: string;
  };
  footer: {
    tagline: string;
    bilingualNod: string;
    rights: string;
  };
}

export const translationDict: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      why: "Why 2XS",
      pricing: "Pricing",
      trainer: "Luis (Trainer)",
      layover: "Airport Layovers",
      reviews: "Reviews",
      location: "Visit Us",
    },
    hero: {
      badge: "Entrena Duro / Train Hard",
      headline: "Real Gym. Real Results. Real Miami.",
      subheadline: "Raw iron, classic weightlifting, and a tight-knit Miami community. No trends, no corporate fluff, just serious training since 2010.",
      ctaPass: "Get Your Day Pass",
      ctaJoin: "Become a Member",
      statsActive: "Active Members",
      statsReviews: "4.5★ (207+ Reviews)",
      statsLoyalty: "15+ Years Loyalty",
    },
    why: {
      heading: "No Gimmicks. Just Iron.",
      subheading: "At 2XS, we keep gym culture alive. Clean facilities, legendary machinery, and a welcoming community that represents the real Miami.",
      items: [
        {
          title: "Clean & Repaired Immediately",
          description: "Our machine cables, plates, and weights are meticulously cleaned daily and repaired same-day. A broken cable is a sin here.",
        },
        {
          title: "Miami's Authentic Latin/Cuban Spirit",
          description: "A multicultural, multigenerational sanctuary where seniors, athletes, and local blue-collar workers train as family.",
        },
        {
          title: "Luis' Expert Coaching",
          description: "Dedicated training from Coach Luis, a local legend invested in physical progress, safe lifting, and custom motivation.",
        },
        {
          title: "No Corporate Signup Traps",
          description: "We don't force banking forms or hold you hostage. Pay in cash, debit or card, with simple transparent cancellations.",
        },
        {
          title: "Perfect for Strength & Cardio",
          description: "Heavy dumbbells up to 130lbs, customized plate-loaded hammer strengths, and highly maintained cardio decks.",
        }
      ]
    },
    plans: {
      heading: "No Contract Traps. Flexible Pricing.",
      subheading: "Prices that make sense. No high signup fees, simple pricing options for visitors and locals.",
      bestValue: "Best Value Deal",
      popular: "Standard Favorite",
      noFees: "No hidden administrative fees",
      features: {
        equipment: "Full range of classic iron & machines",
        cardio: "Complete cardio machines access",
        noTrap: "Cash, metal, or card — simple cancellation",
        bilingual: "Welcoming English & Spanish support",
        lockers: "Meticulous daily cleaning and locker setups",
      },
      items: [
        {
          title: "Layover & Day Pass",
          price: "$15",
          period: "per single day",
          save: null,
          details: "Perfect for Miami tourists, business travelers, and MIA airport layovers.",
          bulletPoints: [
            "Valid for 24 continuous hours",
            "Full facility access (Iron & Cardio)",
            "Locker validation & change room",
            "Fastest check-in, cash or card",
            "Baggage lock setup permitted",
          ],
          cta: "Buy Pass Online",
        },
        {
          title: "Monthly Membership",
          price: "$45",
          period: "per month",
          save: null,
          details: "Our classic monthly subscription. High community spirit, total muscle focus, zero nonsense.",
          bulletPoints: [
            "No contract, cancel anytime",
            "Zero initiation/annual fees",
            "Complimentary basic alignment",
            "Accepts cash, debit, or credit",
            "Access to custom music floors",
          ],
          cta: "Sign Up Monthly",
        },
        {
          title: "6-Month Premium",
          price: "$210",
          period: "for six months",
          save: "Save $60 total!",
          details: "The legendary local special. Equivalent to only $35/month. Ideal for dedicated Miami residents.",
          bulletPoints: [
            "Equivalent to $35/month rate",
            "Paid in full — no billing worry",
            "1x Custom coaching assessment with Luis",
            "Freeze-friendly (up to 2 weeks)",
            "Unlimited guest passes (1 per month)",
          ],
          cta: "Lock In Best Value",
        }
      ]
    },
    trainer: {
      heading: "Coached by Luis",
      subheading: "Ask for him by name. Genuinely invested in your lifetime physical progress.",
      trainerName: "Luis 'El Toro' Rodriguez",
      role: "Lead Personal Trainer & Strength Coach",
      bio: "Coach Luis is one of the foundational backbones of the 2XS Fitness Center. Known across Miami for his technical alignment, customized program planning, and supportive family attitude that welcomes local youth and active seniors alike. No fancy screens or apps—just real coaching designed around standard joint mechanics, pure strength building, and consistency.",
      points: [
        "18+ Years coaching experience in Miami",
        "Expertise in powerlifting & athletic conditioning",
        "Pioneering safe lifting methods for older adults & rehabilitation",
        "Genuinely invested: tracks your records on standard logbooks",
      ],
      specialtiesTitle: "Specialties & Focus Areas",
      specialties: [
        "Raw Strength & Barbells",
        "Functional Hypertrophy",
        "Seniors Joint Mobility",
        "Post-Injury Recovery",
        "Cardio-Vascular Pacing",
      ],
      cta: "Schedule a Session with Luis",
    },
    layover: {
      heading: "Airport Layover or Miami Tourist?",
      subheading: "Skip airport boredom. Swap your connection at MIA for an energetic weightlifting pump.",
      badge: "Only 12 Min from Miami Int'l Airport",
      desc: "Sitting in an airport terminal for 5 hours is brutal. 2XS Fitness Center is the prime neighborhood spot for travelers during layovers. Walk in, lock up your luggage, get an intense sweat session, and refresh with high energy. We are just a short ride away from the terminals.",
      layoverTips: [
        {
          title: "Quick Ride Away",
          desc: "We are situated in Westchester/Miami, a direct 10-12 minute Uber/Lyft ride straight from MIA terminals.",
        },
        {
          title: "Luggage Storage Included",
          desc: "Large secure locker zones. Let our bilingual front desk team watch your carry-ons or locks so you can train freely.",
        },
        {
          title: "Airport Showers & Changing Room",
          desc: "Meticulously clean bathrooms. Fresh towels are available, allowing you to walk back onto your plane refreshed.",
        }
      ],
      estimatorHeading: "MIA Layover workout Planner",
      estimatorLabelFlight: "How many hours is your total layover?",
      estimatorLabelTransit: "Travel time estimate (one-way in minutes)",
      estimatorBtn: "Analyze Training Feasibility",
      estimatorResultHeading: "Your Layover Blueprint",
      estimatorWorkoutLabel: "Recommended Routine:",
      workoutQuick: "The Express Jet Pump (30-45 Mins)",
      workoutQuickDesc: "Perfect fast action plan. Focus strictly on a full-body superset of push, pull, and core. Zero wasted minutes.",
      workoutFull: "The Heavy Flight Destroyer (60-80 Mins)",
      workoutFullDesc: "Complete heavy iron training. Dedicated barbell routines, custom cable designs, and high-energy music to combat jet lag.",
      workoutClose: "Caution: Boarding Time Imminent!",
      workoutCloseDesc: "Traffic on SW 40th or near MIA could be tight. We advise grabbing a high-protein raw shake at the counter and sticking to a fast stretch.",
    },
    reviewsSection: {
      heading: "Word On the Miami Streets",
      subheading: "What our 15-year lifters and new drop-ins say about our raw iron atmosphere.",
      reputation: "Long-standing Westchester reputation since 2010.",
      count: "4.5 out of 5 stars based on 207 real verified gym members.",
      verified: "Reviews drawn directly from direct member logs & public ratings.",
    },
    faq: {
      heading: "Frequently Asked Questions",
      q1: "Is the staff really Spanish-speaking?",
      a1: "Yes, our frontline team is proudly bilingual (English & Spanish). As a true local Miami landmark, we reflect Westchester's authentic Latin community. Everyone is welcomed like family here.",
      q2: "Can I bring my sports bag onto the gym floor?",
      a2: "To maintain maximum floor space and protect your safety in our cozy, high-density plate loaded area, gym bags are not permitted on the gym floor. You can use our secure lockers for free.",
      q3: "Do you have tricky monthly cancellation fees?",
      a3: "Absolutely not. We hate corporate chain contract traps. You can buy day passes, monthly plans, or pay a one-time 6-month special. No forced bank drafts or tricky administrative hurdles.",
      q4: "Do you provide showers and lock systems?",
      a4: "Yes! Meticulously clean lockers, spacious changing rooms, and pristine showers are fully serviced daily to keep the 'dusty warehouse' smell completely away.",
    },
    visit: {
      heading: "Find the Iron",
      hoursTitle: "Gym Hours",
      hoursWeekdays: "Mon - Fri: 5:00 AM - 10:00 PM",
      hoursSaturday: "Saturday: 6:00 AM - 6:00 PM",
      hoursSunday: "Sunday: 8:00 AM - 4:00 PM",
      addressTitle: "Our Location",
      phoneTitle: "Phone / Contact",
      mapPlaceholder: "Interactive Map Placeholder - Westchester, Miami FL",
      formHeading: "Request a Day Pass",
      formName: "Full Name",
      formEmail: "Email Address",
      formPassType: "Interested In",
      formMessage: "How can Coach Luis or the team help you?",
      formBtn: "Lock In My Day Pass",
      formSuccess: "Success! Show your confirmation email to Luis or the desk assistant. Welcome to 2XS!",
    },
    policies: {
      heading: "Our Code of the Gym Floor",
      subheading: "How we keep things clean, safe, and authentic for our multigenerational neighborhood athletes.",
      compactTitle: "Cozy & Dense Layout",
      compactDesc: "We don't waste space on organic juice bars or virtual lounges. Every foot is packed with top-tier mechanics and raw weights. Rack your plates when done.",
      bilingualTitle: "Bilingual Latin Support",
      bilingualDesc: "Spanish and English echo through our gym speakers and reception. Don't be shy — practice your Spanish or English while grabbing a shaker.",
      bagsTitle: "No Bags On Gym Floor",
      bagsDesc: "With iron loading everywhere, a bag is a tripping hazard. Place all gear, backpacks, and street shoes in our clean, monitored lockers for a safe session.",
    },
    footer: {
      tagline: "2XS Fitness Center — Where Serious Athletes Train.",
      bilingualNod: "Entrena con Orgullo / Train with Pride in Westchester, Miami, FL.",
      rights: "All Rights Reserved. 2XS Fitness Center, Inc.",
    }
  },
  es: {
    nav: {
      why: "Por qué 2XS",
      pricing: "Precios",
      trainer: "Luis (Entrenador)",
      layover: "Escalas de Aeropuerto",
      reviews: "Reseñas",
      location: "Visítanos",
    },
    hero: {
      badge: "Entrena Duro / Train Hard",
      headline: "Gimnasio Real. Resultados Reales. El Miami Real.",
      subheadline: "Hierro puro, levantamiento de pesas clásico y una comunidad de Miami muy unida. Sin modas, sin rodeos corporativos, solo entrenamiento serio desde 2010.",
      ctaPass: "Consigue tu Pase de un Día",
      ctaJoin: "Hazte Miembro Ahora",
      statsActive: "Miembros Activos",
      statsReviews: "4.5★ (207+ Reseñas)",
      statsLoyalty: "15+ Años de Lealtad",
    },
    why: {
      heading: "Sin Trucos. Solo Hierro.",
      subheading: "En 2XS, mantenemos viva la cultura del gimnasio real. Instalaciones limpias, maquinaria legendaria y una comunidad acogedora que representa al verdadero Miami.",
      items: [
        {
          title: "Limpio y Reparado de Inmediato",
          description: "Nuestros cables de máquinas, discos y mancuernas se limpian meticulosamente a diario y se reparan el mismo día. Un cable roto es un pecado aquí.",
        },
        {
          title: "El Espíritu Aunténtico Latino/Cubano de Miami",
          description: "Un santuario multicultural y multigeneracional donde personas mayores, atletas y trabajadores locales entrenan como familia.",
        },
        {
          title: "Entrenamiento Experto de Luis",
          description: "Entrenamiento dedicado y directo de Coach Luis, un referente local comprometido con tu progreso físico y tu seguridad.",
        },
        {
          title: "Sin Trampas de Contratos Corporativos",
          description: "No te obligamos a firmar débitos automáticos engorrosos ni te retenemos contra tu voluntad. Paga en efectivo, tarjeta o débito, con cancelaciones transparentes.",
        },
        {
          title: "Perfecto para Fuerza y Cardio",
          description: "Mancuernas pesadas de hasta 130 libras, máquinas Hammer Strength personalizadas cargadas con discos y una sección de cardio en excelente estado.",
        }
      ]
    },
    plans: {
      heading: "Sin Trampas de Contratos. Precios Flexibles.",
      subheading: "Precios que tienen sentido. Sin cargos de inscripción ridículamente altos, opciones simples para visitantes y locales.",
      bestValue: "Mejor Valor Comercial",
      popular: "Favorito Estándar",
      noFees: "Sin cargos administrativos ocultos",
      features: {
        equipment: "Variedad completa de hierro clásico y máquinas",
        cardio: "Acceso total a las máquinas de cardio",
        noTrap: "Efectivo o tarjeta — cancelación directa y simple",
        bilingual: "Atención amigable en inglés y español",
        lockers: "Limpieza diaria de lockers y vestidores",
      },
      items: [
        {
          title: "Pase Escala / Día",
          price: "$15",
          period: "por día individual",
          save: null,
          details: "Perfecto para turistas, viajeros de negocios y visitantes en escalas de avión en el aeropuerto MIA.",
          bulletPoints: [
            "Válido por 24 horas continuas",
            "Acceso total a las instalaciones (Fuerza y Cardio)",
            "Uso de lockers y vestidores",
            "Registro rápido, efectivo o tarjeta",
            "Se permite el resguardo de equipaje básico",
          ],
          cta: "Comprar Pase en Línea",
        },
        {
          title: "Membresía Mensual",
          price: "$45",
          period: "por mes",
          save: null,
          details: "Nuestra suscripción mensual clásica. Alto espíritu comunitario, enfoque total en el músculo, cero rodeos.",
          bulletPoints: [
            "Sin contrato, cancela cuando quieras",
            "Cero tarifas de inicio o anuales",
            "Evaluación de alineación básica de regalo",
            "Aceptamos efectivo, débito o crédito",
            "Acceso al área con música motivadora",
          ],
          cta: "Registrar Mensual",
        },
        {
          title: "Especial de 6 Meses",
          price: "$210",
          period: "por seis meses",
          save: "¡Ahorras $60 en total!",
          details: "El legendario precio especial local. Equivalente a solo $35/mes. Ideal para residentes dedicados de Miami.",
          bulletPoints: [
            "Equivalente a una tarifa de $35/mes",
            "Pago único — olvídate de cobros mensuales",
            "1 Sesión personalizada con Luis",
            "Permite congelar membresía (hasta 2 semanas)",
            "Pases de invitado ilimitados (1 por mes)",
          ],
          cta: "Asegurar el Mejor Valor",
        }
      ]
    },
    trainer: {
      heading: "Entrenado por Luis",
      subheading: "Pregunta por él directamente. Genuinamente invertido en tu progreso físico de por vida.",
      trainerName: "Luis 'El Toro' Rodriguez",
      role: "Entrenador Principal de Fuerza y Acondicionamiento",
      bio: "Coach Luis es uno de los pilares fundamentales de 2XS Fitness Center. Conocido en todo Miami por su ojo para la alineación técnica, planificación a medida y una actitud familiar que integra a la juventud local con los adultos mayores activos. Sin pantallas de colores ni tonterías cosméticas: entrenamiento real adaptado a la biomecánica articular, ganancia de fuerza pura y disciplina.",
      points: [
        "Más de 18 años de experiencia de entrenamiento en Miami",
        "Especialista en powerlifting y acondicionamiento atlético",
        "Pionero en metodologías de fuerza segura para adultos mayores y lesiones",
        "Compromiso genuino: registra tus récords en bitácoras físicas",
      ],
      specialtiesTitle: "Especialidades y Áreas de Enfoque",
      specialties: [
        "Fuerza Bruta y Barras",
        "Hipertrofia Funcional",
        "Movilidad Articular Senior",
        "Recuperación Post-Lesiones",
        "Acondicionamiento Cardiovascular",
      ],
      cta: "Programar Sesión con Luis",
    },
    layover: {
      heading: "¿Escala en el Aeropuerto o de Visita en Miami?",
      subheading: "Evita el aburrimiento del aeropuerto. Sáltate la terminal y entrena duro.",
      badge: "A solo 12 Minutos del Aeropuerto Int'l de Miami (MIA)",
      desc: "Sentarse en una terminal de aeropuerto durante 5 horas es horrible. 2XS es el lugar perfecto para los viajeros en escala. Pasa, guarda tu maleta, suda la gota gorda con la mejor música y lánzate renovado a tu vuelo. Estamos a un paso en coche de las terminales de MIA.",
      layoverTips: [
        {
          title: "Viaje de Ida y Vuelta Rápido",
          desc: "Estamos ubicados en Westchester/Miami, a solo 10-12 minutos en Uber o Lyft desde las terminales del aeropuerto MIA.",
        },
        {
          title: "Resguardo de Equipaje Incluido",
          desc: "Casilleros amplios y seguros. Todo nuestro personal bilingüe vigilará tus bolsos para que entrenes con absoluta soltura.",
        },
        {
          title: "Duchas y Vestidor Listos",
          desc: "Baños impecables. Toallas frescas disponibles para que puedas regresar directo al avión limpio y lleno de energía.",
        }
      ],
      estimatorHeading: "Planificador de Escalas de Avion (MIA)",
      estimatorLabelFlight: "¿Cuántas horas dura tu escala total?",
      estimatorLabelTransit: "Tiempo estimado de traslado (ida en minutos)",
      estimatorBtn: "Analizar Viabilidad del Entrenamiento",
      estimatorResultHeading: "Tu Plan de Escala",
      estimatorWorkoutLabel: "Rutina Recomendada:",
      workoutQuick: "La Bomba Express de Turbina (30-45 Minutos)",
      workoutQuickDesc: "Plan de acción rápido para bombear músculo. Superseries de empuje, jalón y zona media. Cero pérdida de tiempo.",
      workoutFull: "El Rompe-Vuelos Pesado (60-80 Minutos)",
      workoutFullDesc: "Entrenamiento completo con hierro sólido. Series de barras, poleas y música de alto octanaje para erradicar el jet lag.",
      workoutClose: "¡Precaución: Hora de Abordaje Próxima!",
      workoutCloseDesc: "El tráfico en el área de SW 40th o cerca de MIA puede ser impredecible. Te sugerimos tomar un batido de proteína en nuestro counter y limitarte a un estiramiento rápido.",
    },
    reviewsSection: {
      heading: "La Voz del Barrio en Miami",
      subheading: "Lo que opinan nuestros miembros históricos de más de 15 años y los visitantes de escala.",
      reputation: "Gran reputación en Westchester desde 2010.",
      count: "4.5 de 5 estrellas basadas en 207 miembros de gimnasio reales.",
      verified: "Opiniones extraídas directamente de registros de miembros y calificaciones públicas.",
    },
    faq: {
      heading: "Preguntas Frecuentes",
      q1: "¿El personal realmente habla español?",
      a1: "Sí, nuestro personal de recepción es plenamente bilingüe (inglés/español). Al ser un verdadero hito local de Miami, reflejamos la auténtica comunidad latina de Westchester. Todos son acogidos como de la familia.",
      q2: "¿Puedo ingresar mi bolso de deporte al área de máquinas?",
      a2: "Para optimizar el espacio de entrenamiento y mantener la seguridad en nuestra zona de pesas de alta densidad, no se permiten botes o maletines deportivos en el suelo de máquinas. Contamos con lockers seguros sin costo.",
      q3: "¿Tienen cargos escondidos de cancelación?",
      a3: "Bajo ninguna circunstancia. Detestamos las trampas de suscripción corporativas. Puedes adquirir pases de un día, meses sueltos o el especial de 6 meses prepagado. Sin firmas confusas de banco.",
      q4: "¿Ofrecen duchas y vestidores?",
      a4: "¡Por supuesto! Lockers muy higiénicos, vestidores cómodos y duchas en excelente estado se limpian varias veces al día para erradicar cualquier olor rancio o de bodega.",
    },
    visit: {
      heading: "Encuentra el Hierro",
      hoursTitle: "Horas de Operación",
      hoursWeekdays: "Lun - Vie: 5:00 AM - 10:00 PM",
      hoursSaturday: "Sábado: 6:00 AM - 6:00 PM",
      hoursSunday: "Domingo: 8:00 AM - 4:00 PM",
      addressTitle: "Dirección Física",
      phoneTitle: "Teléfono de Contacto",
      mapPlaceholder: "Marcador de Mapa Interactivo - Westchester, Miami FL",
      formHeading: "Solicitar Pase de un Día",
      formName: "Nombre Completo",
      formEmail: "Correo Electrónico",
      formPassType: "Suscripción de Interés",
      formMessage: "¿Cómo podemos ayudarte Coach Luis o el equipo?",
      formBtn: "Reservar Mi Pase de un Día",
      formSuccess: "¡Excelente! Presenta tu correo de confirmación a Luis o al asistente de recepción. ¡Bienvenido a 2XS!",
    },
    policies: {
      heading: "Nuestro Código de la Sala de Pesas",
      subheading: "Cómo mantenemos un entrenamiento limpio, seguro y auténtico para atletas de todas las edades.",
      compactTitle: "Distribución Densa e Íntima",
      compactDesc: "No desperdiciamos espacio en barras de jugos orgánicos ni salas virtuales de relajación. Cada metro tiene máquinas de alto nivel y hierro crudo. Regresa tus discos a su sitio.",
      bilingualTitle: "Soporte Bilingüe de Miami",
      bilingualDesc: "Español e inglés rebotan a diario por los parlantes. No tengas pena: practica tu inglés o español con nosotros mientras recargas tu shaker.",
      bagsTitle: "Cero Bolsos en la Sala",
      bagsDesc: "Con discos de hierro moviéndose constantemente, un bolso en el piso es un peligro inminente de caída. Guarda tus cosas en los casilleros seguros de cortesía.",
    },
    footer: {
      tagline: "2XS Fitness Center — Donde Entrenan los Atletas Serios.",
      bilingualNod: "Entrena con Orgullo / Train with Pride en Westchester, Miami, FL.",
      rights: "Todos los derechos reservados. 2XS Fitness Center, Inc.",
    }
  }
};

export const reviewsData: Review[] = [
  {
    name: "Rolando H.",
    duration: "15+ Years Member",
    relation: "Socio de más de 15 años",
    text: "I've been coming here for over 15 years. Always clean and properly maintained. The 6-month plan is a great deal and there is absolutely no corporate traps."
  },
  {
    name: "Constantine B.",
    duration: "Local Westchester Lifter",
    relation: "Levantador local",
    text: "Family-like environment, excellent staff, well-maintained machines. Extremely clean, and Luis knows exactly how to motivate both young lifters and active seniors. Recommend without reservations!"
  },
  {
    name: "Joerick F.",
    duration: "Miami Drop-in Athlete",
    relation: "Drop-in de Miami",
    text: "If your gym ain't like this, you're not getting the most out of your lifting. Classic, solid iron plates, zero corporate pretense, and awesome energetic music on the floor."
  },
  {
    name: "Alain L.",
    duration: "MIA Airport Layover Visitor",
    relation: "Visitante de Escala en Aeropuerto (MIA)",
    text: "One of the few gyms left that captures the true, gritty, classic essence of a weightlifting gym. Great atmosphere, family-friendly, and perfect day pass setup for my layover hours."
  }
];
