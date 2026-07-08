import connectDB from "../config/db.js";

import Setting from "../modules/settings/setting.model.js";
import Section from "../modules/sections/section.model.js";
import Service from "../modules/services/service.model.js";
import Pricing from "../modules/pricing/pricing.model.js";
import Legal from "../modules/legal/legal.model.js";

const seedSettings = async () => {
  const existingSettings = await Setting.findOne();

  if (existingSettings) {
    console.log("Settings already exist");
    return existingSettings;
  }

  const settings = await Setting.create({
    siteName: "NH KFZ-Service",
    logo: "",
    phone: "+49 4222 9539293",
    whatsapp: "+49 1590 6822842",
    email: "nh@nhkfz.de",
    address: {
      de: "Bergedorfer Str. 43, 27777 Ganderkesee",
      en: "Bergedorfer Str. 43, 27777 Ganderkesee",
    },
    eTerminUrl: "https://www.etermin.net/",
    googleMapsUrl: "https://www.google.com/maps",
    googleMapsEmbedUrl: "",
    cookiebotId: "",
    defaultLanguage: "de",
    supportedLanguages: ["de", "en"],
  });

  console.log("Settings created");
  return settings;
};

const sections = [
  {
    sectionKey: "hero",
    title: {
      de: "Deine Werkstatt. Deine Regeln.",
      en: "Your workshop. Your rules.",
    },
    subtitle: {
      de: "Miete eine Hebebühne und repariere dein Auto selbst – einfach, flexibel und günstig.",
      en: "Rent a lift and repair your car yourself — simple, flexible and affordable.",
    },
    description: {
      de: "NH KFZ-Service bietet dir professionelle Ausstattung, flexible Buchung und direkte Unterstützung vor Ort.",
      en: "NH KFZ-Service gives you professional equipment, flexible booking and direct on-site support.",
    },
    buttonText: {
      de: "Jetzt Termin buchen",
      en: "Book an appointment",
    },
    buttonUrl: "https://www.etermin.net/",
    secondaryButtonText: {
      de: "WhatsApp kontaktieren",
      en: "Contact on WhatsApp",
    },
    secondaryButtonUrl: "https://wa.me/4915906822842",
    image: "",
    images: [],
    order: 1,
    isActive: true,
  },
  {
    sectionKey: "problem",
    title: {
      de: "Werkstatttermine dauern zu lange?",
      en: "Workshop appointments take too long?",
    },
    subtitle: {
      de: "Unklare Preise, lange Wartezeiten und keine passende Ausstattung?",
      en: "Unclear prices, long waiting times and no suitable equipment?",
    },
    description: {
      de: "Bei uns bekommst du genau das, was du brauchst: eine professionelle Werkstatt ohne komplizierte Regeln.",
      en: "With us, you get exactly what you need: a professional workshop without complicated rules.",
    },
    order: 2,
    isActive: true,
  },
  {
    sectionKey: "how_it_works",
    title: {
      de: "So einfach geht’s",
      en: "How it works",
    },
    subtitle: {
      de: "In drei einfachen Schritten zur passenden Werkstattlösung.",
      en: "Get the right workshop solution in three simple steps.",
    },
    description: {
      de: "Termin buchen, vorbeikommen und loslegen – selbst arbeiten oder Unterstützung erhalten.",
      en: "Book an appointment, come by and get started — work yourself or get support.",
    },
    order: 3,
    isActive: true,
  },
  {
    sectionKey: "services_intro",
    title: {
      de: "Unsere Leistungen",
      en: "Our services",
    },
    subtitle: {
      de: "Praktische Lösungen für Selbstschrauber, Fahrzeugbesitzer und schnelle Reparaturen.",
      en: "Practical solutions for DIY mechanics, vehicle owners and quick repairs.",
    },
    description: {
      de: "Ob Hebebühne, Diagnose oder Unterstützung vor Ort — du entscheidest, was du brauchst.",
      en: "Whether it is a lift, diagnostics or on-site support — you decide what you need.",
    },
    order: 4,
    isActive: true,
  },
  {
    sectionKey: "why_us",
    title: {
      de: "Warum NH KFZ-Service?",
      en: "Why NH KFZ-Service?",
    },
    subtitle: {
      de: "Ehrlich, unkompliziert und direkt.",
      en: "Honest, simple and direct.",
    },
    description: {
      de: "Deutlich günstiger als klassische Werkstätten, flexible Buchung, volle Kontrolle und geeignet für PKW, Transporter und Vans.",
      en: "More affordable than traditional workshops, flexible booking, full control and suitable for cars, transporters and vans.",
    },
    order: 5,
    isActive: true,
  },
  {
    sectionKey: "equipment",
    title: {
      de: "Professionelle Ausstattung",
      en: "Professional equipment",
    },
    subtitle: {
      de: "Alles, was du für effizientes Arbeiten brauchst.",
      en: "Everything you need for efficient work.",
    },
    description: {
      de: "4 Hebebühnen inklusive Schwerlasthebebühne, Bremsprüfstand, Kompressor, Diagnosegeräte, 240V / 400V Anschlüsse und große Arbeitsflächen.",
      en: "4 lifts including a heavy-duty lift, brake test stand, compressor, diagnostic devices, 240V / 400V connections and large work areas.",
    },
    order: 6,
    isActive: true,
  },
  {
    sectionKey: "pricing_intro",
    title: {
      de: "Transparente Preise",
      en: "Transparent prices",
    },
    subtitle: {
      de: "Keine versteckten Kosten — du zahlst nur, was du nutzt.",
      en: "No hidden costs — you only pay for what you use.",
    },
    description: {
      de: "Preise können je nach Fahrzeug, Dauer, Werkzeugnutzung und Service variieren.",
      en: "Prices may vary depending on vehicle, duration, tool usage and service.",
    },
    order: 8,
    isActive: true,
  },
  {
    sectionKey: "cta",
    title: {
      de: "Starte jetzt",
      en: "Get started now",
    },
    subtitle: {
      de: "Buche deine Bühne in wenigen Sekunden und arbeite an deinem Auto, wann es dir passt.",
      en: "Book your lift in seconds and work on your car when it suits you.",
    },
    buttonText: {
      de: "Termin buchen",
      en: "Book an appointment",
    },
    buttonUrl: "https://www.etermin.net/",
    secondaryButtonText: {
      de: "WhatsApp schreiben",
      en: "Send WhatsApp message",
    },
    secondaryButtonUrl: "https://wa.me/4915906822842",
    order: 9,
    isActive: true,
  },
  {
    sectionKey: "location",
    title: {
      de: "Hier findest du uns",
      en: "Find us here",
    },
    subtitle: {
      de: "Bergedorfer Str. 43, 27777 Ganderkesee",
      en: "Bergedorfer Str. 43, 27777 Ganderkesee",
    },
    description: {
      de: "Schnell erreichbar aus Bremen, Oldenburg, Delmenhorst und Umgebung.",
      en: "Easy to reach from Bremen, Oldenburg, Delmenhorst and the surrounding area.",
    },
    order: 10,
    isActive: true,
  },
  {
    sectionKey: "footer",
    title: {
      de: "NH KFZ-Service",
      en: "NH KFZ-Service",
    },
    subtitle: {
      de: "Deine Werkstatt. Deine Regeln.",
      en: "Your workshop. Your rules.",
    },
    description: {
      de: "Selbsthilfe-Werkstatt, Diagnose, einfache Reparaturen und Unterstützung vor Ort.",
      en: "Self-service workshop, diagnostics, simple repairs and on-site support.",
    },
    order: 11,
    isActive: true,
  },
];

const seedSections = async () => {
  for (const section of sections) {
    const existingSection = await Section.findOne({
      sectionKey: section.sectionKey,
    });

    if (existingSection) {
      console.log(`Section already exists: ${section.sectionKey}`);
      continue;
    }

    await Section.create(section);
    console.log(`Section created: ${section.sectionKey}`);
  }
};

const services = [
  {
    title: {
      de: "Selbsthilfe-Werkstatt",
      en: "Self-service workshop",
    },
    description: {
      de: "Arbeite selbst an deinem Fahrzeug mit professioneller Ausstattung.",
      en: "Work on your own vehicle using professional equipment.",
    },
    features: [
      {
        de: "Hebebühnen mieten",
        en: "Rent vehicle lifts",
      },
      {
        de: "Nutzung von Werkzeugen",
        en: "Use professional tools",
      },
      {
        de: "Flexible Zeiten stundenweise oder täglich",
        en: "Flexible hourly or daily usage",
      },
    ],
    image: "",
    icon: "build",
    order: 1,
    isActive: true,
  },
  {
    title: {
      de: "Fahrzeugdiagnose",
      en: "Vehicle diagnostics",
    },
    description: {
      de: "Fehler auslesen und Probleme schnell erkennen.",
      en: "Read fault codes and quickly identify problems.",
    },
    features: [
      {
        de: "Moderne Diagnosegeräte",
        en: "Modern diagnostic devices",
      },
      {
        de: "Unterstützung bei der Analyse",
        en: "Support with analysis",
      },
    ],
    image: "",
    icon: "settings",
    order: 2,
    isActive: true,
  },
  {
    title: {
      de: "Service & einfache Reparaturen",
      en: "Service & simple repairs",
    },
    description: {
      de: "Für Arbeiten, die keine Meisterpflicht erfordern.",
      en: "For work that does not require a master craftsman obligation.",
    },
    features: [
      {
        de: "Ölwechsel",
        en: "Oil change",
      },
      {
        de: "Bremsenservice",
        en: "Brake service",
      },
      {
        de: "Kleinreparaturen",
        en: "Small repairs",
      },
    ],
    image: "",
    icon: "car_repair",
    order: 3,
    isActive: true,
  },
  {
    title: {
      de: "Unterstützung vor Ort",
      en: "On-site support",
    },
    description: {
      de: "Wenn du Hilfe brauchst, sind wir direkt vor Ort für dich da.",
      en: "If you need help, we are there for you directly on site.",
    },
    features: [
      {
        de: "Technische Unterstützung",
        en: "Technical support",
      },
      {
        de: "Beratung während der Arbeit",
        en: "Advice while you work",
      },
    ],
    image: "",
    icon: "support_agent",
    order: 4,
    isActive: true,
  },
];

const seedServices = async () => {
  for (const service of services) {
    const existingService = await Service.findOne({
      "title.de": service.title.de,
    });

    if (existingService) {
      console.log(`Service already exists: ${service.title.de}`);
      continue;
    }

    await Service.create(service);
    console.log(`Service created: ${service.title.de}`);
  }
};

const pricingItems = [
  {
    title: {
      de: "Hebebühne / Stunde",
      en: "Lift / hour",
    },
    description: {
      de: "Ideal für kleinere Arbeiten und schnelle Reparaturen.",
      en: "Ideal for smaller jobs and quick repairs.",
    },
    pricePrefix: "ab",
    price: 25,
    currency: "EUR",
    unit: {
      de: "pro Stunde",
      en: "per hour",
    },
    note: {
      de: "Preis kann je nach Fahrzeug und Nutzung variieren.",
      en: "Price may vary depending on vehicle and usage.",
    },
    priceType: "from",
    isOffer: false,
    order: 1,
    isActive: true,
  },
  {
    title: {
      de: "Hebebühne inkl. Werkzeug",
      en: "Lift including tools",
    },
    description: {
      de: "Nutzung der Hebebühne inklusive ausgewählter Werkzeuge.",
      en: "Use of the lift including selected tools.",
    },
    pricePrefix: "ab",
    price: 35,
    currency: "EUR",
    unit: {
      de: "pro Stunde",
      en: "per hour",
    },
    note: {
      de: "Werkzeugumfang je nach Verfügbarkeit.",
      en: "Tool availability may vary.",
    },
    priceType: "from",
    isOffer: false,
    order: 2,
    isActive: true,
  },
  {
    title: {
      de: "Tagespreis",
      en: "Daily price",
    },
    description: {
      de: "Für längere Arbeiten oder mehrere Stunden in der Werkstatt.",
      en: "For longer jobs or several hours in the workshop.",
    },
    price: null,
    currency: "EUR",
    unit: {
      de: "",
      en: "",
    },
    note: {
      de: "Bitte kontaktieren Sie uns für ein individuelles Angebot.",
      en: "Please contact us for an individual offer.",
    },
    priceType: "on_request",
    customPriceText: {
      de: "Preis auf Anfrage",
      en: "Price on request",
    },
    isOffer: false,
    order: 3,
    isActive: true,
  },
];

const seedPricing = async () => {
  for (const item of pricingItems) {
    const existingPricing = await Pricing.findOne({
      "title.de": item.title.de,
    });

    if (existingPricing) {
      console.log(`Pricing already exists: ${item.title.de}`);
      continue;
    }

    await Pricing.create(item);
    console.log(`Pricing created: ${item.title.de}`);
  }
};

const legalPages = [
  {
    type: "impressum",
    title: {
      de: "Impressum",
      en: "Legal Notice",
    },
    content: {
      de: `Angaben gemäß § 5 TMG

NH KFZ-Service
Inhaberin: Nour Hamsho
Bergedorfer Str. 43
27777 Ganderkesee
Deutschland

Telefon: +49 4222 9539293
WhatsApp: +49 1590 6822842
E-Mail: nh@nhkfz.de
Website: www.nhkfz.de

Umsatzsteuer-ID gemäß §27a UStG:
DE [eintragen]

Steuernummer:
[eintragen]

Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
Nour Hamsho
Adresse wie oben

Haftung für Inhalte:
Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.

Haftung für Links:
Unsere Website enthält Links zu externen Websites Dritter.
Auf deren Inhalte haben wir keinen Einfluss.

Urheberrecht:
Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.`,
      en: `Legal Notice

NH KFZ-Service
Owner: Nour Hamsho
Bergedorfer Str. 43
27777 Ganderkesee
Germany

Phone: +49 4222 9539293
WhatsApp: +49 1590 6822842
Email: nh@nhkfz.de
Website: www.nhkfz.de

VAT ID according to §27a UStG:
DE [to be added]

Tax number:
[to be added]

Responsible for content:
Nour Hamsho
Address as above

Liability for content:
The contents of our pages have been created with great care.
However, we cannot guarantee the accuracy, completeness or timeliness of the content.

Liability for links:
Our website contains links to external third-party websites.
We have no influence on their content.

Copyright:
The content and works created by the site operator are subject to German copyright law.`,
    },
    isActive: true,
  },
  {
    type: "datenschutz",
    title: {
      de: "Datenschutzerklärung",
      en: "Privacy Policy",
    },
    content: {
      de: `1. Allgemeine Hinweise

Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen.
Wir verarbeiten Ihre Daten ausschließlich im Rahmen der gesetzlichen Vorschriften, insbesondere der DSGVO.

Verantwortliche Stelle:
NH KFZ-Service
Inhaberin: Nour Hamsho
Bergedorfer Str. 43
27777 Ganderkesee
E-Mail: nh@nhkfz.de

2. Hosting

Unsere Website wird bei einem externen Dienstleister gehostet.
Im Rahmen der Nutzung dieser Website können technische Daten wie IP-Adresse, Zugriffszeiten, Browserinformationen und Server-Log-Dateien verarbeitet werden.

3. Kontaktaufnahme

Wenn Sie uns per Telefon, E-Mail oder WhatsApp kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten ausschließlich zur Bearbeitung Ihrer Anfrage.

4. Terminbuchung über eTermin

Die Terminbuchung erfolgt über einen externen Anbieter. Beim Klick auf den Buchungslink verlassen Sie unsere Website und nutzen den Dienst des jeweiligen Anbieters.

5. Cookies

Unsere Website verwendet technisch notwendige Cookies.
Weitere Dienste wie Google Maps, Analyse- oder Marketing-Dienste werden nur nach Ihrer Einwilligung geladen.

6. Google Maps

Diese Website kann Google Maps zur Darstellung des Standorts nutzen.
Google Maps wird nur geladen, wenn Sie der Nutzung externer Medien zugestimmt haben.

7. Ihre Rechte

Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerruf einer erteilten Einwilligung.

8. Beschwerderecht

Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.`,
      en: `1. General information

The protection of your personal data is important to us.
We process your data only within the framework of applicable legal regulations, especially the GDPR.

Responsible entity:
NH KFZ-Service
Owner: Nour Hamsho
Bergedorfer Str. 43
27777 Ganderkesee
Email: nh@nhkfz.de

2. Hosting

Our website is hosted by an external service provider.
When using this website, technical data such as IP address, access times, browser information and server log files may be processed.

3. Contact

If you contact us by phone, email or WhatsApp, we process the data you provide only to handle your request.

4. Appointment booking via eTermin

Appointment booking is handled through an external provider. When clicking the booking link, you leave our website and use the service of the respective provider.

5. Cookies

Our website uses technically necessary cookies.
Additional services such as Google Maps, analytics or marketing services are loaded only after your consent.

6. Google Maps

This website may use Google Maps to display the location.
Google Maps is loaded only if you have consented to the use of external media.

7. Your rights

You have the right to access, rectify, delete, restrict processing, data portability and withdraw consent at any time.

8. Right to complain

You have the right to lodge a complaint with a data protection supervisory authority.`,
    },
    isActive: true,
  },
];

const seedLegal = async () => {
  for (const page of legalPages) {
    const existingPage = await Legal.findOne({
      type: page.type,
    });

    if (existingPage) {
      console.log(`Legal page already exists: ${page.type}`);
      continue;
    }

    await Legal.create(page);
    console.log(`Legal page created: ${page.type}`);
  }
};

const seedWebsite = async () => {
  try {
    await connectDB();

    await seedSettings();
    await seedSections();
    await seedServices();
    await seedPricing();
    await seedLegal();

    console.log("Website seed completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Website seed failed:", error.message);
    process.exit(1);
  }
};

seedWebsite();