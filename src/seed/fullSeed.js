import mongoose from "mongoose";
import dotenv from "dotenv";

import Settings from "../models/settings.model.js";
import Section from "../models/section.model.js";
import Service from "../models/service.model.js";
import Pricing from "../models/pricing.model.js";
import Legal from "../models/legal.model.js";

dotenv.config();

const MONGO_URI =
  process.env.MONGO_URI ||
  process.env.DATABASE_URL ||
  "mongodb://127.0.0.1:27017/nh-kfz-service";

const settingsSeed = {
  siteName: "NH KFZ-Service",
  logo: "",
  phone: "+49 4222 9539293",
  whatsapp: "+49 1590 6822842",
  email: "info@nh-kfz-service.de",

  address: {
    de: "Bergedorfer Str. 43, 27777 Ganderkesee, Deutschland",
    en: "Bergedorfer Str. 43, 27777 Ganderkesee, Germany",
  },

  eTerminUrl: "https://www.etermin.net/",
  googleMapsUrl: "https://www.google.com/maps",
  googleMapsEmbedUrl: "",
  cookiebotId: "",

  defaultLanguage: "de",
  supportedLanguages: ["de", "en"],
};

const sectionsSeed = [
  {
    sectionKey: "hero",
    title: {
      de: "Selbsthilfe-Werkstatt in Ganderkesee",
      en: "Self-service workshop in Ganderkesee",
    },
    subtitle: {
      de: "Miete Hebebühnen, nutze professionelle Ausstattung und arbeite selbst an deinem Fahrzeug – flexibel, direkt und transparent.",
      en: "Rent vehicle lifts, use professional equipment and work on your vehicle yourself — flexible, direct and transparent.",
    },
    description: {
      de: "Ideal für Ölwechsel, Bremsen, Diagnose, kleinere Reparaturen und Arbeiten, die du selbst erledigen möchtest.",
      en: "Ideal for oil changes, brakes, diagnostics, smaller repairs and jobs you want to do yourself.",
    },
    buttonText: {
      de: "Jetzt Termin buchen",
      en: "Book appointment",
    },
    buttonUrl: "",
    secondaryButtonText: {
      de: "WhatsApp",
      en: "WhatsApp",
    },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 1,
    isActive: true,
  },

  {
    sectionKey: "problem",
    title: {
      de: "Werkstattkosten steigen. Selber machen wird wieder sinnvoll.",
      en: "Workshop costs are rising. Doing it yourself makes sense again.",
    },
    subtitle: {
      de: "Viele Reparaturen sind nicht unmöglich – oft fehlt nur der richtige Ort, die Hebebühne und eine professionelle Arbeitsumgebung.",
      en: "Many repairs are not impossible — often you only need the right place, a vehicle lift and a professional workspace.",
    },
    description: {
      de: "NH KFZ-Service bietet dir eine moderne Selbsthilfe-Werkstatt mit Hebebühnen, Werkzeug und flexibler Buchung. Du nutzt genau das, was du brauchst – ohne unnötige Umwege.",
      en: "NH KFZ-Service offers a modern self-service workshop with lifts, tools and flexible booking. You use exactly what you need — without unnecessary complications.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 2,
    isActive: true,
  },

  {
    sectionKey: "how_it_works",
    title: {
      de: "In drei Schritten zur eigenen Werkstattzeit.",
      en: "Your workshop time in three simple steps.",
    },
    subtitle: {
      de: "Buche deinen Termin online, komm mit deinem Fahrzeug vorbei und nutze die passende Ausstattung für deine Arbeit.",
      en: "Book your appointment online, bring your vehicle and use the right equipment for your work.",
    },
    description: {
      de: "Bei Fragen kannst du uns vor deinem Termin telefonisch oder per WhatsApp kontaktieren.",
      en: "If you have questions, you can contact us by phone or WhatsApp before your appointment.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 3,
    isActive: true,
  },

  {
    sectionKey: "services_intro",
    title: {
      de: "Alles, was du für deine Arbeit am Fahrzeug brauchst.",
      en: "Everything you need to work on your vehicle.",
    },
    subtitle: {
      de: "Von der Hebebühne bis zur Diagnose: NH KFZ-Service bietet dir eine praktische Umgebung für viele Arbeiten am eigenen Fahrzeug.",
      en: "From vehicle lifts to diagnostics: NH KFZ-Service gives you a practical environment for many jobs on your own vehicle.",
    },
    description: { de: "", en: "" },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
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
      de: "Praktisch, flexibel und transparent.",
      en: "Practical, flexible and transparent.",
    },
    description: {
      de: "Unsere Werkstatt ist auf Menschen ausgelegt, die selbst an ihrem Fahrzeug arbeiten möchten und dafür eine zuverlässige Umgebung brauchen.",
      en: "Our workshop is designed for people who want to work on their own vehicle and need a reliable environment for it.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 5,
    isActive: false,
  },

  {
    sectionKey: "equipment",
    title: {
      de: "Professionelle Ausstattung für deine Arbeit.",
      en: "Professional equipment for your work.",
    },
    subtitle: {
      de: "Nutze Hebebühnen, Werkzeuge und eine saubere Arbeitsumgebung für Reparaturen, Wartung und Diagnose.",
      en: "Use vehicle lifts, tools and a clean workspace for repairs, maintenance and diagnostics.",
    },
    description: {
      de: "Die Ausstattung ist auf typische Arbeiten am Fahrzeug ausgelegt – von Ölwechsel und Bremsen bis hin zu Diagnose und kleineren Reparaturen.",
      en: "The equipment is designed for common vehicle work — from oil changes and brakes to diagnostics and smaller repairs.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 6,
    isActive: true,
  },

  {
    sectionKey: "pricing_intro",
    title: {
      de: "Transparente Preise.",
      en: "Transparent pricing.",
    },
    subtitle: {
      de: "Wähle die passende Leistung und frage deinen Termin direkt an.",
      en: "Choose the right service and request your appointment directly.",
    },
    description: { de: "", en: "" },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 8,
    isActive: true,
  },

  {
    sectionKey: "cta",
    title: {
      de: "Bereit für deine Werkstattzeit?",
      en: "Ready for your workshop time?",
    },
    subtitle: {
      de: "Buche deinen Termin online oder kontaktiere uns direkt per WhatsApp.",
      en: "Book your appointment online or contact us directly via WhatsApp.",
    },
    description: { de: "", en: "" },
    buttonText: {
      de: "Termin buchen",
      en: "Book appointment",
    },
    buttonUrl: "",
    secondaryButtonText: {
      de: "WhatsApp",
      en: "WhatsApp",
    },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 9,
    isActive: true,
  },

  {
    sectionKey: "location",
    title: {
      de: "So findest du uns.",
      en: "How to find us.",
    },
    subtitle: {
      de: "NH KFZ-Service in Ganderkesee – gut erreichbar und praktisch gelegen.",
      en: "NH KFZ-Service in Ganderkesee — easy to reach and conveniently located.",
    },
    description: {
      de: "Nutze den Google Maps Link für deine Route oder kontaktiere uns vor deinem Termin.",
      en: "Use the Google Maps link for your route or contact us before your appointment.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 10,
    isActive: true,
  },

  {
    sectionKey: "footer",
    title: {
      de: "NH KFZ-Service",
      en: "NH KFZ-Service",
    },
    subtitle: { de: "", en: "" },
    description: {
      de: "Selbsthilfe-Werkstatt, Hebebühnen und praktische Unterstützung in Ganderkesee.",
      en: "Self-service workshop, vehicle lifts and practical support in Ganderkesee.",
    },
    buttonText: { de: "", en: "" },
    buttonUrl: "",
    secondaryButtonText: { de: "", en: "" },
    secondaryButtonUrl: "",
    image: "",
    images: [],
    order: 11,
    isActive: true,
  },
];

const servicesSeed = [
  {
    title: {
      de: "Selbsthilfe-Werkstatt",
      en: "Self-service workshop",
    },
    description: {
      de: "Miete eine Hebebühne und arbeite selbst an deinem Fahrzeug – mit professioneller Ausstattung.",
      en: "Rent a lift and work on your vehicle yourself — with professional equipment.",
    },
    features: [
      {
        de: "Hebebühne flexibel nutzen",
        en: "Use a lift flexibly",
      },
      {
        de: "Saubere Arbeitsumgebung",
        en: "Clean workspace",
      },
      {
        de: "Ideal für viele Standardarbeiten",
        en: "Ideal for many standard jobs",
      },
    ],
    image: "",
    icon: "self_service",
    order: 1,
    isActive: true,
  },

  {
    title: {
      de: "Diagnose & Prüfung",
      en: "Diagnostics & inspection",
    },
    description: {
      de: "Nutze Diagnosemöglichkeiten und prüfe wichtige Fahrzeugbereiche gezielt.",
      en: "Use diagnostic options and check important vehicle areas precisely.",
    },
    features: [
      {
        de: "Fehlersuche unterstützen",
        en: "Support troubleshooting",
      },
      {
        de: "Direkt am Fahrzeug prüfen",
        en: "Check directly on the vehicle",
      },
    ],
    image: "",
    icon: "diagnostics",
    order: 2,
    isActive: true,
  },

  {
    title: {
      de: "Ölwechsel & Wartung",
      en: "Oil change & maintenance",
    },
    description: {
      de: "Erledige Wartungsarbeiten wie Ölwechsel, Filterwechsel oder kleinere Reparaturen.",
      en: "Carry out maintenance such as oil changes, filter changes or smaller repairs.",
    },
    features: [
      {
        de: "Ölwechsel",
        en: "Oil change",
      },
      {
        de: "Filterwechsel",
        en: "Filter replacement",
      },
      {
        de: "Kleinere Wartungsarbeiten",
        en: "Small maintenance jobs",
      },
    ],
    image: "",
    icon: "oil_service",
    order: 3,
    isActive: true,
  },

  {
    title: {
      de: "Unterstützung vor Ort",
      en: "On-site support",
    },
    description: {
      de: "Bei Fragen erhältst du Hinweise zur Nutzung der Ausstattung und zum Ablauf.",
      en: "If you have questions, you receive guidance on using the equipment and the process.",
    },
    features: [
      {
        de: "Einweisung möglich",
        en: "Instruction possible",
      },
      {
        de: "Direkter Kontakt vor Ort",
        en: "Direct contact on site",
      },
    ],
    image: "",
    icon: "support_agent",
    order: 4,
    isActive: true,
  },
];

const pricingSeed = [
  {
    serviceOrder: 1,
    title: {
      de: "Hebebühne mieten",
      en: "Rent a vehicle lift",
    },
    description: {
      de: "Nutze eine Hebebühne für Arbeiten an deinem eigenen Fahrzeug.",
      en: "Use a vehicle lift for work on your own car.",
    },
    pricePrefix: "ab",
    price: 25,
    currency: "EUR",
    unit: {
      de: "Stunde",
      en: "hour",
    },
    note: {
      de: "Preis kann je nach Dauer, Fahrzeug und Nutzung variieren.",
      en: "Price may vary depending on duration, vehicle and usage.",
    },
    priceType: "from",
    customPriceText: {
      de: "",
      en: "",
    },
    isOffer: true,
    order: 1,
    isActive: true,
  },

  {
    serviceOrder: 2,
    title: {
      de: "Diagnose & Prüfung",
      en: "Diagnostics & inspection",
    },
    description: {
      de: "Prüfung und Diagnose nach Absprache und Verfügbarkeit.",
      en: "Inspection and diagnostics by arrangement and availability.",
    },
    pricePrefix: "",
    price: null,
    currency: "EUR",
    unit: {
      de: "",
      en: "",
    },
    note: {
      de: "Der genaue Aufwand hängt vom Fahrzeug und Problem ab.",
      en: "The exact effort depends on the vehicle and issue.",
    },
    priceType: "on_request",
    customPriceText: {
      de: "Preis auf Anfrage",
      en: "Price on request",
    },
    isOffer: false,
    order: 2,
    isActive: true,
  },

  {
    serviceOrder: 3,
    title: {
      de: "Ölwechsel & Wartung",
      en: "Oil change & maintenance",
    },
    description: {
      de: "Wartungsarbeiten wie Ölwechsel oder Filterwechsel nach Absprache.",
      en: "Maintenance work such as oil changes or filter replacements by arrangement.",
    },
    pricePrefix: "ab",
    price: 39,
    currency: "EUR",
    unit: {
      de: "Service",
      en: "service",
    },
    note: {
      de: "Material und Zusatzleistungen können separat berechnet werden.",
      en: "Materials and additional services may be charged separately.",
    },
    priceType: "from",
    customPriceText: {
      de: "",
      en: "",
    },
    isOffer: false,
    order: 3,
    isActive: true,
  },

  {
    serviceOrder: 4,
    title: {
      de: "Individuelle Unterstützung",
      en: "Individual support",
    },
    description: {
      de: "Technische Unterstützung oder Beratung während deiner Arbeit.",
      en: "Technical support or advice during your work.",
    },
    pricePrefix: "",
    price: null,
    currency: "EUR",
    unit: {
      de: "",
      en: "",
    },
    note: {
      de: "Nach Umfang und Verfügbarkeit.",
      en: "Depending on scope and availability.",
    },
    priceType: "custom",
    customPriceText: {
      de: "Nach Absprache",
      en: "By arrangement",
    },
    isOffer: false,
    order: 4,
    isActive: true,
  },
];

const legalSeed = [
  {
    type: "impressum",
    title: {
      de: "Impressum",
      en: "Imprint",
    },
    content: {
      de: `
<h2>Impressum</h2>

<p><strong>Angaben gemäß § 5 TMG</strong></p>

<p>
NH KFZ-Service<br />
Bergedorfer Str. 43<br />
27777 Ganderkesee<br />
Deutschland
</p>

<p>
<strong>Kontakt</strong><br />
Telefon: +49 4222 9539293<br />
E-Mail: info@nh-kfz-service.de
</p>

<p>
<strong>Vertreten durch</strong><br />
Bitte Namen des Verantwortlichen ergänzen.
</p>

<p>
<strong>Umsatzsteuer-ID</strong><br />
Bitte Umsatzsteuer-ID ergänzen, falls vorhanden.
</p>

<p>
<strong>Haftung für Inhalte</strong><br />
Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. 
Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
</p>

<p>
<strong>Haftung für Links</strong><br />
Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
Für diese fremden Inhalte übernehmen wir keine Gewähr.
</p>

<p>
<strong>Urheberrecht</strong><br />
Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
</p>
      `.trim(),

      en: `
<h2>Imprint</h2>

<p><strong>Information according to German legal requirements</strong></p>

<p>
NH KFZ-Service<br />
Bergedorfer Str. 43<br />
27777 Ganderkesee<br />
Germany
</p>

<p>
<strong>Contact</strong><br />
Phone: +49 4222 9539293<br />
Email: info@nh-kfz-service.de
</p>

<p>
<strong>Represented by</strong><br />
Please add the responsible person's name.
</p>

<p>
<strong>VAT ID</strong><br />
Please add VAT ID if applicable.
</p>

<p>
<strong>Liability for content</strong><br />
As a service provider, we are responsible for our own content on these pages according to general laws.
However, we are not obligated to monitor transmitted or stored third-party information.
</p>

<p>
<strong>Liability for links</strong><br />
Our website may contain links to external third-party websites. We have no influence over their content and cannot assume liability for it.
</p>

<p>
<strong>Copyright</strong><br />
The content and works created by the website operator are subject to German copyright law.
</p>
      `.trim(),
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
      de: `
<h2>Datenschutzerklärung</h2>

<p>
Der Schutz Ihrer persönlichen Daten ist uns wichtig. Diese Datenschutzerklärung informiert Sie darüber, welche Daten beim Besuch dieser Website verarbeitet werden.
</p>

<h3>1. Verantwortlicher</h3>
<p>
NH KFZ-Service<br />
Bergedorfer Str. 43<br />
27777 Ganderkesee<br />
Deutschland<br />
E-Mail: info@nh-kfz-service.de
</p>

<h3>2. Zugriffsdaten</h3>
<p>
Beim Besuch dieser Website können technische Daten verarbeitet werden, zum Beispiel IP-Adresse, Browsertyp, Betriebssystem, Referrer URL und Zeitpunkt des Zugriffs. Diese Daten dienen der technischen Bereitstellung und Sicherheit der Website.
</p>

<h3>3. Kontaktaufnahme</h3>
<p>
Wenn Sie uns per Telefon, E-Mail, WhatsApp oder Kontaktformular kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten zur Bearbeitung Ihrer Anfrage.
</p>

<h3>4. Terminbuchung über eTermin</h3>
<p>
Für Terminbuchungen kann ein externer Dienst wie eTermin verwendet werden. Beim Klick auf den Buchungslink verlassen Sie unsere Website. Für die Datenverarbeitung auf der externen Plattform gelten die Datenschutzbestimmungen des jeweiligen Anbieters.
</p>

<h3>5. Google Maps</h3>
<p>
Diese Website kann Google Maps einbinden, um den Standort darzustellen. Google Maps wird erst geladen, wenn Sie der Nutzung externer Medien bzw. entsprechender Cookies zustimmen.
</p>

<h3>6. Cookiebot</h3>
<p>
Diese Website kann Cookiebot verwenden, um Cookie-Einwilligungen zu verwalten. Über die Cookie-Einstellungen können Sie Ihre Einwilligung jederzeit ändern.
</p>

<h3>7. Cookies</h3>
<p>
Es können technisch notwendige Cookies sowie optionale Cookies für externe Medien oder Analysefunktionen verwendet werden. Optionale Cookies werden nur nach Ihrer Einwilligung geladen.
</p>

<h3>8. Ihre Rechte</h3>
<p>
Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten.
</p>

<h3>9. Aktualität</h3>
<p>
Diese Datenschutzerklärung kann angepasst werden, wenn sich technische oder rechtliche Anforderungen ändern.
</p>
      `.trim(),

      en: `
<h2>Privacy Policy</h2>

<p>
Protecting your personal data is important to us. This privacy policy explains which data may be processed when you visit this website.
</p>

<h3>1. Controller</h3>
<p>
NH KFZ-Service<br />
Bergedorfer Str. 43<br />
27777 Ganderkesee<br />
Germany<br />
Email: info@nh-kfz-service.de
</p>

<h3>2. Access data</h3>
<p>
When visiting this website, technical data may be processed, such as IP address, browser type, operating system, referrer URL and access time. This data is used for technical operation and website security.
</p>

<h3>3. Contact</h3>
<p>
If you contact us by phone, email, WhatsApp or contact form, we process the data you provide in order to handle your request.
</p>

<h3>4. Booking via eTermin</h3>
<p>
Appointment booking may be handled through an external service such as eTermin. When clicking the booking link, you leave our website. Data processing on the external platform is subject to the privacy policy of the respective provider.
</p>

<h3>5. Google Maps</h3>
<p>
This website may embed Google Maps to display the location. Google Maps is loaded only after you consent to external media or the relevant cookies.
</p>

<h3>6. Cookiebot</h3>
<p>
This website may use Cookiebot to manage cookie consent. You can change your consent at any time through the cookie settings.
</p>

<h3>7. Cookies</h3>
<p>
Technically necessary cookies and optional cookies for external media or analytics may be used. Optional cookies are loaded only after your consent.
</p>

<h3>8. Your rights</h3>
<p>
You have the right to access, correct, delete, restrict processing, data portability and object to the processing of your personal data.
</p>

<h3>9. Updates</h3>
<p>
This privacy policy may be updated if technical or legal requirements change.
</p>
      `.trim(),
    },
    isActive: true,
  },
];

const connectDB = async () => {
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
};

const seedSettings = async () => {
  await Settings.findOneAndUpdate({}, settingsSeed, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });

  console.log("Settings seeded");
};

const seedSections = async () => {
  for (const section of sectionsSeed) {
    await Section.findOneAndUpdate(
      { sectionKey: section.sectionKey },
      section,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );
  }

  console.log("Sections seeded");
};

const seedServices = async () => {
  const serviceDocs = [];

  for (const service of servicesSeed) {
    const doc = await Service.findOneAndUpdate(
      {
        "title.de": service.title.de,
      },
      service,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );

    serviceDocs.push(doc);
  }

  console.log("Services seeded");

  return serviceDocs;
};

const seedPricing = async (serviceDocs = []) => {
  const servicesByOrder = new Map();

  for (const service of serviceDocs) {
    servicesByOrder.set(Number(service.order), service);
  }

  for (const item of pricingSeed) {
    const relatedService = servicesByOrder.get(Number(item.serviceOrder));

    const payload = {
      serviceId: relatedService?._id || null,
      title: item.title,
      description: item.description,
      pricePrefix: item.pricePrefix,
      price: item.price,
      currency: item.currency,
      unit: item.unit,
      note: item.note,
      priceType: item.priceType,
      customPriceText: item.customPriceText,
      isOffer: item.isOffer,
      order: item.order,
      isActive: item.isActive,
    };

    await Pricing.findOneAndUpdate(
      {
        "title.de": item.title.de,
      },
      payload,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );
  }

  console.log("Pricing seeded");
};

const seedLegal = async () => {
  for (const legal of legalSeed) {
    await Legal.findOneAndUpdate(
      {
        type: legal.type,
      },
      legal,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );
  }

  console.log("Legal pages seeded");
};

const runSeed = async () => {
  try {
    await connectDB();

    await seedSettings();
    await seedSections();

    const serviceDocs = await seedServices();

    await seedPricing(serviceDocs);
    await seedLegal();

    console.log("Full seed completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed");
    console.error(error);
    process.exit(1);
  }
};

runSeed();