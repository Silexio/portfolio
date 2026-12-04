import type { IconName } from "@/components/ui/Icon";
import MEASURED from "@/lib/reviews.json";
import type { Bilingual } from "@/lib/i18n/utils";
import type { Price } from "@/lib/price";
import type { Roi } from "@/lib/roi";

export const META = {
  title: {
    fr: "Développement logiciel et IA appliquée en Belgique | Silexio",
    en: "Software engineering & applied AI in Belgium | Silexio",
  },
  description: {
    fr: "Logiciels sur mesure, IA appliquée (assistants sur vos documents, agents, intégration de LLM) et automatisation pour les PME belges. Basé dans le Hainaut.",
    en: "Custom software, applied AI (document assistants, agents, LLM integration) and intelligent automation for Belgian SMEs. Based in Hainaut, Belgium.",
  },
} satisfies Record<string, Bilingual>;

export const EMAIL = "contact@silexio.be";

/** Ancrage géographique du profil service-area : commune de rattachement, pas d’adresse de rue. */
export const GEO = {
  locality: "Chapelle-lez-Herlaimont",
  postalCode: "7160",
  region: "Hainaut",
  country: "BE",
  latitude: 50.4167,
  longitude: 4.3333,
  radiusMeters: 45000,
} as const;

/**
 * Mentions légales belges. Le siège social et la TVA sont ceux de la coopérative SMartCoop :
 * ils vivent ici et dans le footer, jamais dans le JSON-LD local, qui doit pointer sur GEO.
 * `whatsappUrl` est un lien d’invitation : il ouvre la conversation sans publier le numéro,
 * qui n’a rien à faire dans ce dépôt public. Champs vides = affichage masqué.
 */
export const LEGAL: {
  entity: string;
  host: string;
  street: string;
  city: string;
  vat: string;
  whatsappUrl: string;
} = {
  entity: "Silexio",
  host: "Productions Associées asbl (Smart)",
  street: "Rue Coenraets 72",
  city: "1060 Bruxelles",
  vat: "BE 0896.755.397",
  whatsappUrl: "https://wa.me/message/GWBTZEIIOC4XF1",
};

export const URLS = {
  email: `mailto:${EMAIL}`,
  linkedin: "https://www.linkedin.com/company/silexio-be",
  github: "https://github.com/Silexio",
  /** Compte personnel : publié dans `sameAs` pour lier la personne au studio (E-E-A-T). */
  githubPersonal: "https://github.com/TheSawkit",
  /** Profil personnel : le studio a sa page entreprise, la personne a la sienne. */
  linkedinPersonal: "https://www.linkedin.com/in/nicolasjzw",
  /** Contribution publique au pilote libre des périphériques Razer, citée sous les réalisations. */
  openrazer: "https://github.com/openrazer/openrazer/commits?author=TheSawkit",
  facebook: "https://www.facebook.com/silexio",
  instagram: "https://www.instagram.com/silexio.be",
} as const;

/** Règles d’ouverture du calendrier de rendez-vous (jours/heures en heure de Bruxelles). */
export const BOOKING = {
  timezone: "Europe/Brussels",
  workdays: [1, 2, 3, 4, 5],
  startHour: 9,
  endHour: 17,
  slotMinutes: 30,
  horizonDays: 21,
  leadMinutes: 120,
} as const;

export type SocialId =
  "linkedin" | "github" | "facebook" | "instagram" | "whatsapp";

export const SOCIALS: { id: SocialId; label: string; url: string }[] = [
  { id: "linkedin", label: "LinkedIn", url: URLS.linkedin },
  { id: "github", label: "GitHub", url: URLS.github },
  { id: "facebook", label: "Facebook", url: URLS.facebook },
  { id: "instagram", label: "Instagram", url: URLS.instagram },
];

/** Pages dédiées (contenu dans lib/services.ts). L’identifiant sert aussi de source au formulaire. */
export type ServicePageId =
  | "software"
  | "ai"
  | "automation"
  | "infra"
  | "website"
  | "support";

export const I18N = {
  nav: {
    solutions: { fr: "Services", en: "Services" },
    work: { fr: "Réalisations", en: "Work" },
    offers: { fr: "Tarifs", en: "Pricing" },
    faq: { fr: "Questions", en: "FAQ" },
  },
  a11y: {
    skip: { fr: "Aller au contenu", en: "Skip to content" },
    menu: { fr: "Ouvrir le menu", en: "Open menu" },
    close: { fr: "Fermer", en: "Close" },
    toggleLang: { fr: "Passer en anglais", en: "Switch to French" },
    toggleTheme: { fr: "Basculer le thème", en: "Toggle theme" },
    home: { fr: "Silexio — retour en haut", en: "Silexio — back to top" },
    newTab: { fr: "ouvre un nouvel onglet", en: "opens in a new tab" },
    breadcrumb: { fr: "Fil d’Ariane", en: "Breadcrumb" },
    nav: { fr: "Navigation principale", en: "Main navigation" },
  },
  hero: {
    eyebrow: {
      fr: "Software Engineering · Applied AI · Intelligent Automation",
      en: "Software Engineering · Applied AI · Intelligent Automation",
    },
    titleA: {
      fr: "Des logiciels sur mesure,",
      en: "Custom software,",
    },
    titleB: {
      fr: "et de l’IA là où elle sert vraiment.",
      en: "and AI where it actually helps.",
    },
    lead: {
      fr: "Applications métier, intégration d’IA et automatisations pour les entreprises belges — du problème au système livré, documenté, qui vous appartient.",
      en: "Business applications, AI integration and automation for Belgian businesses — from the problem to a delivered, documented system you own.",
    },
    cta: { fr: "Parler de mon projet", en: "Tell me about your project" },
    work: { fr: "Voir les réalisations", en: "See the work" },
    rating: {
      fr: "{score} · {count} avis {platform}",
      en: "{score} · {count} {platform} reviews",
    },
    ratingChecked: {
      fr: "note relevée le {date}",
      en: "rating checked on {date}",
    },
  },
  solutions: {
    more: { fr: "En savoir plus", en: "Learn more" },
    websiteLead: {
      fr: "Pas encore de site, ou un site qui ne vous ressemble plus ?",
      en: "No website yet, or one that no longer looks like you?",
    },
    websiteLink: {
      fr: "C’est par ici : création de site internet",
      en: "This way: website design",
    },
  },
  work: {
    title: { fr: "Ce qui tourne déjà", en: "Already up and running" },
    lead: {
      fr: "Un outil livré à un client, des produits Silexio et des projets personnels menés jusqu’au bout. Chaque statut dit où en est le projet, sans arrondir.",
      en: "A tool delivered to a client, Silexio products and personal projects taken all the way. Each status says where the project stands, without rounding up.",
    },
    all: { fr: "Toutes les réalisations en détail", en: "Every project in detail" },
    details: { fr: "Voir la fiche", en: "Read the case" },
    label: { fr: "Réalisations", en: "Work" },
    carousel: { fr: "carrousel", en: "carousel" },
    slide: { fr: "diapositive", en: "slide" },
    position: {
      fr: "{name} — projet {n} sur {total}",
      en: "{name} — project {n} of {total}",
    },
    goTo: { fr: "Aller au projet {name}", en: "Go to project {name}" },
    prev: { fr: "Projet précédent", en: "Previous project" },
    next: { fr: "Projet suivant", en: "Next project" },
    site: { fr: "Voir le site", en: "Visit the site" },
    code: { fr: "Voir le code", en: "View the code" },
    install: { fr: "Installer", en: "Install" },
    client: { fr: "Projet client", en: "Client project" },
    product: { fr: "Produit Silexio", en: "Silexio product" },
    personal: { fr: "Projet personnel", en: "Personal project" },
    status: {
      production: { fr: "En production", en: "In production" },
      alpha: { fr: "Alpha", en: "Alpha" },
      ready: { fr: "Prêt, pas encore installé", en: "Ready, not yet installed" },
      shipped: { fr: "Livré", en: "Shipped" },
      wip: { fr: "En cours", en: "In progress" },
    },
    contribution: {
      fr: "Côté open source : le support du casque Razer Kraken Tournament Edition que j’ai ajouté à OpenRazer.",
      en: "On the open-source side: the Razer Kraken Tournament Edition support I added to OpenRazer.",
    },
    contributionLink: { fr: "Voir le commit", en: "See the commit" },
    roi: {
      fr: "≈ {hours} h rendues chaque mois",
      en: "≈ {hours} h given back each month",
    },
  },
  offers: {
    title: {
      fr: "Des prix clairs, étape par étape",
      en: "Clear prices, step by step",
    },
    lead: {
      fr: "Le premier échange est gratuit. Vous pouvez vous arrêter après chaque étape.",
      en: "The first conversation is free. You can stop after any step.",
    },
    free: { fr: "Gratuit", en: "Free" },
    from: { fr: "dès", en: "from" },
    perMonth: { fr: "/mois", en: "/month" },
    net: {
      fr: "soit {amount} TVA comprise",
      en: "i.e. {amount} incl. VAT",
    },
    note: {
      fr: "Montants hors TVA, à partir de — les tarifs s’adressent à des professionnels, qui récupèrent la TVA. Un particulier ajoute 21 %. Le périmètre exact et le montant définitif sont fixés par écrit avant de commencer, et vous ne payez rien à la commande.",
      en: "Amounts exclude VAT, starting from — these prices are for businesses, which reclaim VAT. A private customer adds 21%. The exact scope and final amount are set in writing before we start, and you pay nothing on order.",
    },
  },
  faq: {
    title: { fr: "Vos questions", en: "Your questions" },
    lead: {
      fr: "Les réponses franches à ce qu’on me demande avant de commencer.",
      en: "Straight answers to what people ask me before we start.",
    },
    more: {
      fr: "Une autre question ? Écrivez-moi",
      en: "Another question? Write to me",
    },
  },
  contact: {
    title: { fr: "Parlez-moi\nde votre projet.", en: "Tell me about\nyour project." },
    sub: {
      fr: "Ce qui coince, ce que vous voudriez à la place. Réponse sous 24 h, premier avis gratuit.",
      en: "What gets in the way, what you’d like instead. Reply within 24 hours, first opinion free.",
    },
    task: { fr: "Votre projet", en: "Your project" },
    taskPlaceholder: {
      fr: "Ex. : chaque vendredi, on recopie les bons de livraison PDF dans un tableau Excel pour préparer la facturation.",
      en: "E.g. every Friday we copy PDF delivery notes into a spreadsheet to prepare invoicing.",
    },
    cal: { fr: "Réserver un appel", en: "Book a call" },
  },
  form: {
    optional: { fr: "facultatif", en: "optional" },
    submitting: { fr: "Envoi…", en: "Sending…" },
    captchaLabel: {
      fr: "Vérification anti-robot",
      en: "Anti-bot verification",
    },
    errorRate: {
      fr: "Trop de demandes. Réessayez plus tard.",
      en: "Too many requests. Try again later.",
    },
    errorCaptcha: {
      fr: "Vérification anti-robot échouée. Réessayez.",
      en: "Anti-bot check failed. Try again.",
    },
    errorValidation: {
      fr: "Vérifiez les champs du formulaire.",
      en: "Please check the form fields.",
    },
  },
  lead: {
    topic: { fr: "Votre demande concerne", en: "Your request is about" },
    topicPlaceholder: { fr: "Je choisis…", en: "Pick one…" },
    topicSoftware: {
      fr: "Un logiciel ou une application",
      en: "Software or an application",
    },
    topicAi: { fr: "Un projet d’IA", en: "An AI project" },
    topicAutomation: { fr: "Une automatisation", en: "An automation" },
    topicInfra: {
      fr: "Hébergement et infrastructure",
      en: "Hosting and infrastructure",
    },
    topicWebsite: { fr: "Un site internet", en: "A website" },
    topicAdvice: { fr: "Un conseil technique", en: "Technical advice" },
    topicTakeover: {
      fr: "La reprise d’un projet existant",
      en: "Taking over an existing project",
    },
    taskHint: {
      fr: "Quelques lignes suffisent (20 caractères minimum).",
      en: "A few lines are enough (20 characters minimum).",
    },
    hours: { fr: "Temps perdu par semaine", en: "Time lost per week" },
    hoursPlaceholder: { fr: "Je choisis…", en: "Pick one…" },
    hoursLt1: { fr: "Moins d’une heure", en: "Less than an hour" },
    hours1to3: { fr: "1 à 3 heures", en: "1 to 3 hours" },
    hours3to10: { fr: "3 à 10 heures", en: "3 to 10 hours" },
    hoursGt10: { fr: "Plus de 10 heures", en: "More than 10 hours" },
    hoursUnknown: { fr: "Je ne sais pas", en: "I don’t know" },
    email: { fr: "Votre email", en: "Your email" },
    emailPlaceholder: { fr: "vous@entreprise.be", en: "you@company.com" },
    submit: { fr: "Envoyer", en: "Send" },
    successTitle: { fr: "Bien reçu.", en: "Got it." },
    successBody: {
      fr: "Je vous réponds sous 24 h. Un accusé de réception vient de partir dans votre boîte mail.",
      en: "I’ll reply within 24 hours. A confirmation has just been sent to your inbox.",
    },
    errorGeneric: {
      fr: `L’envoi a échoué. Réessayez, ou écrivez directement à ${EMAIL}.`,
      en: `Sending failed. Try again, or write directly to ${EMAIL}.`,
    },
    privacy: {
      fr: "Votre message m’est transmis par email, sans être enregistré sur le site.",
      en: "Your message is sent to me by email; the site doesn’t store it.",
    },
    privacyLink: { fr: "Mentions légales", en: "Privacy" },
  },
  service: {
    home: { fr: "Accueil", en: "Home" },
    offers: { fr: "Les offres concernées", en: "Related offers" },
    step: { fr: "Étape {n}", en: "Step {n}" },
    solution: { fr: "Ce que je mets en place", en: "What I put in place" },
    benefits: { fr: "Ce que vous y gagnez", en: "What you gain" },
    example: { fr: "Exemple", en: "Example" },
    related: { fr: "À lire aussi", en: "Read next" },
    coverage: { fr: "Où j’interviens", en: "Where I work" },
    coverageSub: {
      fr: "Sur place dans ces communes et leurs environs, à distance partout ailleurs en Belgique.",
      en: "On-site in these towns and around them, remotely anywhere else in Belgium.",
    },
  },
  booking: {
    eyebrow: { fr: "Rendez-vous", en: "Booking" },
    title: { fr: "Réservez\nun créneau.", en: "Book\na slot." },
    subtitle: {
      fr: "Choisissez un créneau, je vous confirme par email. Visio ou appel — comme vous préférez.",
      en: "Pick a slot, I confirm by email. Video or call — your choice.",
    },
    tzNote: {
      fr: "Heures affichées en heure de Bruxelles",
      en: "Times shown in Brussels time",
    },
    pickDay: { fr: "Choisissez un jour", en: "Pick a day" },
    pickSlot: { fr: "Choisissez un horaire", en: "Pick a time" },
    morning: { fr: "Matin", en: "Morning" },
    afternoon: { fr: "Après-midi", en: "Afternoon" },
    noSlots: {
      fr: "Aucun créneau disponible ce jour",
      en: "No slots available that day",
    },
    loadingSlots: {
      fr: "Chargement des disponibilités…",
      en: "Loading availability…",
    },
    slotsError: {
      fr: "Impossible de charger les disponibilités. Réessayez.",
      en: "Couldn’t load availability. Try again.",
    },
    selectedSlot: { fr: "Créneau choisi", en: "Selected slot" },
    change: { fr: "Modifier", en: "Change" },
    formTitle: { fr: "Vos coordonnées", en: "Your details" },
    name: { fr: "Nom", en: "Name" },
    namePlaceholder: { fr: "Votre nom", en: "Your name" },
    email: { fr: "Email", en: "Email" },
    emailPlaceholder: { fr: "vous@exemple.com", en: "you@example.com" },
    phone: { fr: "Téléphone", en: "Phone" },
    phonePlaceholder: { fr: "+32 4xx xx xx xx", en: "+32 4xx xx xx xx" },
    phoneNote: {
      fr: "Votre numéro me sert à vous joindre et à l’ajouter à ma liste de confiance (anti-spam).",
      en: "Your number lets me reach you and add you to my trusted list (anti-spam).",
    },
    mode: { fr: "Format", en: "Format" },
    modeVideo: { fr: "Visio", en: "Video" },
    modeCall: { fr: "Appel", en: "Call" },
    message: { fr: "Message", en: "Message" },
    messagePlaceholder: {
      fr: "En une phrase, votre besoin",
      en: "In one line, your need",
    },
    submit: { fr: "Envoyer la demande", en: "Send request" },
    successTitle: { fr: "Demande envoyée", en: "Request sent" },
    successBody: {
      fr: "Merci ! Je vous confirme le rendez-vous par email très vite.",
      en: "Thanks! I’ll confirm the booking by email shortly.",
    },
    errorGeneric: {
      fr: "Une erreur est survenue. Réessayez.",
      en: "Something went wrong. Try again.",
    },
    errorSlotTaken: {
      fr: "Ce créneau vient d’être pris. Choisissez-en un autre.",
      en: "This slot was just taken. Please pick another.",
    },
  },
  footer: {
    rights: { fr: "Tous droits réservés", en: "All rights reserved" },
    tag: { fr: "Fait en Belgique", en: "Made in Belgium" },
    tagline: {
      fr: "Automatisation, intégrations et logiciels métier pour les PME. Un seul interlocuteur, dans le Hainaut ou à distance.",
      en: "Automation, integrations and custom software for small businesses. One person to talk to, across Hainaut or remotely.",
    },
    servicesTitle: { fr: "Services", en: "Services" },
    contactTitle: { fr: "Contact", en: "Contact" },
    followTitle: { fr: "Suivre", en: "Follow" },
    legal: { fr: "Mentions légales", en: "Legal" },
    country: { fr: "Belgique", en: "Belgium" },
    vatLabel: { fr: "TVA", en: "VAT" },
    seat: {
      fr: "Facturation via",
      en: "Invoiced through",
    },
    whatsapp: { fr: "Écrire sur WhatsApp", en: "Message on WhatsApp" },
  },
} as const;

/** Libellés communs aux deux formulaires, résolus en strings. */
type FormLabels = Record<keyof typeof I18N.form, string>;

/** Libellés de la réservation : ses clés propres, plus celles que les deux formulaires partagent. */
export type BookingLabels = Record<keyof typeof I18N.booking, string> &
  FormLabels;

/** Libellés du formulaire de demande : ses clés propres, plus les clés partagées. */
export type LeadLabels = Record<keyof typeof I18N.lead, string> & FormLabels;

/** Templates des emails de réservation (résolus serveur via t(), placeholders remplacés ensuite). */
export const BOOKING_EMAILS = {
  owner: {
    subject: {
      fr: "Nouvelle demande de RDV — {name}",
      en: "New booking request — {name}",
    },
    heading: {
      fr: "Nouvelle demande de rendez-vous",
      en: "New booking request",
    },
    fields: {
      slot: { fr: "Créneau", en: "Slot" },
      mode: { fr: "Format", en: "Format" },
      name: { fr: "Nom", en: "Name" },
      email: { fr: "Email", en: "Email" },
      phone: { fr: "Téléphone", en: "Phone" },
      message: { fr: "Message", en: "Message" },
    },
    confirm: { fr: "Confirmer le rendez-vous", en: "Confirm booking" },
    refuse: { fr: "Refuser", en: "Decline" },
    hint: {
      fr: "Le créneau est en pièce jointe (.ics, statut provisoire) : ajoute-le à ton agenda pour le tenir, et supprime-le si tu refuses.\nPense à ajouter le numéro à ta liste de confiance avant de confirmer.",
      en: "The slot is attached (.ics, tentative): add it to your calendar to hold it, and delete it if you decline.\nRemember to whitelist the number before confirming.",
    },
  },
  pending: {
    subject: {
      fr: "Votre demande de rendez-vous — Silexio",
      en: "Your booking request — Silexio",
    },
    body: {
      fr: "Bonjour,\n\nVotre demande de rendez-vous le {slot} ({mode}) a bien été reçue.\nJe la confirme par email très vite — vous recevrez alors le lien visio ou les modalités de l’appel.\n\nÀ très vite,\nNicolas — Silexio",
      en: "Hello,\n\nYour booking request for {slot} ({mode}) has been received.\nI’ll confirm it by email shortly — you’ll then get the video link or the call details.\n\nTalk soon,\nNicolas — Silexio",
    },
  },
  confirmed: {
    subject: {
      fr: "Rendez-vous confirmé — {slot}",
      en: "Booking confirmed — {slot}",
    },
    body: {
      fr: "Bonjour {name},\n\nVotre rendez-vous du {slot} est confirmé.\n\n{meetingInfo}\n\n{calendar}\n\nÀ très vite,\nNicolas — Silexio",
      en: "Hi {name},\n\nYour booking on {slot} is confirmed.\n\n{meetingInfo}\n\n{calendar}\n\nTalk soon,\nNicolas — Silexio",
    },
    calendar: {
      fr: "Ajoutez-le à votre agenda :\n{url}\n(Le fichier .ics en pièce jointe fait la même chose dans Apple Calendar, Outlook ou Infomaniak.)",
      en: "Add it to your calendar:\n{url}\n(The attached .ics does the same in Apple Calendar, Outlook or Infomaniak.)",
    },
    calendarLabel: {
      fr: "Ajouter à Google Agenda",
      en: "Add to Google Calendar",
    },
    meetingVideo: {
      fr: "Lien visio : {url}\n(Je rejoins en premier pour ouvrir la salle.)",
      en: "Video link: {url}\n(I’ll join first to open the room.)",
    },
    meetingCall: {
      fr: "Je vous appelle au numéro fourni à l’heure convenue.",
      en: "I’ll call you on the number you provided at the agreed time.",
    },
  },
  refused: {
    subject: {
      fr: "À propos de votre demande de rendez-vous",
      en: "About your booking request",
    },
    body: {
      fr: "Bonjour {name},\n\nJe ne peux malheureusement pas honorer le créneau du {slot}.\nN’hésitez pas à en choisir un autre sur silexio.be ou à me répondre directement.\n\nÀ bientôt,\nNicolas — Silexio",
      en: "Hi {name},\n\nUnfortunately I can’t take the {slot} slot.\nFeel free to pick another one on silexio.be or reply directly.\n\nBest,\nNicolas — Silexio",
    },
  },
  ownerConfirmed: {
    subject: {
      fr: "RDV confirmé — {slot} — {name}",
      en: "Booking confirmed — {slot} — {name}",
    },
    body: {
      fr: "Tu as confirmé le rendez-vous avec {name} ({email} · {phone}) le {slot}.\n\n{meetingInfo}\n\n{calendar}\n\nL’événement est aussi en pièce jointe (.ics).",
      en: "You confirmed the booking with {name} ({email} · {phone}) on {slot}.\n\n{meetingInfo}\n\n{calendar}\n\nThe event is also attached (.ics).",
    },
    meetingCall: {
      fr: "Format : appel. Tu appelles {name} au numéro fourni.",
      en: "Format: call. You call {name} on the provided number.",
    },
  },
  ics: {
    summary: { fr: "Rendez-vous Silexio", en: "Silexio booking" },
    ownerSummaryPending: {
      fr: "RDV {name} — à confirmer",
      en: "Booking {name} — to confirm",
    },
    ownerSummary: { fr: "RDV {name}", en: "Booking {name}" },
    descriptionVideo: {
      fr: "Visio Silexio — lien : {url}",
      en: "Silexio video call — link: {url}",
    },
    descriptionVideoPending: {
      fr: "Visio Silexio — le lien arrive avec la confirmation.",
      en: "Silexio video call — the link comes with the confirmation.",
    },
    descriptionCall: {
      fr: "Appel téléphonique avec Silexio.",
      en: "Phone call with Silexio.",
    },
    locationVideo: { fr: "Visioconférence", en: "Video call" },
    locationCall: { fr: "Appel téléphonique", en: "Phone call" },
  },
} as const;

/** Strings de la page d’action propriétaire (confirmation/refus en deux temps). */
export const BOOKING_ACTION = {
  confirmQuestion: {
    fr: "Confirmer ce rendez-vous ?",
    en: "Confirm this booking?",
  },
  refuseQuestion: {
    fr: "Refuser ce rendez-vous ?",
    en: "Decline this booking?",
  },
  confirmCta: { fr: "Confirmer", en: "Confirm" },
  refuseCta: { fr: "Refuser", en: "Decline" },
  confirmedTitle: { fr: "Rendez-vous confirmé", en: "Booking confirmed" },
  confirmedBody: {
    fr: "Le client a reçu un email avec les modalités.",
    en: "The client received an email with the details.",
  },
  refusedTitle: { fr: "Rendez-vous refusé", en: "Booking declined" },
  refusedBody: {
    fr: "Le créneau est de nouveau disponible. Le client a été prévenu.",
    en: "The slot is available again. The client has been notified.",
  },
  alreadyTitle: { fr: "Déjà traité", en: "Already handled" },
  alreadyBody: {
    fr: "Ce rendez-vous a déjà été traité.",
    en: "This booking has already been handled.",
  },
  expiredTitle: { fr: "Créneau dépassé", en: "Slot in the past" },
  expiredBody: {
    fr: "Ce créneau est déjà passé.",
    en: "This slot is already in the past.",
  },
  invalidTitle: { fr: "Lien invalide", en: "Invalid link" },
  invalidBody: {
    fr: "Ce lien est invalide ou a expiré.",
    en: "This link is invalid or has expired.",
  },
  summaryLabel: { fr: "Demande", en: "Request" },
} as const;

/**
 * Emails du formulaire de demande. La notification propriétaire est toujours en
 * français et indique la langue du prospect ; l’accusé de réception ne reprend jamais le texte
 * saisi, sinon le formulaire servirait de relais pour envoyer n’importe quoi à n’importe qui.
 */
export const LEAD_EMAILS = {
  owner: {
    subject: "Nouvelle demande ({source}) — {email}",
    heading: "Nouvelle demande depuis le site",
    fields: {
      task: "Demande",
      topic: "Type de demande",
      hours: "Temps perdu / semaine",
      email: "Email",
      source: "Page",
      locale: "Langue",
    },
    hint: "Réponds directement à cet email : la réponse part chez le prospect.",
  },
  ack: {
    subject: { fr: "Bien reçu — Silexio", en: "Got it — Silexio" },
    body: {
      fr: "Bonjour,\n\nVotre demande est bien arrivée. Je la lis et je vous réponds sous 24 h.\n\nSi vous avez une capture d’écran ou un exemple de fichier, répondez simplement à cet email.\n\nÀ très vite,\nNicolas — Silexio",
      en: "Hello,\n\nYour request has arrived. I’ll read it and reply within 24 hours.\n\nIf you have a screenshot or a sample file, simply reply to this email.\n\nTalk soon,\nNicolas — Silexio",
    },
  },
  sources: {
    home: "Accueil",
    software: "Logiciel sur mesure",
    ai: "IA appliquée",
    automation: "Automatisation",
    infra: "Infrastructure",
    website: "Site internet",
    support: "Dépannage",
  },
} as const;

export type DomainId = "build" | "ai" | "automate" | "infra";

/** Les planches disponibles. « repair » et « website » n'ont pas de panneau sur l'accueil, seulement leur page. */
export type ArtId = DomainId | "repair" | "website";

type Domain = {
  id: DomainId;
  /** Le nom du métier, en anglais dans les deux langues : c'est la signature de la marque. */
  category: string;
  title: Bilingual;
  lead: Bilingual;
  service: ServicePageId;
};

/** Les quatre métiers de Silexio, chacun compris d’un coup d'œil grâce à son illustration. */
export const DOMAINS: Domain[] = [
  {
    id: "build",
    category: "Software Engineering",
    title: { fr: "Construire", en: "Build" },
    lead: {
      fr: "L’outil métier qu’aucun éditeur ne vend.",
      en: "The business tool no vendor sells.",
    },
    service: "software",
  },
  {
    id: "ai",
    category: "Applied AI",
    title: { fr: "Comprendre", en: "Understand" },
    lead: {
      fr: "Vos documents répondent, sources à l’appui.",
      en: "Your documents answer, sources included.",
    },
    service: "ai",
  },
  {
    id: "automate",
    category: "Intelligent Automation",
    title: { fr: "Automatiser", en: "Automate" },
    lead: {
      fr: "Les PDF se recopient seuls dans Excel.",
      en: "PDFs copy themselves into your spreadsheets.",
    },
    service: "automation",
  },
  {
    id: "infra",
    category: "Infrastructure & DevOps",
    title: { fr: "Héberger", en: "Host" },
    lead: {
      fr: "En ligne, surveillé, sauvegardé.",
      en: "Online, monitored, backed up.",
    },
    service: "infra",
  },
];

type PlanningTask = {
  label: Bilingual;
  /** Colonnes occupées dans la semaine, de 1 (lundi) à 6 (fin de vendredi). */
  span: [number, number];
  tone?: "accent" | "todo";
};

type PlanningRow = {
  team: Bilingual;
  tasks: PlanningTask[];
};

const PLANNING_ROWS: PlanningRow[] = [
  {
    team: { fr: "Équipe A", en: "Team A" },
    tasks: [
      {
        label: { fr: "Pose — chantier 12", en: "Install — site 12" },
        span: [1, 3],
      },
      { label: { fr: "Métrés", en: "Measurements" }, span: [4, 6] },
    ],
  },
  {
    team: { fr: "Équipe B", en: "Team B" },
    tasks: [
      {
        label: { fr: "Livraison matériaux", en: "Materials delivery" },
        span: [2, 5],
        tone: "accent",
      },
    ],
  },
  {
    team: { fr: "Équipe C", en: "Team C" },
    tasks: [
      { label: { fr: "Devis", en: "Quote" }, span: [1, 2] },
      {
        label: { fr: "Rénovation — chantier 9", en: "Renovation — site 9" },
        span: [3, 6],
      },
    ],
  },
  {
    team: { fr: "Atelier", en: "Workshop" },
    tasks: [
      {
        label: {
          fr: "Stock : 3 commandes à valider",
          en: "Stock: 3 orders to approve",
        },
        span: [1, 6],
        tone: "todo",
      },
    ],
  },
];

/**
 * Libellés des illustrations. Elles sont décoratives (aria-hidden) mais lues par tous les voyants :
 * elles se traduisent comme le reste. Le planning est un exemple, annoncé comme tel à l’écran.
 */
export const ART = {
  chores: [
    { fr: "ressaisie", en: "re-typing" },
    { fr: "copier-coller", en: "copy-paste" },
    { fr: "relances à la main", en: "manual reminders" },
    { fr: "rapport du lundi", en: "Monday report" },
    { fr: "mêmes questions", en: "same questions" },
    { fr: "PDF à relire", en: "PDFs to reread" },
    { fr: "e-mails triés un à un", en: "emails sorted one by one" },
    { fr: "factures ressaisies", en: "re-typed invoices" },
  ],
  infra: [
    { fr: "Serveur", en: "Server" },
    { fr: "Sauvegardes", en: "Backups" },
    { fr: "Surveillance", en: "Monitoring" },
    { fr: "Certificat", en: "Certificate" },
    { fr: "Mises à jour", en: "Updates" },
  ],
  ai: {
    docs: [
      { fr: "Contrats", en: "Contracts" },
      { fr: "Procédures", en: "Procedures" },
      { fr: "Dossiers", en: "Files" },
    ],
    answer: { fr: "Réponse", en: "Answer" },
    source: { fr: "contrat.pdf · p. 12", en: "contract.pdf · p. 12" },
  },
  site: {
    cta: { fr: "Demander un devis", en: "Request a quote" },
    inbox: { fr: "Vos demandes", en: "Your enquiries" },
    entries: [
      { fr: "Binche — toiture", en: "Binche — roofing" },
      { fr: "Jumet — devis", en: "Jumet — quote" },
      { fr: "Morlanwelz — rappel", en: "Morlanwelz — call back" },
    ],
  },
  planning: {
    title: { fr: "Planning — semaine 38", en: "Schedule — week 38" },
    sample: { fr: "Exemple", en: "Sample" },
    days: [
      { fr: "Lun", en: "Mon" },
      { fr: "Mar", en: "Tue" },
      { fr: "Mer", en: "Wed" },
      { fr: "Jeu", en: "Thu" },
      { fr: "Ven", en: "Fri" },
    ],
    rows: PLANNING_ROWS,
    today: { fr: "Aujourd’hui", en: "Today" },
    checklist: [
      { fr: "Pose — chantier 12", en: "Install — site 12" },
      { fr: "Photos avant travaux", en: "Before-work photos" },
      { fr: "Signature du client", en: "Client signature" },
    ],
  },
};

export type OfferId =
  "intro" | "diagnostic" | "site" | "automation" | "software" | "care";

type Offer = {
  id: OfferId;
  name: Bilingual;
  price: Price;
  /** Ce que le client obtient, en une ligne : c’est aussi la description de l’offre dans le JSON-LD. */
  summary: Bilingual;
};

/**
 * L’échelle d’offres, dans l’ordre où un client la gravit. **Montants hors TVA** : c’est la base
 * de calcul commerciale, celle du JSON-LD et celle de l’affichage — ces tarifs s’adressent à des
 * professionnels. Le total TVA comprise accompagne chaque montant pour le particulier
 * (`lib/price.ts`). Les planchers viennent du catalogue « Offres & tarifs » du Notion, réconcilié
 * avec le Business Plan quand les deux se recoupent — c’est le seul endroit où ils vivent.
 */
export const OFFERS: Offer[] = [
  {
    id: "intro",
    name: { fr: "Premier échange", en: "First conversation" },
    price: { amount: 0, from: false, monthly: false },
    summary: {
      fr: "Un avis franc sous 24 h",
      en: "An honest opinion within 24 hours",
    },
  },
  {
    id: "diagnostic",
    name: { fr: "Diagnostic", en: "Diagnostic" },
    price: { amount: 600, from: true, monthly: false },
    summary: {
      fr: "Ce qui coince, chiffré",
      en: "What is broken, costed",
    },
  },
  {
    id: "site",
    name: { fr: "Site internet", en: "Website" },
    price: { amount: 900, from: true, monthly: false },
    summary: {
      fr: "Une vitrine qui travaille",
      en: "A site that does its job",
    },
  },
  {
    id: "automation",
    name: { fr: "Automatisation", en: "Automation" },
    price: { amount: 900, from: true, monthly: false },
    summary: {
      fr: "Une tâche supprimée",
      en: "One task gone for good",
    },
  },
  {
    id: "software",
    name: { fr: "Logiciel métier", en: "Business software" },
    price: { amount: 5000, from: true, monthly: false },
    summary: {
      fr: "Votre outil sur mesure",
      en: "Your custom tool",
    },
  },
  {
    id: "care",
    name: { fr: "Suivi", en: "Care plan" },
    price: { amount: 99, from: true, monthly: true },
    summary: {
      fr: "Hébergé, surveillé, entretenu",
      en: "Hosted, monitored, maintained",
    },
  },
];

export type FaqEntry = {
  q: Bilingual;
  a: Bilingual;
};

/** Partagée entre l’accueil et la page automatisation : une seule formulation de l’obligation. */
export const PEPPOL_FAQ: FaqEntry = {
  q: {
    fr: "La facture électronique Peppol est obligatoire : pouvez-vous m’aider ?",
    en: "Peppol e-invoicing is now mandatory — can you help?",
  },
  a: {
    fr: "Depuis le 1er janvier 2026, les entreprises belges assujetties à la TVA s’échangent leurs factures sous forme électronique structurée, via le réseau Peppol. Je ne remplace pas votre comptable : je branche votre facturation sur le reste de vos outils, pour que les factures entrantes et sortantes ne soient plus retraitées à la main.",
    en: "Since 1 January 2026, VAT-registered Belgian businesses exchange invoices in a structured electronic format over the Peppol network. I don’t replace your accountant: I connect your invoicing to the rest of your tools, so incoming and outgoing invoices are no longer re-handled by hand.",
  },
};

/** Partagée entre l’accueil et la page infrastructure : un seul périmètre du suivi. */
export const CARE_FAQ: FaqEntry = {
  q: {
    fr: "Que comprend le suivi mensuel ?",
    en: "What does the monthly care plan include?",
  },
  a: {
    fr: "Surveillance, sauvegardes, mises à jour contrôlées, petites corrections, vérification du domaine et du certificat, et un rapport synthétique. Le support y est non urgent. Ce forfait ne couvre pas une refonte, une nouvelle fonctionnalité importante ni une astreinte 24 h/24 : ces besoins font l’objet d’un devis à part. Le périmètre exact est écrit dans le contrat.",
    en: "Monitoring, backups, controlled updates, small fixes, domain and certificate checks, and a short report. Support is non-urgent. The plan does not cover a redesign, a major new feature or round-the-clock standby: those are quoted separately. The exact scope is written into the contract.",
  },
};

export const FAQ: FaqEntry[] = [
  {
    q: { fr: "Combien ça coûte ?", en: "How much does it cost?" },
    a: {
      fr: "Le premier échange est gratuit. Les étapes suivantes ont un prix affiché, du diagnostic au logiciel métier : voyez les tarifs plus haut. Le montant exact est fixé par écrit avant de commencer — jamais de facture surprise en cours de route.",
      en: "The first conversation is free. Each following step has a published price, from the diagnostic to the business software: see pricing above. The exact amount is set in writing before we start — never a surprise invoice along the way.",
    },
  },
  CARE_FAQ,
  {
    q: {
      fr: "Comment savoir si ma tâche peut être automatisée ?",
      en: "How do I know if my task can be automated?",
    },
    a: {
      fr: "Si elle se répète, suit des règles et passe par un ordinateur, il y a de bonnes chances. Décrivez-la en quelques lignes dans le formulaire : je vous réponds franchement, y compris quand la réponse est non, ou quand un simple réglage de votre logiciel actuel suffit.",
      en: "If it repeats, follows rules and goes through a computer, odds are good. Describe it in a few lines in the form: I’ll answer honestly — including when the answer is no, or when a simple setting in your current software is enough.",
    },
  },
  {
    q: {
      fr: "Je n’y connais rien en informatique, est-ce un problème ?",
      en: "I know nothing about IT — is that a problem?",
    },
    a: {
      fr: "C’est même la situation la plus courante. Vous m’expliquez votre problème avec vos mots, je traduis en solution. Je ne vous ferai jamais un devis bourré de termes techniques que vous devriez aller chercher sur Google pour comprendre ce que vous payez.",
      en: "That is in fact the most common situation. You explain your problem in your own words, I translate it into a solution. You’ll never get a quote stuffed with technical terms you’d have to google to understand what you’re paying for.",
    },
  },
  {
    q: {
      fr: "Faut-il changer de logiciels ?",
      en: "Do I have to change software?",
    },
    a: {
      fr: "Rarement. J’automatise d’abord autour de ce que vous utilisez déjà — Excel, votre logiciel de facturation, votre boîte mail. Changer d’outil n’est proposé que s’il vous coûte plus qu’il ne vous rapporte.",
      en: "Rarely. I automate around what you already use first — spreadsheets, your invoicing software, your mailbox. Switching tools is only suggested when one costs you more than it gives back.",
    },
  },
  {
    q: {
      fr: "Qu’est-ce que l’intelligence artificielle peut m’apporter concrètement ?",
      en: "What can artificial intelligence actually do for me?",
    },
    a: {
      fr: "Du temps, pas de la magie. Trier les demandes qui arrivent par mail, extraire les informations d’un PDF au lieu de les recopier, répondre à partir de vos documents en citant la source, préparer un premier jet. Vos données ne partent chez un fournisseur d’IA que si vous le décidez : les modèles peuvent tourner chez vous. Et je ne vous vendrai jamais de l’IA là où un simple script fait le travail pour bien moins cher.",
      en: "Time, not magic. Sorting incoming email requests, pulling data out of a PDF instead of re-typing it, answering from your own documents with the source cited, drafting a first version. Your data only goes to an AI provider if you decide so: the models can run at your office. And I’ll never sell you AI where a plain script does the job for far less.",
    },
  },
  PEPPOL_FAQ,
  {
    q: {
      fr: "En combien de temps est-ce prêt ?",
      en: "How long until it’s ready?",
    },
    a: {
      fr: "Une automatisation ciblée se met en place en quelques semaines. Un logiciel métier, comptez de un à trois mois selon l’ampleur. Dans tous les cas vous voyez une première version qui fonctionne très tôt, pas seulement à la fin.",
      en: "A targeted automation is in place within a few weeks. Custom business software runs one to three months depending on scope. In every case you see a working first version early, not only at the end.",
    },
  },
  {
    q: {
      fr: "Comment se passe le paiement ?",
      en: "How does payment work?",
    },
    a: {
      fr: "Vous ne payez rien à la commande. Le devis fixe le montant par écrit avant qu’on commence, et la facture part après la prestation. Une mission longue se découpe en étapes, chacune avec son devis et sa facture, pour que vous puissiez vous arrêter après n’importe laquelle.",
      en: "You pay nothing up front. The quote sets the amount in writing before we start, and the invoice goes out after the work is done. A longer engagement is split into steps, each with its own quote and invoice, so you can stop after any of them.",
    },
  },
  {
    q: {
      fr: "Est-ce que je reste propriétaire de l’outil et de mes données ?",
      en: "Do I stay the owner of the tool and my data?",
    },
    a: {
      fr: "Toujours. Le code source vous est livré, vos données restent les vôtres, et je vous explique comment tout récupérer si un jour vous partez ailleurs. Vous n’êtes captif de personne, moi compris.",
      en: "Always. The source code is delivered to you, your data stays yours, and I show you how to take everything with you if you ever move on. You’re locked into no one — including me.",
    },
  },
  {
    q: {
      fr: "J’ai déjà un logiciel ou un prestataire, pouvez-vous reprendre ?",
      en: "I already have software or a provider — can you take over?",
    },
    a: {
      fr: "Oui. Je reprends l’existant, je vous dis honnêtement ce qui vaut la peine d’être gardé et ce qui doit être refait, et je m’occupe de la transition. Vous n’avez pas à la gérer vous-même.",
      en: "Yes. I take over what exists, tell you honestly what’s worth keeping and what needs rebuilding, and handle the transition. You don’t have to manage it yourself.",
    },
  },
];

type CoverageArea = {
  label: Bilingual;
  cities: string[];
};

/** Communes servies : alimente l’areaServed du JSON-LD et la zone d’intervention de la page dépannage. */
export const COVERAGE: CoverageArea[] = [
  {
    label: {
      fr: "Autour de Chapelle-lez-Herlaimont",
      en: "Around Chapelle-lez-Herlaimont",
    },
    cities: [
      "Chapelle-lez-Herlaimont",
      "Godarville",
      "Piéton",
      "Manage",
      "Seneffe",
      "Morlanwelz",
    ],
  },
  {
    label: { fr: "Région de Charleroi", en: "Charleroi area" },
    cities: [
      "Charleroi",
      "Courcelles",
      "Fontaine-l’Évêque",
      "Anderlues",
      "Montigny-le-Tilleul",
      "Gosselies",
    ],
  },
  {
    label: { fr: "Le Centre", en: "La Louvière area" },
    cities: [
      "La Louvière",
      "Binche",
      "Le Rœulx",
      "Soignies",
      "Braine-le-Comte",
      "Écaussinnes",
    ],
  },
  {
    label: { fr: "Mons & Borinage", en: "Mons & Borinage" },
    cities: [
      "Mons",
      "Jurbise",
      "Quaregnon",
      "Boussu",
      "Frameries",
      "Saint-Ghislain",
    ],
  },
  {
    label: { fr: "Brabant wallon", en: "Walloon Brabant" },
    cities: ["Nivelles", "Genappe", "Waterloo", "Ottignies", "Wavre", "Tubize"],
  },
  {
    label: { fr: "Sambre & Namurois", en: "Sambre & Namur area" },
    cities: [
      "Namur",
      "Fleurus",
      "Sambreville",
      "Châtelet",
      "Gembloux",
      "Thuin",
    ],
  },
];

/**
 * Section « Qui je suis ». `photo` vide masque le portrait sans casser la mise en page —
 * ne jamais y mettre une image d’illustration générique : un faux visage détruit la confiance
 * qu’un vrai visage installe. Le texte n’affirme que des faits vérifiables : toute ligne ajoutée
 * ici doit pouvoir être prouvée.
 */
/**
 * Le parcours en trois temps, chacun titré : un pavé de prose à côté d'un portrait ne se lit pas.
 * Chaque phrase doit tenir devant quelqu'un qui vérifie — pas de diplôme qui n'existe pas, pas
 * d'ancienneté arrondie, pas de compliment rapporté. `icon` est typé par le jeu de glyphes, donc
 * un nom inexistant casse la compilation au lieu de rendre une case vide.
 */
type StoryStep = { icon: IconName; title: Bilingual; body: Bilingual };

const STORY: StoryStep[] = [
    {
      icon: "wrench",
      title: {
        fr: "Un parcours orienté solutions",
        en: "A path aimed at solutions",
      },
      body: {
        fr: "J’ai commencé dans le support informatique avant de passer au développement full-stack. Ces deux métiers m’ont appris à partir d’un problème concret et de son usage, pas de la technologie à la mode.",
        en: "I started in IT support before moving into full-stack development. Both taught me to start with a real problem and how it is used, not with whatever technology is trendy.",
      },
    },
    {
      icon: "code",
      title: {
        fr: "De la pratique au produit",
        en: "From hands-on to product",
      },
      body: {
        fr: "En support, j’ai créé des outils pour supprimer des tâches répétées chaque jour. En agence, j’ai développé des sites et applications avec Django, React et Docker.",
        en: "In IT support, I built tools to eliminate tasks repeated every day. At an agency, I developed websites and applications with Django, React and Docker.",
      },
    },
    {
      icon: "spark",
      title: { fr: "Puis l’IA appliquée", en: "Then applied AI" },
      body: {
        fr: "Aujourd’hui, j’y ajoute l’IA quand elle sert : un assistant qui répond sur vos documents en citant ses sources, un outil métier qu’un assistant IA interroge directement. La règle ne change pas : comprendre d’abord, puis livrer un outil clair que vous restez libre de faire évoluer.",
        en: "Today I add AI where it helps: an assistant that answers from your documents and cites its sources, a business tool an AI assistant can query directly. The rule hasn’t changed: understand first, then deliver a clear tool you remain free to evolve.",
      },
    },
];

/** Les principes affichés : chacun est tenu par une pratique visible ailleurs sur le site. */
const PRINCIPLES: Bilingual[] = [
  { fr: "Comprendre avant de développer", en: "Understand before building" },
  {
    fr: "La bonne technologie, pas la plus à la mode",
    en: "The right technology, not the trendiest",
  },
  { fr: "Pas d’IA là où un script suffit", en: "No AI where a script will do" },
  {
    fr: "Des systèmes que d’autres peuvent maintenir",
    en: "Systems someone else can maintain",
  },
  { fr: "Vos données restent les vôtres", en: "Your data stays yours" },
];

type Proof = { id: SocialId; label: Bilingual; url: string };

const PROOFS: Proof[] = [
  {
    id: "github",
    label: { fr: "Mon code sur GitHub", en: "My code on GitHub" },
    url: URLS.githubPersonal,
  },
  {
    id: "linkedin",
    label: { fr: "Profil LinkedIn", en: "LinkedIn profile" },
    url: URLS.linkedinPersonal,
  },
];

export const ABOUT = {
  eyebrow: { fr: "Qui je suis", en: "Who I am" },
  title: {
    fr: "Une personne, pas un standard",
    en: "A person, not a switchboard",
  },
  lead: {
    fr: "Nicolas Wieckiewicz, développeur full-stack spécialisé en IA appliquée et en automatisation, à Chapelle-lez-Herlaimont. Je conçois des logiciels, des intégrations d’IA et des automatisations pour les PME, du premier échange au code livré.",
    en: "Nicolas Wieckiewicz, full-stack developer specialised in applied AI and automation, in Chapelle-lez-Herlaimont, Belgium. I design software, AI integrations and automation for small businesses, from the first conversation to the delivered code.",
  },
  story: STORY,
  principlesTitle: { fr: "Ma façon de travailler", en: "How I work" },
  principles: PRINCIPLES,
  /**
   * Profils publics où un inconnu vérifie le parcours sans avoir à me croire. Liste vide =
   * la rangée disparaît. Ne jamais y mettre une promesse maison : seul compte ce qui se
   * contrôle chez un tiers.
   */
  proofs: PROOFS,
  photo: "/nicolas.webp",
  photoWidth: 860,
  photoHeight: 894,
  photoAlt: {
    fr: "Portrait de Nicolas Wieckiewicz, fondateur de Silexio",
    en: "Portrait of Nicolas Wieckiewicz, founder of Silexio",
  },
} satisfies Record<string, unknown>;

type Review = {
  id: string;
  platform: string;
  url: string;
  rating: number;
  count: number;
  /** Date du relevé manuel (ISO). Affichée telle quelle : une note non datée finit par mentir. */
  checkedOn: string;
};

/**
 * Avis publics agrégés. Une URL vide ou un compteur à zéro masque la carte : ne jamais inventer
 * une note ni un nombre d’avis. Ces valeurs restent hors du JSON-LD — Google refuse le markup
 * aggregateRating construit sur des avis collectés ailleurs, et un rich snippet refusé coûte
 * plus qu’il ne rapporte.
 *
 * Les chiffres de Google vivent dans `lib/reviews.json`, écrit par `scripts/refresh-reviews.mjs`
 * et jamais à la main : un relevé est une mesure, pas du contenu. Trustpilot reste manuel, la
 * plateforme répondant 403 à tout script.
 */
export const REVIEWS: Review[] = [
  {
    id: "google",
    platform: "Google",
    url: "https://g.page/r/CQS4cLlmMzj6ECE",
    ...MEASURED.google,
  },
  {
    id: "trustpilot",
    platform: "Trustpilot",
    url: "https://fr-be.trustpilot.com/review/silexio.be",
    rating: 0,
    count: 0,
    checkedOn: "2026-08-24",
  },
];

/** En dessous de ce nombre d’avis, la plateforme reste masquée : « 1 avis » dessert plus qu’il ne prouve. */
export const MIN_REVIEWS = 3;

type ProjectStatus = "production" | "alpha" | "ready" | "shipped" | "wip";

type ProjectShot = {
  src: string;
  alt: Bilingual;
  width: number;
  height: number;
};

type ProjectKind = "client" | "product" | "personal";

/**
 * Fiche détaillée d'un projet, affichée sur /portfolio. Chaque ligne doit se vérifier dans le code,
 * en ligne ou dans un dépôt : pas de nombre d'utilisateurs, pas de gain chiffré non mesuré, aucune
 * donnée tirée d'un client. `problem` manque quand le projet est né d'un besoin personnel.
 */
type ProjectCase = {
  context: Bilingual;
  problem?: Bilingual;
  solution: Bilingual;
  architecture: Bilingual[];
  results: Bilingual[];
};

type Project = {
  id: string;
  name: string;
  status: ProjectStatus;
  kind: ProjectKind;
  site: string;
  repo: string;
  /** Lien de téléchargement ou d’installation. Vide = bouton masqué. */
  install: string;
  stack: string[];
  summary: Bilingual;
  /** Capture de la diapositive. Absente = couverture typographique au nom du projet. */
  shot?: ProjectShot;
  /** Temps rendu au client, affiché seulement une fois ses trois chiffres fournis (cf. lib/roi.ts). */
  roi?: Roi;
  /** Absente = le projet n'a qu'une carte résumée sur /portfolio. */
  case?: ProjectCase;
};

/**
 * Projets, dans l’ordre du diaporama : client, produits, personnels. `site` ou `repo` vide masque
 * le lien correspondant — ne jamais publier l’URL d’un outil livré chez un client sans son accord.
 * Statuts et faits relevés dans les dépôts et en ligne le 2026-12-04.
 */
export const PROJECTS: Project[] = [
  {
    id: "scaleneo",
    name: "SCALENEO",
    status: "production",
    kind: "client",
    site: "https://scaleneo.silexio.be",
    repo: "https://github.com/Silexio/SCALENEO",
    install: "",
    stack: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    summary: {
      fr: "Un bilan de lombalgie déposé, les scores et l’hypothèse clinique en sortent calculés — la lecture et les calculs se font dans le navigateur.",
      en: "Drop in a low-back-pain assessment, get the scores and the clinical hypothesis back — reading and computing happen in the browser.",
    },
    shot: {
      src: "/work/scaleneo.webp",
      width: 1440,
      height: 810,
      alt: {
        fr: "Écran de résultats de SCALENEO : bandeau « pas de drapeau rouge », cartes de scores cliniques, puis hypothèse clinique synthétisée.",
        en: "SCALENEO results screen: a « no red flag » banner, clinical score cards, then a synthesised clinical hypothesis.",
      },
    },
    roi: { minutesBefore: null, minutesAfter: null, reportsPerWeek: null },
    case: {
      context: {
        fr: "Un cabinet de kinésithérapie remplit ses bilans de lombalgie dans un logiciel qui les exporte en fichier texte.",
        en: "A physiotherapy practice fills in its low-back-pain assessments in software that exports them as a text file.",
      },
      problem: {
        fr: "Il fallait en tirer des scores, des drapeaux rouges et un suivi d’un bilan à l’autre, sans envoyer de données de patients sur un serveur pour les calculer.",
        en: "Scores, red flags and follow-up from one assessment to the next had to come out of it, without sending patient data to a server to compute them.",
      },
      solution: {
        fr: "Une application web qui lit la fiche dans le navigateur, calcule les scores et les seuils de changement cliniquement significatif, et propose une hypothèse clinique par des règles explicites et testées — pas par une IA.",
        en: "A web application that reads the file in the browser, computes the scores and the clinically meaningful change thresholds, and suggests a clinical hypothesis through explicit, tested rules — not through AI.",
      },
      architecture: [
        {
          fr: "Next.js et TypeScript, déployé sur Cloudflare",
          en: "Next.js and TypeScript, deployed on Cloudflare",
        },
        {
          fr: "Lecture et calculs dans le navigateur, bilans gardés sur l’ordinateur du praticien",
          en: "Reading and computing in the browser, assessments kept on the practitioner’s computer",
        },
        {
          fr: "Export CSV, Excel ou JSON fabriqué par le serveur en mémoire, sans rien enregistrer",
          en: "CSV, Excel or JSON export built by the server in memory, with nothing stored",
        },
        {
          fr: "Serveur MCP en bêta : un assistant IA appelle les mêmes calculs que l’application",
          en: "MCP server in beta: an AI assistant calls the same calculations as the app",
        },
      ],
      results: [
        {
          fr: "En production sur scaleneo.silexio.be",
          en: "In production at scaleneo.silexio.be",
        },
        {
          fr: "Calculs et hypothèse couverts par des tests automatisés",
          en: "Calculations and hypothesis covered by automated tests",
        },
      ],
    },
  },
  {
    id: "acquito",
    name: "Acquito",
    status: "alpha",
    kind: "product",
    site: "https://acquito.be",
    repo: "",
    install: "",
    stack: ["Django", "Next.js", "PostgreSQL", "Docker"],
    summary: {
      fr: "Rapprocher les prestations facturées, les virements reçus et les refus des mutualités, pour qu’un cabinet de kinés sache ce qui a vraiment été payé.",
      en: "Match billed treatments, incoming transfers and insurer rejections, so a physiotherapy practice knows what has actually been paid.",
    },
    case: {
      context: {
        fr: "Dans un cabinet de kinésithérapie, savoir quelles prestations les mutualités ont réellement payées oblige à croiser à la main le logiciel de facturation, les extraits bancaires et les refus.",
        en: "In a physiotherapy practice, knowing which treatments the insurers have actually paid means cross-checking the billing software, bank statements and rejections by hand.",
      },
      problem: {
        fr: "Un premier outil existait, sans tests, et ne lisait qu’un seul format bancaire.",
        en: "A first tool existed, without tests, and it read a single bank format.",
      },
      solution: {
        fr: "Un logiciel en ligne qui importe l’export de facturation et les extraits bancaires, puis rapproche chaque paiement selon des niveaux de preuve. Les cas ambigus partent en vérification humaine, motivée et annulable ; les relances aux mutualités sont préparées, jamais envoyées seules.",
        en: "Online software that imports the billing export and bank statements, then matches each payment by levels of evidence. Ambiguous cases go to human review, with a reason and a way to undo; reminders to insurers are prepared, never sent on their own.",
      },
      architecture: [
        {
          fr: "Django et Django REST Framework pour le métier, Next.js pour l’interface",
          en: "Django and Django REST Framework for the business logic, Next.js for the interface",
        },
        {
          fr: "PostgreSQL, Docker Compose et Caddy, hébergés chez Infomaniak",
          en: "PostgreSQL, Docker Compose and Caddy, hosted at Infomaniak",
        },
        {
          fr: "Double authentification et rôles distincts, dont un accès comptable sans noms de patients",
          en: "Two-factor authentication and separate roles, including an accountant view without patient names",
        },
        {
          fr: "Données réduites au nécessaire, sauvegardes chiffrées et restauration testée",
          en: "Data kept to the minimum, encrypted backups and tested restores",
        },
      ],
      results: [
        {
          fr: "En alpha chez un cabinet pilote",
          en: "In alpha at a pilot practice",
        },
        {
          fr: "Plus de 1 100 tests automatisés côté serveur",
          en: "Over 1,100 automated server-side tests",
        },
        {
          fr: "Recette sur des cas réels : aucun faux rattachement constaté face à l’outil précédent",
          en: "Acceptance on real cases: no false match found against the previous tool",
        },
      ],
    },
  },
  {
    id: "rag",
    name: "Assistant RAG",
    status: "ready",
    kind: "product",
    site: "",
    repo: "",
    install: "",
    stack: ["Python", "PostgreSQL", "pgvector", "Ollama"],
    summary: {
      fr: "Un assistant qui répond à partir des documents d’une entreprise, cite le fichier et la page, et refuse quand la réponse n’y est pas.",
      en: "An assistant that answers from a company’s own documents, cites the file and page, and declines when the answer isn’t there.",
    },
    case: {
      context: {
        fr: "Une PME accumule contrats, procédures et dossiers. Retrouver une réponse précise prend du temps, et un assistant généraliste invente quand il ne sait pas.",
        en: "A small business piles up contracts, procedures and files. Finding a precise answer takes time, and a general-purpose assistant makes things up when it doesn’t know.",
      },
      problem: {
        fr: "Il fallait une IA qui reste dans les documents de l’entreprise, qui montre sa source et qui ne fasse sortir aucune donnée.",
        en: "The AI had to stay within the company’s documents, show its source and let no data out.",
      },
      solution: {
        fr: "Un socle installé sur une machine du client : les documents sont découpés et indexés, chaque question retrouve les passages utiles, et le modèle ne répond qu’à partir d’eux, citation contrôlée à l’appui. Sous un seuil de confiance, il refuse.",
        en: "A foundation installed on the client’s own machine: documents are split and indexed, each question retrieves the relevant passages, and the model answers only from them, with a checked citation. Below a confidence threshold, it declines.",
      },
      architecture: [
        {
          fr: "Extraction des documents avec docling",
          en: "Document extraction with docling",
        },
        {
          fr: "Modèles open source servis par Ollama, sur la machine du client",
          en: "Open-source models served by Ollama, on the client’s machine",
        },
        {
          fr: "PostgreSQL avec pgvector et recherche plein texte en français",
          en: "PostgreSQL with pgvector and French full-text search",
        },
        {
          fr: "Citations fichier et page vérifiées avant affichage, chiffres contrôlés contre la source",
          en: "File-and-page citations checked before display, figures verified against the source",
        },
      ],
      results: [
        {
          fr: "Qualité mesurée avant chaque version sur un jeu de questions : refus justes, aucune réponse sans citation",
          en: "Quality measured before each release on a question set: correct refusals, no answer without a citation",
        },
        {
          fr: "Près de 280 tests automatisés",
          en: "Nearly 280 automated tests",
        },
        {
          fr: "Code propriétaire, pas encore installé chez un client",
          en: "Proprietary code, not yet installed at a client’s",
        },
      ],
    },
  },
  {
    id: "reelmark",
    name: "Reelmark",
    status: "production",
    kind: "personal",
    site: "https://reelmark.silexio.be",
    repo: "https://github.com/TheSawkit/reelmark",
    install: "",
    stack: ["Next.js", "TypeScript", "Supabase", "TMDB"],
    summary: {
      fr: "Suivre et organiser tous les films et séries que vous avez vus.",
      en: "Track and organise every film and show you have watched.",
    },
    shot: {
      src: "/work/reelmark-dark.webp",
      width: 1440,
      height: 810,
      alt: {
        fr: "Tableau de bord de Reelmark : une série mise en avant, puis la rangée des épisodes à reprendre.",
        en: "Reelmark dashboard: a featured show, then the row of episodes left to finish.",
      },
    },
    case: {
      context: {
        fr: "Un projet personnel mené comme un produit : suivre ce qu’on regarde, être prévenu des nouveaux épisodes, retrouver ses envies.",
        en: "A personal project run like a product: keep track of what you watch, hear about new episodes, find your watchlist again.",
      },
      solution: {
        fr: "Une application web installable, avec comptes, bibliothèque, notifications des nouveaux épisodes et suggestions calculées à partir de vos propres choix. Un serveur MCP, par lien privé, permet à un assistant IA de lire et de mettre à jour votre bibliothèque.",
        en: "An installable web app with accounts, a library, new-episode notifications and suggestions computed from your own choices. An MCP server, behind a private link, lets an AI assistant read and update your library.",
      },
      architecture: [
        {
          fr: "Next.js et TypeScript, application installable (PWA)",
          en: "Next.js and TypeScript, installable app (PWA)",
        },
        {
          fr: "Supabase pour l’authentification et la base PostgreSQL",
          en: "Supabase for authentication and the PostgreSQL database",
        },
        {
          fr: "Films et séries via l’API de TMDB",
          en: "Films and shows through the TMDB API",
        },
        {
          fr: "Serveur MCP à six outils, accessible par une clé privée",
          en: "Six-tool MCP server, reached through a private key",
        },
      ],
      results: [
        {
          fr: "En ligne sur reelmark.silexio.be",
          en: "Live at reelmark.silexio.be",
        },
        {
          fr: "Plus d’une centaine de fichiers de tests, unitaires et de bout en bout",
          en: "Over a hundred test files, unit and end-to-end",
        },
      ],
    },
  },
  {
    id: "bridgemark",
    name: "BridgeMark",
    status: "shipped",
    kind: "personal",
    site: "",
    repo: "https://github.com/TheSawkit/BridgeMark",
    install: "https://github.com/TheSawkit/BridgeMark/releases/latest",
    stack: ["Swift", "SwiftUI", "macOS 14+"],
    summary: {
      fr: "Transférer ses favoris Safari vers Chrome, Brave ou Edge en un clic.",
      en: "Move your Safari bookmarks to Chrome, Brave or Edge in one click.",
    },
    case: {
      context: {
        fr: "Un utilitaire macOS né d’un besoin personnel : garder sa barre de favoris Safari en changeant de navigateur.",
        en: "A macOS utility born from a personal need: keeping your Safari bookmarks bar when switching browsers.",
      },
      solution: {
        fr: "Une application native qui exporte la barre de favoris de Safari vers Brave, Chrome, Edge, Opera, Vivaldi ou Arc, en fusion ou en remplacement, avec une sauvegarde avant toute écriture et un refus d’écrire si le navigateur est ouvert.",
        en: "A native app that exports the Safari bookmarks bar to Brave, Chrome, Edge, Opera, Vivaldi or Arc, merging or replacing, with a backup before any write and a refusal to write while the browser is open.",
      },
      architecture: [
        {
          fr: "Swift 6 et SwiftUI, application native",
          en: "Swift 6 and SwiftUI, native app",
        },
        {
          fr: "Tout reste sur le Mac : aucune donnée envoyée",
          en: "Everything stays on the Mac: no data sent anywhere",
        },
        {
          fr: "Image disque signée et notarisée par Apple",
          en: "Disk image signed and notarised by Apple",
        },
      ],
      results: [
        {
          fr: "Version 1.0 publiée sur GitHub, sous licence MIT",
          en: "Version 1.0 released on GitHub, under the MIT licence",
        },
      ],
    },
  },
  {
    id: "multiboot",
    name: "macOS Multiboot Creator",
    status: "shipped",
    kind: "personal",
    site: "",
    repo: "https://github.com/TheSawkit/macos_multiboot_creator",
    install: "https://github.com/TheSawkit/macos_multiboot_creator/releases",
    stack: ["Python", "macOS", "CLI"],
    summary: {
      fr: "Une clé USB capable d’installer plusieurs versions de macOS.",
      en: "A USB drive that can install several versions of macOS.",
    },
  },
];

/** Libellés de la page /portfolio. */
export const PORTFOLIO = {
  meta: {
    title: {
      fr: "Réalisations : logiciels, IA et projets | Silexio",
      en: "Work: software, AI and projects | Silexio",
    },
    description: {
      fr: "SCALENEO, Acquito, un assistant RAG, Reelmark, BridgeMark : contexte, architecture, stack et statut réel de chaque projet développé par Silexio.",
      en: "SCALENEO, Acquito, a RAG assistant, Reelmark, BridgeMark: context, architecture, stack and actual status of every project built by Silexio.",
    },
  },
  title: { fr: "Réalisations", en: "Work" },
  lead: {
    fr: "Ce qui est livré, ce qui est en alpha, ce qui attend son premier client : chaque fiche dit où en est le projet, comment il est construit, et ce qui se vérifie.",
    en: "What is shipped, what is in alpha, what is waiting for its first client: each case says where the project stands, how it is built, and what can be checked.",
  },
  groups: {
    client: { fr: "Projets clients", en: "Client projects" },
    product: { fr: "Produits Silexio", en: "Silexio products" },
    personal: { fr: "Projets personnels", en: "Personal projects" },
  },
  context: { fr: "Contexte", en: "Context" },
  problem: { fr: "Le problème", en: "The problem" },
  solution: { fr: "La solution", en: "The solution" },
  architecture: { fr: "Architecture", en: "Architecture" },
  results: { fr: "Ce qui se vérifie", en: "What can be checked" },
  stack: { fr: "Stack", en: "Stack" },
} as const;
