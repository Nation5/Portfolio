// Textes de la page d'accueil (FR et EN). Les tarifs, services et projets restent dans content.js.
const B = import.meta.env.BASE_URL;

const img = (name) => `${B}scenes/${name}.webp`;

export const home = {
  fr: {
    nav: [["Réalisations", "projects"], ["Services et tarifs", "services"], ["À propos", "about"], ["Contact", "contact"]],
    write: "Écrire sur WhatsApp",
    menu: "Menu",
    close: "Fermer",
    title: ["Vos clients sont sur leur téléphone.", "Votre commerce aussi."],
    lead: "Je crée des sites, des boutiques en ligne et des applications pour les commerçants et les PME. On vous trouve, on commande, on vous écrit sur WhatsApp.",
    seeWork: "Voir les réalisations",
    heroAlt: "Deux ordinateurs et deux téléphones posés dans l'herbe au bord d'un lac de montagne. Ils affichent Carnet de commandes, Suivi de stock et Kauri Banque.",

    workTitle: "Des outils faits pour servir tous les jours",
    workNote: "Les écrans montrent les vraies interfaces, remplies avec des données d'exemple.",
    work: [
      { img: img("p-cmd"), name: "Carnet de commandes", text: "Les commandes reçues sur WhatsApp sont notées en quelques secondes, suivies jusqu'à la livraison et confirmées au client avec un message déjà écrit.", alt: "Carnet de commandes affiché sur un ordinateur et un téléphone" },
      { img: img("p-stock"), name: "Suivi de stock", text: "Un geste après chaque vente. L'outil prévient avant la rupture et prépare la commande au fournisseur.", alt: "Suivi de stock affiché sur un ordinateur et un téléphone" },
      { img: img("p-kauri"), name: "Kauri Banque", text: "Une application bancaire complète en francs congolais : comptes, virements, épargne, guichet et administration.", alt: "Tableau de bord de Kauri Banque sur un ordinateur et un téléphone, au coucher du soleil" },
    ],
    alsoTitle: "Avant cela, sur le terrain",

    dayTitle: "Une commande arrive pendant que vous servez un client",
    dayLead: "Voici comment l'outil vous aide.",
    day: [
      { h: "16:05", t: "Le client écrit", d: "Il a vu votre boutique en ligne et envoie sa commande sur WhatsApp." },
      { h: "16:06", t: "La commande est notée", d: "Client, article, montant, quartier : tout est au même endroit. La confirmation est déjà rédigée, vous l'envoyez en un geste." },
      { h: "17:40", t: "Elle est livrée et payée", d: "Vous touchez deux boutons. Le total de la journée se met à jour tout seul." },
    ],
    demo: {
      note: "Exemple avec des données fictives",
      contact: "Grâce N.", online: "en ligne",
      msg: "Bonjour, je prends le parfum Nzela 50 ml. Vous livrez au quartier Golf ?",
      reply: "Bonjour Grâce, votre commande est bien notée : parfum Nzela 50 ml. Total : 45 000 FC. Livraison au quartier Golf, nous vous appelons avant de passer.",
      app: "Carnet de commandes", item: "Parfum Nzela 50 ml", meta: "Mobile money, livraison à Golf", amount: "45 000 FC",
      st: ["Nouvelle", "Préparée", "Livrée"], paid: "Payée", total: "encaissé aujourd'hui", before: "180 000 FC", after: "225 000 FC",
    },

    servTitle: "Le prix est fixé avant de commencer",
    servLead: "Un site ou une boutique se paie une seule fois. Les prix sont en dollars américains.",
    order: "Commander", bookOne: "Réserver",
    otherTitle: "Aussi possible",
    fixed: "prix fixe", from: "à partir de", hour: "l'heure",
    howTitle: "Comment ça se passe", payTitle: "Vous payez par",

    aboutTitle: "C'est moi qui vous réponds, et c'est moi qui construis",
    about: [
      "Je suis Nation5, ICT Officer et coach en intelligence artificielle. J'ai appris le métier en gardant des réseaux, des ordinateurs et des bases de données en marche pour des équipes qui n'avaient pas le temps d'attendre une réparation.",
      "J'en garde une habitude : un outil doit marcher sur un téléphone ordinaire et se comprendre sans formation.",
      "Je suis aussi en première année de master en génie électrique et électronique à l'İstanbul Medipol University. Je travaille à distance ou sur place, en RDC, en Afrique et ailleurs.",
    ],
    skillsTitle: "Ce que je fais aussi pour les ONG et les organisations",
    photoAlt: "Portrait de Nation5",

    askTitle: "Répondez à trois questions, le message s'écrit tout seul",
    q1: "De quoi avez-vous besoin ?", a1: ["Un site vitrine", "Une boutique en ligne", "Une application", "Je ne sais pas encore"],
    q2: "Quel est votre commerce ou votre activité ?", ph: "Ex. : boutique de pagnes, pharmacie, restaurant",
    q3: "Pour quand ?", a3: ["Dès que possible", "Dans un à trois mois", "Je me renseigne"],
    msgLabel: "Votre message",
    compose: (need, biz, when) => `Bonjour Nation5, j'ai vu votre site. ${need === 3 ? "Je ne sais pas encore ce qu'il me faut et j'aimerais votre avis" : `Je voudrais ${["un site vitrine", "une boutique en ligne", "une application"][need]}`}${biz ? ` pour mon activité : ${biz}` : ""}. ${["J'aimerais commencer dès que possible.", "Je voudrais le lancer dans un à trois mois.", "Pour l'instant, je me renseigne."][when]}`,
    send: "Ouvrir dans WhatsApp",

    endTitle: "La boutique ferme. On prend cinq minutes pour en parler ?",
    phone: "Téléphone et WhatsApp", mail: "E-mail", where: "Zone", rights: "Tous droits réservés.",
  },
  en: {
    nav: [["Work", "projects"], ["Services and rates", "services"], ["About", "about"], ["Contact", "contact"]],
    write: "Message on WhatsApp",
    menu: "Menu",
    close: "Close",
    title: ["Your customers are on their phones.", "Your shop should be too."],
    lead: "I build websites, online shops and apps for shopkeepers and small businesses. People find you, order, and message you on WhatsApp.",
    seeWork: "See the work",
    heroAlt: "Two laptops and two phones standing in the grass by a mountain lake. They show an order book, a stock tracker and Kauri Banque.",

    workTitle: "Tools made to be used every day",
    workNote: "The screens show the real interfaces, filled with sample data. They are in French here; the tools also exist in English.",
    work: [
      { img: img("p-cmd"), name: "Order book", text: "Orders received on WhatsApp are logged in seconds, followed until delivery and confirmed to the customer with a message that is already written.", alt: "The order book on a laptop and a phone" },
      { img: img("p-stock"), name: "Stock tracker", text: "One tap after each sale. The tool warns you before you run out and prepares the supplier order.", alt: "The stock tracker on a laptop and a phone" },
      { img: img("p-kauri"), name: "Kauri Banque", text: "A complete banking app in Congolese francs: accounts, transfers, savings, counter and administration.", alt: "The Kauri Banque dashboard on a laptop and a phone at sunset" },
    ],
    alsoTitle: "Before that, in the field",

    dayTitle: "An order comes in while you are serving someone",
    dayLead: "Here is how the tool helps.",
    day: [
      { h: "16:05", t: "The customer writes", d: "They saw your online shop and send their order on WhatsApp." },
      { h: "16:06", t: "The order is logged", d: "Customer, item, amount, area: everything is in one place. The confirmation is already written, you send it in one tap." },
      { h: "17:40", t: "Delivered and paid", d: "You tap two buttons. The day's total updates by itself." },
    ],
    demo: {
      note: "Example with made-up data",
      contact: "Grâce N.", online: "online",
      msg: "Hello, I'll take the Nzela perfume, 50 ml. Do you deliver to the Golf area?",
      reply: "Hello Grâce, your order is confirmed: Nzela perfume 50 ml. Total: 45,000 FC. Delivery to the Golf area, we will call before we come.",
      app: "Order book", item: "Nzela perfume 50 ml", meta: "Mobile money, delivery to the Golf area", amount: "45,000 FC",
      st: ["New", "Prepared", "Delivered"], paid: "Paid", total: "collected today", before: "180,000 FC", after: "225,000 FC",
    },

    servTitle: "The price is set before we start",
    servLead: "You pay for a website or a shop once. Prices are in US dollars.",
    order: "Order", bookOne: "Book",
    otherTitle: "Also possible",
    fixed: "fixed price", from: "from", hour: "per hour",
    howTitle: "How it works", payTitle: "You pay by",

    aboutTitle: "I answer you, and I build it",
    about: [
      "I'm Nation5, ICT Officer and AI coach. I learned the job by keeping networks, computers and databases running for teams that had no time to wait for a repair.",
      "One habit stayed with me: a tool has to work on an ordinary phone and make sense without training.",
      "I'm also in the first year of a master's in electrical and electronics engineering at İstanbul Medipol University. I work remotely or on site, in the DRC, across Africa and beyond.",
    ],
    skillsTitle: "What I also do for NGOs and organisations",
    photoAlt: "Portrait of Nation5",

    askTitle: "Answer three questions and the message writes itself",
    q1: "What do you need?", a1: ["A business website", "An online shop", "An app", "I don't know yet"],
    q2: "What is your shop or business?", ph: "E.g. fabric shop, pharmacy, restaurant",
    q3: "When do you need it?", a3: ["As soon as possible", "In one to three months", "Just looking for now"],
    msgLabel: "Your message",
    compose: (need, biz, when) => `Hello Nation5, I saw your website. ${need === 3 ? "I don't know yet what I need and would like your advice" : `I would like ${["a business website", "an online shop", "an app"][need]}`}${biz ? ` for my business: ${biz}` : ""}. ${["I'd like to start as soon as possible.", "I'd like to launch in one to three months.", "I'm just gathering information for now."][when]}`,
    send: "Open in WhatsApp",

    endTitle: "The shop is closing. Shall we take five minutes to talk?",
    phone: "Phone and WhatsApp", mail: "Email", where: "Area", rights: "All rights reserved.",
  },
};
