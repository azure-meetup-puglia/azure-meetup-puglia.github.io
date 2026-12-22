/**
 * Events data with JSON-LD Schema.org Event format
 * This data structure is designed to be automatically detected by dev.events
 *
 * Last synced: 2026-12-22T13:30:11.587Z
 * Auto-synced from Meetup.com
 */

export interface EventData {
  name: string;
  description: string;
  startDate: string; // ISO 8601 format
  endDate: string; // ISO 8601 format
  eventStatus: 'EventScheduled' | 'EventCancelled' | 'EventPostponed' | 'EventRescheduled';
  eventAttendanceMode: 'OfflineEventAttendanceMode' | 'OnlineEventAttendanceMode' | 'MixedEventAttendanceMode';
  location: {
    '@type': 'Place' | 'VirtualLocation';
    name: string;
    address?: {
      '@type': 'PostalAddress';
      streetAddress?: string;
      addressLocality: string;
      addressRegion: string;
      postalCode?: string;
      addressCountry: string;
    };
    url?: string; // For virtual events
  };
  image?: string[];
  sameAs?: string[]; // Alternate registration pages for the same event (Luma, Eventbrite...)
  standalone?: boolean; // Keep as its own event even if another one shares the same day
  organizer: {
    '@type': 'Organization';
    name: string;
    url: string;
  };
  offers?: {
    '@type': 'Offer';
    url: string;
    price: string;
    priceCurrency: string;
    availability: string;
    validFrom: string;
  };
  performer?: Array<{
    '@type': 'Person';
    name: string;
    description?: string;
  }>;
}

/**
 * Upcoming and past events
 * Synced from Meetup.com
 */
export const events: EventData[] = [
  {
    "name": "Ignite //localhost - Lecce",
    "description": "Evento della community Global AI Lecce: Ignite //localhost - Lecce (Lecce, Italia).",
    "startDate": "2027-02-15T09:00:00+01:00",
    "endDate": "2027-02-15T11:00:00.000Z",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italia",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/img/event/eblog0gb/c2710241a06f41dfa7577076d12cdaf9.png?w=600&h=600&mode=pad&format=webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Global AI Lecce",
      "url": "https://globalai.community/chapters/lecce/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://globalai.community/e/eblog0gb",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-12-22"
    }
  },
  {
    "name": "Azure Meetup Puglia 11# - Code Architects (Bari)",
    "description": "Siamo felici di annunciare il nuovo appuntamento di ***Azure Meetup Puglia***!\n\nUnisciti a noi per una serata dedicata all'innovazione!\nSarà un’occasione per incontrarci di persona, parlare, ascoltare le sessioni tecniche proposte da esperti professionisti, scambiare esperienze e approfondire temi come **Cloud, Azure, Sviluppo e Intelligenza Artificiale**.\n\nL’evento è **gratuito** e nasce dalla collaborazione con \\*\\*[Code Architects ](https://codearchitects.com/)\\*\\*che ringraziamo per l'ospita",
    "startDate": "2027-01-27T17:30:00+01:00",
    "endDate": "2027-01-27T20:30:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/317906626/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-12-21"
    }
  },
  {
    "name": "Santa Cloud Day 2027",
    "description": "Evento della community Global AI Lecce: Santa Cloud Day 2027 (Lecce, Italia).",
    "startDate": "2026-12-19T09:00:00+01:00",
    "endDate": "2026-12-19T11:00:00.000Z",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italia",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/img/event/51lr4ocv/0b59c5cba2404868b62f9f50d4023360.png?w=600&h=600&mode=pad&format=webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Global AI Lecce",
      "url": "https://globalai.community/chapters/lecce/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://globalai.community/e/51lr4ocv",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-11-26"
    }
  },
  {
    "name": "Azure Meetup Puglia 9# - UgoLopez.it - 10 Novembre - Bari (RSVP su EventBrite)",
    "description": "**🚨🚨**\n**L’evento è gratuito previa registrazione tramite [EventBrite](https://www.eventbrite.it/e/2003814369721/)! (l'RSVP della pagina del Meetup *non è ancora attivo*).**\n**🚨🚨**\n\nSiamo felici di annunciare il nuovo appuntamento di ***Azure Meetup Puglia***!\n\nUnisciti a noi per una serata dedicata all'innovazione!\nSarà un’occasione per incontrarci di persona, parlare, ascoltare le sessioni tecniche proposte da esperti professionisti, scambiare esperienze e approfondire temi come **Cloud, A",
    "startDate": "2026-11-10T17:30:00+01:00",
    "endDate": "2026-11-10T20:30:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/317101982/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-10-24"
    }
  },
  {
    "name": "Dev Days Lecce - 23 ottobre (RSVP su LUMA)",
    "description": "**🚨🚨**\n**L’evento è gratuito previa registrazione unicamente tramite questo link su [LUMA](https://luma.com/uyyudkfu): [https://luma.com/uyyudkfu](https://luma.com/uyyudkfu) !**\n**🚨🚨**\n\n🚀 **GitHub Copilot Dev Days tornano in Puglia!**\nRitornano a **Lecce** i *GitHub Copilot Dev Days*, l’iniziativa globale *community-led* dedicata all’AI-assisted coding con **GitHub Copilot**.\n\n**Dev Days, cosa sono?**\n✨ Dev Days è un’iniziativa globale, in presenza e guidata dalla community, che si svolge d",
    "startDate": "2026-10-23T17:30:00+02:00",
    "endDate": "2026-10-23T21:00:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italia",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/316482993/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-09-12"
    },
    "sameAs": [
      "https://luma.com/uyyudkfu"
    ]
  },
  {
    "name": "Build //localhost:Lecce",
    "description": "Evento della community Global AI Lecce: Build //localhost:Lecce (Lecce, Italia).",
    "startDate": "2026-06-18T18:00:00+02:00",
    "endDate": "2026-06-18T21:00:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italy",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/media/4wwkntrd/lecce.png?rmode=pad&width=480&height=270"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Global AI Lecce",
      "url": "https://globalai.community/chapters/lecce/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://globalai.community/events/build-localhost/soqu637z/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-06-04"
    },
    "sameAs": [
      "https://globalai.community/e/trahdmqs"
    ]
  },
  {
    "name": "Global Azure Puglia 2026 - 17 aprile - Bari",
    "description": "**🚨🚨**\n**L’evento è gratuito previa registrazione tramite [EventBrite](https://www.eventbrite.it/e/global-azure-puglia-2026-17-aprile-bari-tickets-1983983044694)! (l'RSVP della pagina del Meetup *non è ancora attivo*).**\n**🚨🚨**\n\n## Unisciti a noi per il Global Azure Puglia 2026! 🚀\n\nPreparati per una giornata interamente dedicata all'innovazione e alla tecnologia.\nIl **Global Azure** arriva in Puglia con un evento imperdibile: un'intera giornata per incontrarci di persona, confrontarci e app",
    "startDate": "2026-04-17T08:30:00+02:00",
    "endDate": "2026-04-17T18:00:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/313527271/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-02-27"
    }
  },
  {
    "name": "GitHub Copilot Dev Days Lecce - 30 marzo",
    "description": "**🚨🚨**\n**L’evento è gratuito previa registrazione tramite [EventBrite](https://www.eventbrite.it/e/github-copilot-dev-days-lecce-30-marzo-tickets-1984458840813)! (l'RSVP della pagina del Meetup *non è ancora attivo*).**\n**🚨🚨**\n\n🚀 **GitHub Copilot Dev Days arrivano in Puglia!**\nPortiamo anche a **Lecce** i *GitHub Copilot Dev Days*, l’iniziativa globale *community-led* dedicata all’AI-assisted coding con **GitHub Copilot**.\n\n📍 **Dove:** Officine Cantelmo – **Mediateca**, Lecce\n🗓 **Quando:*",
    "startDate": "2026-03-30T17:30:00+02:00",
    "endDate": "2026-03-30T20:30:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/313631083/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-03-05"
    }
  },
  {
    "name": "Azure Meetup Puglia 5# - Data Masters - 26 febbraio - Bari",
    "description": "**🚨🚨**\n**L’evento è gratuito e la registrazione è attiva tramite [questo link su EventBrite](https://www.eventbrite.it/e/azure-meetup-puglia-5-data-masters-26-febbraio-bari-tickets-1982208880120)! (l'RSVP della pagina del Meetup *non è ancora attivo*).**\n**🚨🚨**\n\nSiamo felici di annunciare il quinto appuntamento di ***Azure Meetup Puglia***!\n\nUnisciti a noi per una serata dedicata all'innovazione. Sarà un’occasione per incontrarci di persona, scambiare esperienze e approfondire temi caldi com",
    "startDate": "2026-02-26T18:00:00+01:00",
    "endDate": "2026-02-26T20:00:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/313178561/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-02-03"
    }
  },
  {
    "name": "Azure Meetup Puglia #4 Virtual Meetup 26 Gennaio ore 18:00",
    "description": "Siamo pronti per una prima parte del 2026 a dir poco esplosiva!\n\nAbbiamo appena aperto la Call for Speakers per [Global Azure Puglia 2026](https://sessionize.com/global-azure-puglia-2026/) e oggi annunciamo anche il primo evento 2026 di Azure Meetup Puglia!\n\n📍 Dove? Comodo comodo: online\n📆 Quando? Lunedì 26 gennaio\n🕕 Orario: 18:00 – 19:30 (ora italiana)\n📺 Live YouTube: [https://www.youtube.com/watch?v=2_qh9qYbTno](https://www.youtube.com/watch?v=2_qh9qYbTno)\n\nPotete registrarvi a questo link",
    "startDate": "2026-01-26T18:00:00+01:00",
    "endDate": "2026-01-26T19:30:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "TBD",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Puglia",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/312911379/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-01-16"
    }
  },
  {
    "name": "Santa Cloud Day - Christmas Edition - 20 dicembre",
    "description": "**🚨🚨**\n**L’evento è gratuito e la registrazione è attiva [SOLO tramite questo link dal portale di Global-AI](https://globalai.community/chapters/lecce/events/santa-cloud-day-christmas-edition/)! (l'RSVP della pagina del Meetup non è ancora attivo).**\n**🚨🚨**\n\nSanta Cloud Day - Christmas edition\n📍 Università del Salento – Polo Urbano STUDIUM 2000\nVia di Valesio 2, Lecce\n🗓 20 dicembre 2025\n⏰ 09:00 – 13:30\n\nLa [Global AI Community](https://globalai.community/chapters/lecce/events/santa-cloud-d",
    "startDate": "2025-12-20T09:00:00+01:00",
    "endDate": "2025-12-20T11:00:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italia",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/img/event/gvmzv2ji/3e653e391acb4cba99be974b2db43754.png?w=600&h=600&mode=pad&format=webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/312342685/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2025-12-08"
    },
    "sameAs": [
      "https://globalai.community/e/gvmzv2ji"
    ]
  },
  {
    "name": "Azure Meetup Puglia #2 - Desotech - 24 novembre",
    "description": "**🚨🚨**\n**L’evento è gratuito e la registrazione è attiva tramite [questo link su EventBrite](https://www.eventbrite.it/e/azure-meetup-puglia-desotech-24-novembre-tickets-1830963183169?aff=oddtdtcreator)! (l'RSVP della pagina del Meetup non è ancora attivo).**\n**🚨🚨**\n\nSiamo felici di annunciare il secondo appuntamento di ***Azure Meetup Puglia***!\nUn’occasione per conoscerci di persona, condividere esperienze e parlare di Cloud, Microsoft Azure, sviluppo e intelligenza artificiale.\n\nGrazie al",
    "startDate": "2025-11-24T18:30:00+01:00",
    "endDate": "2025-11-24T21:30:00+01:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Desotech",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Strada Privata Via Fortunato S. 61",
        "addressLocality": "Altamura",
        "addressRegion": "Puglia",
        "postalCode": "70022",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://secure.meetupstatic.com/photos/event/c/4/f/d/clean_527690429.webp"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.eventbrite.it/e/azure-meetup-puglia-desotech-24-novembre-tickets-1830963183169?aff=oddtdtcreator",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2025-10-31T00:00:00+01:00"
    },
    "performer": [
      {
        "@type": "Person",
        "name": "Carlo Sacchi",
        "description": "Organizer, Azure Meetup Puglia"
      }
    ],
    "sameAs": [
      "https://www.meetup.com/azure-meetup-puglia/events/311557721/"
    ]
  },
  {
    "name": "Nasce Azure Meetup Puglia - Kick Off meeting @ BIP Bari - 20 Ottobre",
    "description": "**🚨🚨 L’evento è gratuito e la registrazione è attiva tramite [questo link su EventBrite](https://www.eventbrite.it/e/nasce-azure-meetup-puglia-kick-off-meeting-bip-bari-20-ottobre-ore-18-tickets-1666469468039)! (l'RSVP della pagina del Meetup non è ancora attivo).🚨🚨**\n\nSiamo felici di annunciare il primo appuntamento di ***Azure Meetup Puglia***!\nUn’occasione per conoscerci di persona, condividere esperienze e parlare di Cloud, Microsoft Azure, sviluppo e intelligenza artificiale.\n\nGrazie al",
    "startDate": "2025-10-20T18:30:00+02:00",
    "endDate": "2025-10-20T21:30:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "BIP",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Via Venezia 13",
        "addressLocality": "Bari",
        "addressRegion": "Puglia",
        "postalCode": "70100",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/media/bmcjwr0p/highres_530271179.jpg?rmode=pad&width=480&height=270"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Azure Meetup Puglia",
      "url": "https://azure-meetup-puglia.github.io/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.meetup.com/azure-meetup-puglia/events/310886158/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2025-09-20T00:00:00+02:00"
    },
    "performer": [
      {
        "@type": "Person",
        "name": "Carlo Sacchi",
        "description": "Organizer, Azure Meetup Puglia"
      }
    ],
    "sameAs": [
      "https://globalai.community/chapters/lecce/events/azure-meetup-puglia-20-0ttobre-bari/",
      "https://www.eventbrite.it/e/nasce-azure-meetup-puglia-kick-off-meeting-bip-bari-20-ottobre-tickets-1666469468039"
    ]
  },
  {
    "name": "Global AI Community Day",
    "description": "Evento della community Global AI Lecce: Global AI Community Day (Lecce, Italia).",
    "startDate": "2025-09-05T14:30:00+02:00",
    "endDate": "2025-09-05T18:30:00+02:00",
    "eventStatus": "EventScheduled",
    "eventAttendanceMode": "OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Lecce, Italy",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Lecce",
        "addressRegion": "Puglia",
        "postalCode": "",
        "addressCountry": "IT"
      }
    },
    "image": [
      "https://globalai.community/media/yriel0gc/global-ai-lecce_621_sticker.png?rmode=pad&width=480&height=270"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Global AI Lecce",
      "url": "https://globalai.community/chapters/lecce/"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://globalai.community/chapters/lecce/events/global-ai-community-day/",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-06-04"
    },
    "sameAs": [
      "https://globalai.community/e/xnufvejo"
    ]
  }
];

/**
 * Generates JSON-LD schema for a single event
 */
export function generateEventSchema(event: EventData) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    ...event
  };
}

/**
 * Generates JSON-LD schema for all events (ItemList)
 */
export function generateEventsListSchema(events: EventData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": events.map((event, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Event",
        ...event
      }
    }))
  };
}

/**
 * Filter upcoming events (events that haven't ended yet)
 */
export function getUpcomingEvents(events: EventData[]): EventData[] {
  const now = new Date();
  return events
    .filter(event => new Date(event.endDate) >= now)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
}

/**
 * Filter past events
 */
export function getPastEvents(events: EventData[]): EventData[] {
  const now = new Date();
  return events
    .filter(event => new Date(event.endDate) < now)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
}
