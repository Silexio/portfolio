import { CARE_FAQ, PEPPOL_FAQ } from "@/lib/data";
import type { ArtId, FaqEntry, OfferId, ServicePageId } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import { t, type Bilingual } from "@/lib/i18n/utils";

type Step = {
  title: Bilingual;
  body: Bilingual;
};

export type ServiceContact = {
  title: Bilingual;
  sub: Bilingual;
  task: Bilingual;
  taskPlaceholder: Bilingual;
};

/**
 * Une brique que Silexio a déjà construite et qu'un client n'a donc pas à payer de zéro.
 * Affichée après la démarche : c'est une preuve, pas une offre — elle ne porte aucun prix.
 */
export type ServiceAsset = {
  eyebrow: Bilingual;
  title: Bilingual;
  body: Bilingual;
  points: Bilingual[];
  note: Bilingual;
};

export type ServicePage = {
  id: ServicePageId;
  slug: Bilingual;
  name: Bilingual;
  meta: { title: Bilingual; description: Bilingual };
  title: Bilingual;
  lead: Bilingual;
  cta: Bilingual;
  /** Illustration du hero, partagée avec le panneau de l’accueil. Absente = hero sur une colonne. */
  art?: ArtId;
  situationsTitle: Bilingual;
  situations: Bilingual[];
  /** La réponse : ce qui est mis en place. Absente = la démarche suffit à la dire. */
  solution?: Bilingual[];
  /** Ce que le client y gagne, sans aucun chiffre qui n'ait été mesuré chez lui. */
  benefits?: Bilingual[];
  /** Un cas d'usage réaliste, toujours affiché sous l'étiquette « Exemple » — jamais comme une référence client. */
  example?: Bilingual;
  /** Pages voisines, liées par leur nom : une ancre qui dit où elle mène, pas « en savoir plus ». */
  related?: ServicePageId[];
  stepsTitle: Bilingual;
  steps: Step[];
  /** Brique déjà construite, montrée après la démarche. Absente = rien n’est affiché. */
  asset?: ServiceAsset;
  /** Offres affichées sur la page. Vide = la zone d’intervention prend leur place. */
  offers: OfferId[];
  faq: FaqEntry[];
  /** Surcharge du bloc de contact. Absente = celui de l’accueil. */
  contact?: ServiceContact;
  /** Faux sur le dépannage : une panne n'a pas de type de demande à choisir. */
  askTopic: boolean;
};

const SITUATIONS_TITLE: Bilingual = {
  fr: "Vous vous reconnaissez ?",
  en: "Sound familiar?",
};

/**
 * Contenu des pages dédiées. Vit hors de lib/data.ts pour la même raison que lib/legal.ts : ne
 * pas noyer la landing sous trois pages de texte. Chaque page porte sa propre FAQ, émise en
 * JSON-LD par cette page seulement — jamais par une autre.
 */
export const SERVICE_PAGES: ServicePage[] = [
  {
    id: "software",
    slug: { fr: "logiciel-metier", en: "custom-software" },
    name: {
      fr: "Développement logiciel sur mesure",
      en: "Custom software development",
    },
    meta: {
      title: {
        fr: "Développement logiciel sur mesure en Belgique | Silexio",
        en: "Custom software development in Belgium | Silexio",
      },
      description: {
        fr: "Application web, logiciel métier, API, reprise d’un outil existant : quand rien du commerce ne colle à votre métier, je construis ce qui manque.",
        en: "Web apps, business software, APIs, taking over existing tools: when nothing off the shelf fits your trade, I build what’s missing. Based in Belgium.",
      },
    },
    title: {
      fr: "Un logiciel sur mesure, construit pour votre métier",
      en: "Custom software built around your business",
    },
    lead: {
      fr: "Quand aucun logiciel du commerce ne correspond à votre façon de travailler, tout finit dans un Excel partagé que personne n’ose toucher. Je construis l’outil qui manque — application web, logiciel métier, API — ou je reprends celui qui existe : utilisable depuis un ordinateur ou un téléphone, et qui vous appartient.",
      en: "When no off-the-shelf software fits the way you work, everything ends up in a shared spreadsheet nobody dares touch. I build the missing tool — web application, business software, API — or take over the one you have: usable from a computer or a phone, and yours to keep.",
    },
    cta: { fr: "Décrire mon besoin", en: "Describe what I need" },
    art: "build",
    situationsTitle: SITUATIONS_TITLE,
    situations: [
      {
        fr: "Un planning d’équipe coincé dans un tableur partagé",
        en: "A team schedule stuck in a shared spreadsheet",
      },
      {
        fr: "Des devis préparés à la main, en partant d’anciens devis",
        en: "Quotes put together by hand, starting from old ones",
      },
      {
        fr: "Des stocks suivis sur papier ou dans trois fichiers différents",
        en: "Stock tracked on paper or across three different files",
      },
      {
        fr: "Des fiches clients dispersées entre boîtes mail et classeurs",
        en: "Client records scattered across mailboxes and binders",
      },
      {
        fr: "Aucune vue d’ensemble sur l’activité sans une demi-journée de calculs",
        en: "No overview of the business without half a day of sums",
      },
      {
        fr: "Un logiciel du commerce qui oblige à contourner la moitié de ses écrans",
        en: "Off-the-shelf software that forces you to work around half its screens",
      },
      {
        fr: "Un logiciel existant que plus personne n’ose faire évoluer",
        en: "Existing software nobody dares to change any more",
      },
      {
        fr: "Une idée de service en ligne à transformer en produit qui tourne",
        en: "An online service idea to turn into a product that runs",
      },
    ],
    solution: [
      {
        fr: "Une application web sur mesure, utilisable sur ordinateur et sur téléphone, sans rien installer",
        en: "A custom web application, usable on a computer or a phone, nothing to install",
      },
      {
        fr: "Une API pour que vos outils, vos clients ou vos partenaires échangent leurs données proprement",
        en: "An API so your tools, customers or partners exchange data cleanly",
      },
      {
        fr: "La reprise et la modernisation d’un logiciel existant, étape par étape, sans tout jeter",
        en: "Taking over and modernising existing software, step by step, without throwing it all away",
      },
      {
        fr: "Des tests automatisés, une documentation, et le code source qui vous est livré",
        en: "Automated tests, documentation, and the source code delivered to you",
      },
    ],
    benefits: [
      {
        fr: "Un outil qui suit votre façon de travailler, pas l’inverse",
        en: "A tool that follows the way you work, not the other way round",
      },
      {
        fr: "Une seule source de vérité au lieu de trois fichiers",
        en: "One source of truth instead of three files",
      },
      {
        fr: "Aucune captivité : un autre développeur peut reprendre le code",
        en: "No lock-in: another developer can take the code over",
      },
    ],
    example: {
      fr: "Une entreprise de rénovation remplace son planning Excel par une application. Chaque équipe voit ses chantiers de la semaine sur son téléphone et coche ce qui est fait ; le bureau voit tout, au moment où ça se passe.",
      en: "A renovation company replaces its spreadsheet schedule with an app. Each crew sees its week’s sites on a phone and ticks off what’s done; the office sees everything as it happens.",
    },
    related: ["ai", "infra"],
    stepsTitle: { fr: "Comment ça se construit", en: "How it gets built" },
    steps: [
      {
        title: {
          fr: "On part de votre métier",
          en: "We start from your trade",
        },
        body: {
          fr: "Vous m’expliquez comment vous travaillez, avec vos mots. Je reformule jusqu’à ce qu’on parle de la même chose.",
          en: "You explain how you work, in your own words. I rephrase until we’re talking about the same thing.",
        },
      },
      {
        title: {
          fr: "Vous voyez du concret, vite",
          en: "You see something real, fast",
        },
        body: {
          fr: "Avant de s’engager sur l’outil complet, une première version tourne sur vos vrais cas. On valide sur du réel, pas sur des maquettes.",
          en: "Before committing to the full tool, a first version runs on your real cases. We validate on something real, not on mock-ups.",
        },
      },
      {
        title: { fr: "On construit par étapes", en: "We build in steps" },
        body: {
          fr: "Je développe, vous testez, on ajuste. La même personne du premier appel à la mise en ligne.",
          en: "I build, you test, we adjust. The same person from the first call to going live.",
        },
      },
      {
        title: { fr: "L’outil est à vous", en: "The tool is yours" },
        body: {
          fr: "Code source livré, documentation comprise, données chez vous quand c’est possible. Vous n’êtes captif de personne, moi compris.",
          en: "Source code delivered, documentation included, data kept on your side when possible. You’re locked into no one — including me.",
        },
      },
    ],
    offers: ["intro", "diagnostic", "software", "care"],
    faq: [
      {
        q: {
          fr: "Combien coûte un logiciel sur mesure ?",
          en: "How much does custom software cost?",
        },
        a: {
          fr: "Ça dépend de ce qu’il doit faire. Le prix de départ est affiché plus haut ; le montant exact est fixé par écrit après le diagnostic, avant la moindre ligne de code.",
          en: "It depends on what it has to do. The starting price is shown above; the exact amount is set in writing after the diagnostic, before a single line of code.",
        },
      },
      {
        q: { fr: "Combien de temps faut-il ?", en: "How long does it take?" },
        a: {
          fr: "Comptez de un à trois mois selon l’ampleur, avec une première version utilisable bien avant la fin.",
          en: "Count one to three months depending on scope, with a usable first version well before the end.",
        },
      },
      {
        q: {
          fr: "Est-ce que je suis propriétaire du code ?",
          en: "Do I own the code?",
        },
        a: {
          fr: "Oui. Le code source et la documentation vous sont livrés : un autre développeur peut reprendre l’outil sans repartir de zéro.",
          en: "Yes. The source code and documentation are delivered to you: another developer can take the tool over without starting from scratch.",
        },
      },
      {
        q: {
          fr: "Mes données sont-elles en sécurité ?",
          en: "Is my data safe?",
        },
        a: {
          fr: "Elles restent chez vous chaque fois que c’est possible. Dans l’outil livré à un cabinet de kinésithérapie, le bilan est lu et calculé dans le navigateur du praticien ; seul l’export en tableur passe par le serveur, le temps de fabriquer le fichier, sans que rien n’y soit enregistré. Quand un hébergement est nécessaire, les données sont sauvegardées, surveillées, et vous savez toujours où elles se trouvent.",
          en: "It stays on your side whenever possible. In the tool delivered to a physiotherapy practice, the assessment is read and computed in the practitioner’s browser; only the spreadsheet export goes through the server, just long enough to build the file, and nothing is stored there. When hosting is needed, the data is backed up, monitored, and you always know where it lives.",
        },
      },
    ],
    askTopic: true,
  },
  {
    id: "ai",
    slug: { fr: "ia-appliquee", en: "applied-ai" },
    name: { fr: "IA appliquée", en: "Applied AI" },
    meta: {
      title: {
        fr: "Intégration IA en entreprise : RAG, agents | Silexio",
        en: "Applied AI: LLM integration, RAG & agents | Silexio",
      },
      description: {
        fr: "Assistants sur vos documents, agents reliés à vos outils, modèles de langage branchés à vos logiciels : une IA appliquée et vérifiable, pour PME.",
        en: "Assistants over your documents, agents wired to your tools, language models plugged into your software: applied AI for SMEs, with answers you can check.",
      },
    },
    title: {
      fr: "Intégrer l’IA à votre entreprise, sans tout réinventer",
      en: "Applied AI that works inside your business",
    },
    lead: {
      fr: "Un assistant qui répond à partir de vos documents, un agent qui prépare le travail dans vos outils, un modèle de langage branché à votre logiciel : l’IA sert quand elle lit, trie et résume à votre place. Je l’intègre là où elle fait gagner du temps, avec des réponses qu’on peut vérifier.",
      en: "An assistant that answers from your documents, an agent that prepares work inside your tools, a language model wired into your software: AI earns its place when it reads, sorts and summarises for you. I integrate it where it saves time, with answers you can check.",
    },
    cta: { fr: "Parler de mon projet IA", en: "Discuss my AI project" },
    art: "ai",
    situationsTitle: SITUATIONS_TITLE,
    situations: [
      {
        fr: "Des réponses cherchées dans des dizaines de contrats, de procédures ou de dossiers",
        en: "Answers hunted down across dozens of contracts, procedures or files",
      },
      {
        fr: "Les mêmes questions posées chaque semaine aux mêmes collègues",
        en: "The same questions asked of the same colleagues every week",
      },
      {
        fr: "Des e-mails entrants à lire, à trier et à transférer un par un",
        en: "Incoming emails read, sorted and forwarded one by one",
      },
      {
        fr: "Un logiciel métier qu’on aimerait interroger en langage courant",
        en: "Business software you’d like to query in plain language",
      },
      {
        fr: "L’envie d’utiliser ChatGPT, mais pas avec les données de vos clients",
        en: "Wanting to use ChatGPT, but not with your clients’ data",
      },
      {
        fr: "Un premier essai d’IA qui invente des réponses, et auquel plus personne ne se fie",
        en: "A first AI attempt that makes answers up, which nobody trusts any more",
      },
    ],
    solution: [
      {
        fr: "Un assistant qui répond à partir de vos documents, en citant le fichier et la page (RAG)",
        en: "An assistant that answers from your documents, citing the file and page (RAG)",
      },
      {
        fr: "Un modèle de langage branché à votre logiciel, par son API ou par le protocole MCP",
        en: "A language model wired into your software, through its API or the MCP protocol",
      },
      {
        fr: "Des agents qui lisent, cherchent et préparent dans vos outils — une personne valide avant toute action qui engage",
        en: "Agents that read, search and prepare inside your tools — a person approves before anything that commits you",
      },
      {
        fr: "Des modèles open source installés chez vous quand vos données ne doivent pas sortir",
        en: "Open-source models installed at your office when your data must not leave",
      },
    ],
    benefits: [
      {
        fr: "Le temps passé à chercher revient à votre équipe",
        en: "Time spent searching goes back to your team",
      },
      {
        fr: "Chaque réponse se vérifie en un clic",
        en: "Every answer can be checked in one click",
      },
      {
        fr: "Vos données restent sous votre contrôle",
        en: "Your data stays under your control",
      },
    ],
    example: {
      fr: "Dans une PME de services, quelqu’un demande « quel préavis prévoit le contrat de ce client ? ». L’assistant répond à partir des contrats, cite la page, et dit qu’il ne sait pas quand la réponse n’y figure pas.",
      en: "In a service business, someone asks “what notice period does this client’s contract set?”. The assistant answers from the contracts, cites the page, and says it doesn’t know when the answer isn’t there.",
    },
    related: ["automation", "software"],
    stepsTitle: { fr: "Comment je m’y prends", en: "How I go about it" },
    steps: [
      {
        title: { fr: "On choisit un usage précis", en: "We pick one precise use" },
        body: {
          fr: "Pas « de l’IA partout » : une tâche, un public, une question à laquelle répondre. Si un simple script suffit, je vous le dis.",
          en: "Not “AI everywhere”: one task, one audience, one question to answer. If a plain script will do, I tell you.",
        },
      },
      {
        title: {
          fr: "Je teste sur vos vrais documents",
          en: "I test on your real documents",
        },
        body: {
          fr: "Avec des questions dont on connaît la réponse : on mesure ce que l’outil trouve, cite et refuse avant de l’ouvrir à votre équipe.",
          en: "With questions whose answers we know: we measure what the tool finds, cites and declines before opening it to your team.",
        },
      },
      {
        title: {
          fr: "Je l’installe là où vos données doivent rester",
          en: "I install it where your data must stay",
        },
        body: {
          fr: "Sur une machine chez vous avec des modèles open source, ou chez un fournisseur que vous validez. Vous savez toujours où passent vos données.",
          en: "On a machine at your office with open-source models, or with a provider you approve. You always know where your data goes.",
        },
      },
      {
        title: { fr: "Je mesure et j’ajuste", en: "I measure and adjust" },
        body: {
          fr: "Les questions restées sans bonne réponse servent à améliorer l’outil. Avec le suivi, je vérifie qu’il reste fiable.",
          en: "Questions left without a good answer are used to improve the tool. With a care plan, I check that it stays reliable.",
        },
      },
    ],
    asset: {
      eyebrow: { fr: "Ce qui existe déjà", en: "What already exists" },
      title: {
        fr: "Un assistant sur vos propres documents",
        en: "An assistant over your own documents",
      },
      body: {
        fr: "Vos équipes posent une question en français et reçoivent une réponse tirée de vos contrats, procédures et dossiers. Le socle est écrit et testé : chez vous, il est branché sur vos sources au lieu d’être reconstruit.",
        en: "Your team asks a question in plain language and gets an answer drawn from your own contracts, procedures and files. The foundation is written and tested: at your place it is plugged into your sources rather than rebuilt.",
      },
      points: [
        {
          fr: "Tout tourne sur une machine installée chez vous — aucun de vos documents ne part sur internet",
          en: "Everything runs on a machine installed at your office — none of your documents leave it",
        },
        {
          fr: "Chaque réponse cite le fichier et la page dont elle vient, que vous ouvrez d’un clic pour vérifier",
          en: "Every answer cites the file and page it came from, which you open in one click to check",
        },
        {
          fr: "Quand vos documents ne permettent pas de répondre, l’outil le dit au lieu d’inventer",
          en: "When your documents don’t support an answer, the tool says so instead of making one up",
        },
        {
          fr: "Sa qualité se mesure avant chaque version, sur un jeu de questions : ce qu’il trouve, ce qu’il cite, ce qu’il refuse",
          en: "Its quality is measured before each release on a set of questions: what it finds, what it cites, what it declines",
        },
      ],
      note: {
        fr: "Conçu et développé par Silexio. Code propriétaire, non publié, et pas encore installé chez un client.",
        en: "Designed and built by Silexio. Proprietary code, not published, and not yet installed at a client’s.",
      },
    },
    offers: ["intro", "diagnostic", "care"],
    faq: [
      {
        q: { fr: "L’IA peut-elle se tromper ?", en: "Can the AI get it wrong?" },
        a: {
          fr: "Oui, et c’est pour ça que l’outil est construit autour de la vérification : chaque réponse cite sa source, l’outil refuse quand vos documents ne contiennent pas la réponse, et une personne valide toute action qui engage — un envoi, un paiement, une suppression.",
          en: "Yes, which is why the tool is built around checking: every answer cites its source, the tool declines when your documents don’t hold the answer, and a person approves any action that commits you — sending, paying, deleting.",
        },
      },
      {
        q: {
          fr: "Mes données partent-elles chez OpenAI ou ailleurs ?",
          en: "Does my data go to OpenAI or elsewhere?",
        },
        a: {
          fr: "Seulement si vous le décidez. Quand vos documents sont sensibles, les modèles tournent sur une machine installée chez vous et rien ne sort. Quand un service en ligne convient, on le choisit ensemble, en sachant où les données sont traitées et sous quel contrat.",
          en: "Only if you decide so. When your documents are sensitive, the models run on a machine installed at your office and nothing leaves. When an online service is a fit, we choose it together, knowing where the data is processed and under which contract.",
        },
      },
      {
        q: {
          fr: "Et si un simple script suffit ?",
          en: "What if a plain script would do?",
        },
        a: {
          fr: "Alors c’est ce que je vous propose. Un script est moins cher, plus rapide et plus prévisible ; l’IA ne se justifie que lorsqu’il faut comprendre du texte libre.",
          en: "Then that’s what I propose. A script is cheaper, faster and more predictable; AI is only worth it when free text has to be understood.",
        },
      },
      {
        q: {
          fr: "Combien coûte un projet d’IA ?",
          en: "How much does an AI project cost?",
        },
        a: {
          fr: "Ça dépend de l’usage et de vos données. Le premier échange est gratuit, et le diagnostic fixe le périmètre et le prix par écrit avant de commencer.",
          en: "It depends on the use and on your data. The first conversation is free, and the diagnostic sets the scope and price in writing before we start.",
        },
      },
    ],
    contact: {
      title: {
        fr: "Parlez-moi\nde votre projet IA.",
        en: "Tell me about\nyour AI project.",
      },
      sub: {
        fr: "Quelques lignes suffisent : ce que l’IA devrait faire, sur quels documents ou dans quels outils. Je vous réponds sous 24 h, y compris quand la réponse est « pas besoin d’IA ».",
        en: "A few lines are enough: what the AI should do, on which documents or in which tools. I reply within 24 hours, including when the answer is “no AI needed”.",
      },
      task: { fr: "Votre projet", en: "Your project" },
      taskPlaceholder: {
        fr: "Ex. : l’équipe passe des heures à chercher dans nos procédures internes et nos anciens dossiers.",
        en: "E.g. the team spends hours searching our internal procedures and past files.",
      },
    },
    askTopic: true,
  },
  {
    id: "automation",
    slug: { fr: "automatisation", en: "automation" },
    name: {
      fr: "Automatisation intelligente",
      en: "Intelligent automation",
    },
    meta: {
      title: {
        fr: "Automatisation IA pour PME en Wallonie | Silexio",
        en: "Business automation for SMEs in Belgium | Silexio",
      },
      description: {
        fr: "Ressaisie, PDF, Excel, e-mails, CRM, facturation Peppol : j’automatise les tâches répétitives des PME et j’y ajoute l’IA seulement quand elle sert.",
        en: "Re-typing, PDFs, spreadsheets, email, CRM, Peppol invoicing: I automate small businesses’ repetitive work in Belgium, with AI only where it helps.",
      },
    },
    title: {
      fr: "Automatisez ce que vous refaites chaque semaine",
      en: "Automate what you redo every week",
    },
    lead: {
      fr: "Ressaisie, PDF, Excel, e-mails, rapports, logiciels qui ne se parlent pas : quand une tâche se répète et suit des règles, elle peut souvent être confiée à une machine. Votre équipe récupère ses heures, et vous gardez la main.",
      en: "Re-typing, PDFs, spreadsheets, email, reports, software that won’t talk: when a task repeats and follows rules, a machine can often take it over. Your team gets its hours back, and you stay in control.",
    },
    cta: { fr: "Montrez-moi la tâche", en: "Show me the task" },
    art: "automate",
    situationsTitle: SITUATIONS_TITLE,
    situations: [
      {
        fr: "Des PDF — bons de commande, factures, rapports — recopiés à la main dans Excel",
        en: "PDFs — orders, invoices, reports — re-typed by hand into spreadsheets",
      },
      {
        fr: "Le même rapport reconstruit chaque mois à partir de plusieurs fichiers",
        en: "The same report rebuilt every month from several files",
      },
      {
        fr: "Des e-mails lus, triés et transformés un par un en tâches",
        en: "Emails read, sorted and turned into tasks one by one",
      },
      {
        fr: "Des relances de factures impayées faites à la main",
        en: "Unpaid-invoice reminders sent by hand",
      },
      {
        fr: "Une facturation et une comptabilité qui ne s’échangent rien",
        en: "Invoicing and accounting that exchange nothing",
      },
      {
        fr: "La facture électronique Peppol à brancher sur vos outils",
        en: "Peppol e-invoicing to plug into your tools",
      },
      {
        fr: "Un site, un CRM et un fichier clients à tenir à jour en parallèle",
        en: "A website, a CRM and a client list to keep up to date side by side",
      },
      {
        fr: "Des copier-coller d’un logiciel à l’autre, avec les erreurs qui vont avec",
        en: "Copy-pasting from one program to another, with the errors that come with it",
      },
    ],
    solution: [
      {
        fr: "Des workflows qui relient vos outils — e-mail, tableur, CRM, ERP, facturation — par leurs API ou avec n8n",
        en: "Workflows that connect your tools — email, spreadsheets, CRM, ERP, invoicing — through their APIs or with n8n",
      },
      {
        fr: "Le traitement de vos documents : les informations d’un PDF ou d’un e-mail extraites et rangées au bon endroit",
        en: "Document processing: the details in a PDF or an email pulled out and filed in the right place",
      },
      {
        fr: "De l’IA seulement pour lire du texte libre, avec une personne qui valide ce qui engage",
        en: "AI only to read free text, with a person approving anything that commits you",
      },
      {
        fr: "Une alerte quand quelque chose échoue, et toujours la possibilité de reprendre la main",
        en: "An alert when something fails, and always a way to take back control",
      },
    ],
    benefits: [
      {
        fr: "Les heures de ressaisie reviennent à votre équipe",
        en: "The hours spent re-typing go back to your team",
      },
      {
        fr: "Moins d’erreurs de copie, moins de relances oubliées",
        en: "Fewer copy errors, fewer forgotten reminders",
      },
      {
        fr: "Vos outils restent les mêmes : rien à racheter, rien à réapprendre",
        en: "Your tools stay the same: nothing to replace, nothing to relearn",
      },
    ],
    example: {
      fr: "Chaque bon de commande reçu par e-mail est lu, ses lignes sont ajoutées au tableau de suivi et le client reçoit un accusé de réception. Une commande illisible n’est pas devinée : elle arrive dans une file à vérifier.",
      en: "Each purchase order received by email is read, its lines are added to the tracking sheet and the customer gets an acknowledgement. An unreadable order isn’t guessed at: it lands in a queue to check.",
    },
    related: ["ai", "software"],
    stepsTitle: { fr: "Comment je m’y prends", en: "How I go about it" },
    steps: [
      {
        title: {
          fr: "Je regarde la tâche telle qu’elle se fait",
          en: "I look at the task as it’s actually done",
        },
        body: {
          fr: "Avec la personne qui la fait, sur ses vrais fichiers. Pas sur un schéma idéal.",
          en: "With the person who does it, on their real files. Not on an idealised diagram.",
        },
      },
      {
        title: {
          fr: "Je chiffre ce qu’elle coûte",
          en: "I put a figure on what it costs",
        },
        body: {
          fr: "En temps, en erreurs, en retards. Si le gain ne couvre pas le prix, je vous le dis.",
          en: "In time, errors and delays. If the gain doesn’t cover the price, I tell you.",
        },
      },
      {
        title: {
          fr: "J’automatise ce qui vaut la peine",
          en: "I automate what’s worth it",
        },
        body: {
          fr: "Autour de vos outils actuels quand c’est possible, avec de l’intelligence artificielle seulement là où un simple script ne suffit pas.",
          en: "Around your current tools whenever possible, with AI only where a plain script won’t do.",
        },
      },
      {
        title: {
          fr: "Je forme votre équipe et je reste joignable",
          en: "I train your team and stay reachable",
        },
        body: {
          fr: "Chacun sait ce qui tourne et comment. Avec le suivi, je suis prévenu si quelque chose échoue.",
          en: "Everyone knows what runs and how. With a care plan, I’m alerted if anything fails.",
        },
      },
    ],
    offers: ["intro", "diagnostic", "automation", "care"],
    faq: [
      {
        q: {
          fr: "Faut-il de l’intelligence artificielle ?",
          en: "Does it take artificial intelligence?",
        },
        a: {
          fr: "Pas forcément. Beaucoup de tâches se règlent avec un simple script, moins cher et plus fiable. L’IA sert quand il faut lire un texte libre — un e-mail, un PDF mal structuré — et en extraire l’essentiel.",
          en: "Not necessarily. Many tasks are solved by a plain script, cheaper and more reliable. AI helps when free text has to be read — an email, a messy PDF — and the essentials pulled out of it.",
        },
      },
      {
        q: {
          fr: "Et si mon logiciel ne permet pas de se connecter à autre chose ?",
          en: "What if my software can’t connect to anything else?",
        },
        a: {
          fr: "Il existe presque toujours un chemin : un export de fichier, une boîte mail, un dossier partagé, une base de données. Le diagnostic dit précisément ce qui est faisable proprement, avant d’engager quoi que ce soit.",
          en: "There is almost always a way in: a file export, a mailbox, a shared folder, a database. The diagnostic says exactly what can be done cleanly, before anything is committed.",
        },
      },
      PEPPOL_FAQ,
      {
        q: {
          fr: "Que se passe-t-il si l’automatisation tombe en panne ?",
          en: "What happens if the automation breaks?",
        },
        a: {
          fr: "Elle est conçue pour échouer proprement : rien n’est perdu, et la tâche peut toujours se faire à la main. Avec le suivi, je suis prévenu et je corrige.",
          en: "It’s built to fail cleanly: nothing is lost, and the task can still be done by hand. With a care plan, I’m alerted and I fix it.",
        },
      },
    ],
    askTopic: true,
  },
  {
    id: "infra",
    slug: { fr: "infrastructure", en: "infrastructure" },
    name: { fr: "Infrastructure et DevOps", en: "Infrastructure & DevOps" },
    meta: {
      title: {
        fr: "Hébergement, déploiement et DevOps pour PME | Silexio",
        en: "Hosting, deployment & DevOps for SMEs | Silexio",
      },
      description: {
        fr: "Docker, déploiement automatique, surveillance, sauvegardes testées, mises à jour de sécurité : vos applications en ligne, surveillées et maintenues.",
        en: "Docker, automated deployment, monitoring, tested backups, security updates: your applications online, watched and maintained. Based in Belgium.",
      },
    },
    title: {
      fr: "Des applications en ligne, surveillées et sauvegardées",
      en: "Applications online, monitored and backed up",
    },
    lead: {
      fr: "Un logiciel n’est utile que s’il tourne. Je mets vos applications en conteneurs, j’automatise leur mise en ligne, je les surveille et je teste réellement leurs sauvegardes — pour qu’une panne se voie avant qu’un client ne vous appelle.",
      en: "Software is only useful if it runs. I containerise your applications, automate their deployment, monitor them and actually test their backups — so an outage shows up before a customer calls you.",
    },
    cta: {
      fr: "Faire le point sur mon infrastructure",
      en: "Review my infrastructure",
    },
    art: "infra",
    situationsTitle: SITUATIONS_TITLE,
    situations: [
      {
        fr: "Un site ou une application hébergé « quelque part », sans savoir qui y a accès",
        en: "A site or app hosted “somewhere”, with no idea who has access",
      },
      {
        fr: "Des sauvegardes qui existent peut-être, mais que personne n’a jamais restaurées",
        en: "Backups that may exist, but that nobody has ever restored",
      },
      {
        fr: "Un serveur qui n’a pas été mis à jour depuis des années",
        en: "A server that hasn’t been updated in years",
      },
      {
        fr: "Une mise en ligne faite à la main, avec la peur de tout casser",
        en: "Deployments done by hand, with the fear of breaking everything",
      },
      {
        fr: "Une panne découverte quand un client appelle",
        en: "An outage discovered when a customer calls",
      },
      {
        fr: "Un certificat ou un nom de domaine qui expire par surprise",
        en: "A certificate or domain name that expires by surprise",
      },
    ],
    solution: [
      {
        fr: "Des applications en conteneurs Docker, qui tournent pareil en test et en production",
        en: "Applications in Docker containers, running the same in test and in production",
      },
      {
        fr: "Une mise en ligne automatique, avec un retour en arrière possible",
        en: "Automated deployment, with a way to roll back",
      },
      {
        fr: "Une surveillance et un suivi des erreurs qui préviennent avant vos clients",
        en: "Monitoring and error tracking that warn you before your customers do",
      },
      {
        fr: "Des sauvegardes chiffrées, dont la restauration est réellement testée",
        en: "Encrypted backups whose restore is actually tested",
      },
    ],
    benefits: [
      {
        fr: "Vous savez où sont vos données et qui y accède",
        en: "You know where your data lives and who can reach it",
      },
      {
        fr: "Une panne se voit, et se répare avant de devenir un problème",
        en: "An outage gets noticed, and fixed before it becomes a problem",
      },
      {
        fr: "Une mise en ligne devient un non-événement",
        en: "Deploying becomes a non-event",
      },
    ],
    example: {
      fr: "Une application interne tourne sur un vieux serveur que personne n’ose toucher. Elle est mise en conteneur, déployée automatiquement, sauvegardée chaque nuit avec un test de restauration, et une alerte part si elle ne répond plus.",
      en: "An internal app runs on an old server nobody dares touch. It gets containerised, deployed automatically, backed up every night with a restore test, and an alert goes out if it stops responding.",
    },
    related: ["software", "ai"],
    stepsTitle: { fr: "Comment je m’y prends", en: "How I go about it" },
    steps: [
      {
        title: { fr: "Je fais l’inventaire", en: "I take stock" },
        body: {
          fr: "Ce qui tourne, où, avec quels accès, quelles sauvegardes et quelles dépendances. Vous recevez la liste, pas seulement mes conclusions.",
          en: "What runs, where, with which access, which backups and which dependencies. You get the list, not just my conclusions.",
        },
      },
      {
        title: { fr: "Je sécurise l’urgent", en: "I secure what’s urgent" },
        body: {
          fr: "Accès nominatifs, secrets hors du code, mises à jour de sécurité, et une sauvegarde chiffrée restaurée au moins une fois.",
          en: "Named accounts, secrets out of the code, security updates, and an encrypted backup restored at least once.",
        },
      },
      {
        title: {
          fr: "J’automatise la mise en ligne",
          en: "I automate deployment",
        },
        body: {
          fr: "Conteneurs Docker, mise en ligne en une commande ou à chaque validation, environnement de test avant la production.",
          en: "Docker containers, deployment in one command or on every approved change, a test environment before production.",
        },
      },
      {
        title: { fr: "Je surveille", en: "I keep watch" },
        body: {
          fr: "Avec le suivi, je suis prévenu quand un service ne répond plus ou qu’une erreur apparaît, et je corrige.",
          en: "With a care plan, I’m alerted when a service stops responding or an error appears, and I fix it.",
        },
      },
    ],
    offers: ["intro", "diagnostic", "care"],
    faq: [
      {
        q: {
          fr: "Où mes données sont-elles hébergées ?",
          en: "Where is my data hosted?",
        },
        a: {
          fr: "Là où vous le décidez : chez un hébergeur européen, dans votre propre infrastructure ou sur une machine dans vos locaux. Je vous dis toujours où elles se trouvent, et les accès restent à votre nom.",
          en: "Where you decide: with a European host, in your own infrastructure or on a machine at your office. I always tell you where it lives, and the access stays in your name.",
        },
      },
      {
        q: {
          fr: "Faut-il passer au cloud ?",
          en: "Do I have to move to the cloud?",
        },
        a: {
          fr: "Pas forcément. Un serveur bien tenu dans vos locaux est parfois le meilleur choix, surtout pour des données sensibles. Le diagnostic compare les options avec leurs coûts réels.",
          en: "Not necessarily. A well-kept server at your office is sometimes the best choice, especially for sensitive data. The diagnostic compares the options with their real costs.",
        },
      },
      {
        q: {
          fr: "Vous intervenez sur une infrastructure existante ?",
          en: "Do you work on existing infrastructure?",
        },
        a: {
          fr: "Oui. Je pars de ce qui existe, je documente ce que je trouve, et je ne change que ce qui doit l’être — sans migration imposée.",
          en: "Yes. I start from what exists, document what I find, and only change what needs changing — no forced migration.",
        },
      },
      CARE_FAQ,
    ],
    askTopic: true,
  },
  {
    id: "website",
    slug: { fr: "site-internet", en: "website" },
    name: { fr: "Sites internet", en: "Websites" },
    meta: {
      title: {
        fr: "Création de site et développement web, Hainaut | Silexio",
        en: "Website design & web development in Belgium | Silexio",
      },
      description: {
        fr: "Site vitrine, refonte ou application web : un site que vos clients trouvent, lisible sur téléphone, et qui vous amène des demandes. Hainaut.",
        en: "Brochure site, redesign or web app: a website your customers find, that reads well on a phone and brings you enquiries.",
      },
    },
    title: {
      fr: "Un site que vos clients trouvent, et qui vous amène des demandes",
      en: "A website your customers find, that brings you enquiries",
    },
    lead: {
      fr: "Un site n’est pas une plaquette mise en ligne : c’est le premier endroit où un client vous juge, et le seul qui travaille pendant que vous êtes sur le terrain. Trouvé sur Google, lisible sur téléphone, et une façon évidente de vous écrire.",
      en: "A website isn’t a brochure put online: it’s the first place a customer judges you, and the only one working while you’re out on site. Found on Google, readable on a phone, with an obvious way to get in touch.",
    },
    cta: { fr: "Parlez-moi de votre projet", en: "Tell me about your project" },
    art: "website",
    situationsTitle: SITUATIONS_TITLE,
    situations: [
      {
        fr: "Vous n’avez pas de site, et vos clients vous trouvent par bouche-à-oreille seulement",
        en: "You have no website, and customers only find you by word of mouth",
      },
      {
        fr: "Le vôtre date : il ne ressemble plus à ce que vous faites aujourd’hui",
        en: "Yours is dated: it no longer looks like what you do today",
      },
      {
        fr: "Sur téléphone il faut zoomer pour lire, alors que la moitié de vos visiteurs sont dessus",
        en: "On a phone you have to zoom in to read, yet half your visitors are on one",
      },
      {
        fr: "On ne vous trouve pas quand quelqu’un cherche votre métier dans votre commune",
        en: "You don’t come up when someone searches your trade in your town",
      },
      {
        fr: "Le formulaire ne fonctionne plus, ou les messages n’arrivent nulle part",
        en: "The form stopped working, or the messages land nowhere",
      },
      {
        fr: "Vous payez un abonnement depuis des années sans savoir ce qu’il couvre",
        en: "You’ve paid a subscription for years without knowing what it covers",
      },
      {
        fr: "Changer une phrase ou un prix vous oblige à demander à quelqu’un",
        en: "Changing a sentence or a price means asking someone else",
      },
      {
        fr: "Vos horaires et votre adresse ne sont pas les mêmes partout sur internet",
        en: "Your opening hours and address differ from one site to the next",
      },
    ],
    stepsTitle: { fr: "Comment je m’y prends", en: "How I go about it" },
    steps: [
      {
        title: {
          fr: "Je regarde qui vous cherche, et comment",
          en: "I look at who’s searching for you, and how",
        },
        body: {
          fr: "Ce que vos clients tapent vraiment, ce que montrent vos concurrents proches, et ce qui vous distingue d’eux.",
          en: "What your customers actually type, what nearby competitors show, and what sets you apart from them.",
        },
      },
      {
        title: {
          fr: "J’écris la page avant de la dessiner",
          en: "I write the page before designing it",
        },
        body: {
          fr: "Un visiteur décide en quelques secondes. L’ordre des phrases pèse plus lourd que l’effet visuel.",
          en: "A visitor decides in seconds. The order of the sentences matters more than the visual effect.",
        },
      },
      {
        title: {
          fr: "Je construis, et vous relisez avant tout le monde",
          en: "I build it, and you review it before anyone else",
        },
        body: {
          fr: "Vous voyez le site en entier avant sa mise en ligne, et vous demandez vos corrections.",
          en: "You see the whole site before it goes live, and ask for your corrections.",
        },
      },
      {
        title: {
          fr: "Je mets en ligne et je vous rends les clés",
          en: "I publish it and hand you the keys",
        },
        body: {
          fr: "Nom de domaine, certificat, fiche Google. Vos textes et vos prix, vous les changez vous-même.",
          en: "Domain name, certificate, Google listing. Your wording and prices, you change them yourself.",
        },
      },
    ],
    offers: ["intro", "site", "care"],
    faq: [
      {
        q: {
          fr: "Combien de temps faut-il ?",
          en: "How long does it take?",
        },
        a: {
          fr: "Deux à quatre semaines pour un site de quelques pages, une fois vos textes et vos photos réunis. C’est généralement cette partie-là qui prend le plus de temps : je vous dis exactement ce qu’il me faut, et je peux rédiger à partir de ce que vous me racontez.",
          en: "Two to four weeks for a site of a few pages, once your wording and photos are gathered. That part usually takes the longest: I tell you exactly what I need, and I can write from what you tell me.",
        },
      },
      {
        q: {
          fr: "Pourrai-je modifier mes textes moi-même ?",
          en: "Will I be able to edit my own text?",
        },
        a: {
          fr: "Oui, et c’est prévu dès le départ. Vous changez un horaire, un prix ou une photo sans m’appeler. Je vous montre comment faire à la mise en ligne, et le nom de domaine reste à votre nom.",
          en: "Yes, and it’s planned from the start. You change an opening time, a price or a photo without calling me. I show you how when it goes live, and the domain name stays in your name.",
        },
      },
      {
        q: {
          fr: "Vous garantissez d’être premier sur Google ?",
          en: "Do you guarantee first place on Google?",
        },
        a: {
          fr: "Non, et personne ne peut le garantir sérieusement : le classement appartient à Google. Ce qui se fait, et que je fais, c’est tout ce dont il tient compte — un site rapide, lisible sur téléphone, des pages qui répondent à une vraie question, et une fiche d’établissement cohérente.",
          en: "No, and nobody can seriously guarantee it: the ranking belongs to Google. What can be done, and what I do, is everything it takes into account — a fast site, readable on a phone, pages that answer a real question, and a consistent business listing.",
        },
      },
      {
        q: {
          fr: "Y a-t-il un abonnement à payer ensuite ?",
          en: "Is there a subscription to pay afterwards?",
        },
        a: {
          fr: "Le nom de domaine et l’hébergement se paient chaque année, quelques dizaines d’euros, et vous pouvez les payer directement. Le suivi mensuel est facultatif : il couvre la surveillance, les sauvegardes et les mises à jour si vous préférez ne pas y penser.",
          en: "The domain name and hosting are paid yearly, a few dozen euros, and you can pay for them directly. The monthly care plan is optional: it covers monitoring, backups and updates if you’d rather not think about it.",
        },
      },
    ],
    contact: {
      title: { fr: "Parlez-moi\nde votre projet.", en: "Tell me about\nyour project." },
      sub: {
        fr: "Quelques lignes suffisent : ce que vous faites, pour qui, et ce que votre site actuel ne fait pas. Je vous réponds sous 24 h.",
        en: "A few lines are enough: what you do, who for, and what your current site fails to do. I reply within 24 hours.",
      },
      task: { fr: "Votre projet", en: "Your project" },
      taskPlaceholder: {
        fr: "Ex. : je pose des toitures, je n’ai pas de site, et je voudrais qu’on me trouve quand on cherche un couvreur dans ma région.",
        en: "E.g. I fit roofs, I have no website, and I want to come up when someone searches for a roofer in my area.",
      },
    },
    askTopic: true,
  },
  {
    id: "support",
    art: "repair",
    slug: { fr: "depannage", en: "it-support" },
    name: { fr: "Dépannage informatique", en: "IT support" },
    meta: {
      title: {
        fr: "Dépannage informatique dans le Hainaut | Silexio",
        en: "IT support in Hainaut, Belgium | Silexio",
      },
      description: {
        fr: "Ordinateur lent, virus, imprimante, wifi, sauvegardes, nouveau PC : dépannage informatique sur place dans le Hainaut, ou à distance partout en Belgique.",
        en: "Slow computer, viruses, printers, wifi, backups, new PC setup: IT support on-site across Hainaut, or remotely anywhere in Belgium.",
      },
    },
    title: {
      fr: "Dépannage informatique dans le Hainaut",
      en: "IT support in Hainaut",
    },
    lead: {
      fr: "Ordinateur qui rame, imprimante capricieuse, wifi qui coupe, boîte mail bloquée, sauvegarde à mettre en place : je passe chez vous dans le Hainaut ou je prends la main à distance. Particuliers comme petites entreprises, sans jargon et sans condescendance.",
      en: "Slow computer, stubborn printer, dropping wifi, locked mailbox, backups to set up: I come to you in Hainaut or take over remotely. Private individuals and small businesses alike, no jargon and no condescension.",
    },
    cta: { fr: "Décrire la panne", en: "Describe the problem" },
    situationsTitle: { fr: "Ce que je règle", en: "What I fix" },
    situations: [
      {
        fr: "Un ordinateur lent, qui plante ou affiche un écran bleu",
        en: "A computer that’s slow, crashes or shows a blue screen",
      },
      {
        fr: "Un virus, une fenêtre publicitaire qui revient sans cesse",
        en: "A virus, a pop-up that keeps coming back",
      },
      {
        fr: "Une imprimante qui refuse d’imprimer",
        en: "A printer that refuses to print",
      },
      {
        fr: "Un wifi qui coupe ou ne couvre pas toute la maison",
        en: "Wifi that drops or doesn’t reach the whole house",
      },
      {
        fr: "Une boîte mail bloquée ou des messages disparus",
        en: "A locked mailbox or messages gone missing",
      },
      {
        fr: "Des photos ou des documents à récupérer",
        en: "Photos or documents to recover",
      },
      {
        fr: "Un nouvel ordinateur à configurer et à remplir avec vos anciennes données",
        en: "A new computer to set up and fill with your old data",
      },
      {
        fr: "Des sauvegardes à mettre en place avant qu’il ne soit trop tard",
        en: "Backups to put in place before it’s too late",
      },
      {
        fr: "Les postes et le réseau d’une petite entreprise à remettre d’aplomb",
        en: "A small business’s workstations and network to put back in order",
      },
    ],
    stepsTitle: { fr: "Comment ça se passe", en: "How it works" },
    steps: [
      {
        title: {
          fr: "Vous m’expliquez la panne",
          en: "You tell me what’s wrong",
        },
        body: {
          fr: "Par le formulaire ci-dessous ou sur WhatsApp, avec vos mots. Pas besoin de connaître le nom du problème.",
          en: "Through the form below or on WhatsApp, in your own words. No need to know what the problem is called.",
        },
      },
      {
        title: {
          fr: "À distance quand c’est possible",
          en: "Remotely when possible",
        },
        body: {
          fr: "Beaucoup de pannes se règlent en prenant la main à distance : vous voyez tout ce que je fais à l’écran, et rien ne reste ouvert après l’intervention.",
          en: "Many problems are fixed by taking over remotely: you see everything I do on screen, and nothing stays open afterwards.",
        },
      },
      {
        title: {
          fr: "Sur place quand c’est nécessaire",
          en: "On-site when needed",
        },
        body: {
          fr: "Je me déplace chez vous ou dans vos locaux, dans le Hainaut et le Brabant wallon.",
          en: "I come to your home or premises, across Hainaut and Walloon Brabant.",
        },
      },
      {
        title: {
          fr: "Je vous explique ce qui s’est passé",
          en: "I explain what happened",
        },
        body: {
          fr: "Pour que ça ne se reproduise pas — sans vous facturer le temps passé à expliquer.",
          en: "So it doesn’t happen again — without charging you for the time spent explaining.",
        },
      },
    ],
    offers: [],
    faq: [
      {
        q: {
          fr: "Vous dépannez aussi les particuliers ?",
          en: "Do you help private individuals too?",
        },
        a: {
          fr: "Oui. Ordinateur lent, virus, écran bleu, imprimante qui refuse de fonctionner, wifi capricieux, photos à récupérer, nouveau PC à configurer : je traite les particuliers exactement comme les entreprises, sans condescendance et sans facturer le temps passé à vous expliquer.",
          en: "Yes. Slow computer, viruses, blue screens, a printer that refuses to work, flaky wifi, photos to recover, a new PC to set up: I treat private individuals exactly like businesses — no condescension, and no charging for the time spent explaining.",
        },
      },
      {
        q: {
          fr: "En combien de temps est-ce réglé ?",
          en: "How quickly is it fixed?",
        },
        a: {
          fr: "Un dépannage se règle souvent dans la journée. Quand une pièce doit être commandée ou des données récupérées, je vous dis tout de suite combien de temps prévoir.",
          en: "A repair is often sorted the same day. When a part has to be ordered or data recovered, I tell you straight away how long to expect.",
        },
      },
      {
        q: {
          fr: "Comment se passe une intervention à distance ?",
          en: "How does a remote session work?",
        },
        a: {
          fr: "Je vous indique un logiciel de prise en main à distance, vous me communiquez le code qu’il affiche, et vous voyez à l’écran tout ce que je fais. La connexion se coupe à la fin de l’intervention.",
          en: "I point you to a remote-access program, you give me the code it shows, and you watch everything I do on screen. The connection ends when the session does.",
        },
      },
    ],
    contact: {
      title: { fr: "Décrivez\nla panne.", en: "Describe\nthe problem." },
      sub: {
        fr: "Quelques lignes suffisent : ce qui se passe, depuis quand, sur quel appareil. Je vous réponds sous 24 h avec la marche à suivre.",
        en: "A few lines are enough: what happens, since when, on which device. I reply within 24 hours with what to do next.",
      },
      task: { fr: "La panne", en: "The problem" },
      taskPlaceholder: {
        fr: "Ex. : mon ordinateur portable s’allume mais reste bloqué sur un écran noir depuis hier.",
        en: "E.g. my laptop turns on but has been stuck on a black screen since yesterday.",
      },
    },
    askTopic: false,
  },
];

/** Page dédiée par identifiant. */
export function servicePage(id: ServicePageId): ServicePage {
  const page = SERVICE_PAGES.find((entry) => entry.id === id);
  if (!page) throw new RangeError(`Unknown service page: ${id}`);
  return page;
}

/** Page dédiée correspondant à un slug dans une langue donnée. */
export function findServicePage(
  lang: Locale,
  slug: string,
): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => t(page.slug, lang) === slug);
}

/** Chemin absolu d’une page dédiée, préfixe de langue compris. */
export function servicePath(page: ServicePage, lang: Locale): string {
  return `/${lang}/${t(page.slug, lang)}`;
}

/** Slugs des pages dédiées dans une langue : alimente generateStaticParams. */
export function serviceSlugs(lang: Locale): string[] {
  return SERVICE_PAGES.map((page) => t(page.slug, lang));
}
