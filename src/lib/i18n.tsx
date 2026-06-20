import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "de" | "en" | "fr";

const translations = {
  // ── Global ──
  appName: { de: "Altersvorsorge", en: "Pension Plan", fr: "Plan de Retraite" },
  next: { de: "Weiter", en: "Next", fr: "Suivant" },
  back: { de: "Zurück", en: "Back", fr: "Retour" },
  submit: { de: "Absenden", en: "Submit", fr: "Soumettre" },
  required: { de: "Pflichtfeld", en: "Required", fr: "Obligatoire" },
  yes: { de: "Ja", en: "Yes", fr: "Oui" },
  no: { de: "Nein", en: "No", fr: "Non" },
  select: { de: "Bitte wählen", en: "Please select", fr: "Veuillez choisir" },
  perMonth: { de: "/ Monat", en: "/ month", fr: "/ mois" },
  currency: { de: "€", en: "€", fr: "€" },

  // ── Step titles ──
  stepLanguage: { de: "Sprache", en: "Language", fr: "Langue" },
  stepPersonal: { de: "Persönliche Daten", en: "Personal Information", fr: "Informations personnelles" },
  stepEmployment: { de: "Beruf & Einkommen", en: "Employment & Income", fr: "Emploi & Revenus" },
  stepPension: { de: "Aktuelle Vorsorge", en: "Current Pension", fr: "Retraite actuelle" },
  stepGoals: { de: "Vorsorge-Ziele", en: "Pension Goals", fr: "Objectifs retraite" },
  stepRecommendation: { de: "Empfehlungen", en: "Recommendations", fr: "Recommandations" },
  stepPayment: { de: "Zahlungsdaten", en: "Payment Details", fr: "Paiement" },
  stepContract: { de: "Vertrag", en: "Contract", fr: "Contrat" },
  stepConfirmation: { de: "Bestätigung", en: "Confirmation", fr: "Confirmation" },

  // ── Language selection ──
  langTitle: { de: "Sprache wählen", en: "Choose your language", fr: "Choisissez votre langue" },
  langSubtitle: {
    de: "Wählen Sie Ihre bevorzugte Sprache für die Beratung",
    en: "Select your preferred language for the consultation",
    fr: "Sélectionnez votre langue préférée pour la consultation",
  },

  // ── Personal info ──
  salutation: { de: "Anrede", en: "Salutation", fr: "Civilité" },
  mr: { de: "Herr", en: "Mr.", fr: "M." },
  mrs: { de: "Frau", en: "Mrs.", fr: "Mme" },
  diverse: { de: "Divers", en: "Other", fr: "Autre" },
  firstName: { de: "Vorname", en: "First name", fr: "Prénom" },
  lastName: { de: "Nachname", en: "Last name", fr: "Nom" },
  dateOfBirth: { de: "Geburtsdatum", en: "Date of birth", fr: "Date de naissance" },
  nationality: { de: "Staatsangehörigkeit", en: "Nationality", fr: "Nationalité" },
  maritalStatus: { de: "Familienstand", en: "Marital status", fr: "Situation familiale" },
  single: { de: "Ledig", en: "Single", fr: "Célibataire" },
  married: { de: "Verheiratet", en: "Married", fr: "Marié(e)" },
  divorced: { de: "Geschieden", en: "Divorced", fr: "Divorcé(e)" },
  widowed: { de: "Verwitwet", en: "Widowed", fr: "Veuf/Veuve" },
  children: { de: "Anzahl Kinder", en: "Number of children", fr: "Nombre d'enfants" },
  email: { de: "E-Mail-Adresse", en: "Email address", fr: "Adresse e-mail" },
  phone: { de: "Telefonnummer", en: "Phone number", fr: "Numéro de téléphone" },
  street: { de: "Straße & Hausnummer", en: "Street & number", fr: "Rue & numéro" },
  postalCode: { de: "Postleitzahl", en: "Postal code", fr: "Code postal" },
  city: { de: "Stadt", en: "City", fr: "Ville" },

  // ── Employment ──
  employmentStatus: { de: "Beschäftigungsstatus", en: "Employment status", fr: "Statut professionnel" },
  employed: { de: "Angestellt", en: "Employed", fr: "Salarié(e)" },
  selfEmployed: { de: "Selbständig", en: "Self-employed", fr: "Indépendant(e)" },
  civilServant: { de: "Beamter/Beamtin", en: "Civil servant", fr: "Fonctionnaire" },
  student: { de: "Student/in", en: "Student", fr: "Étudiant(e)" },
  retired: { de: "Rentner/in", en: "Retired", fr: "Retraité(e)" },
  unemployed: { de: "Arbeitslos", en: "Unemployed", fr: "Sans emploi" },
  occupation: { de: "Beruf", en: "Occupation", fr: "Profession" },
  employer: { de: "Arbeitgeber", en: "Employer", fr: "Employeur" },
  grossIncome: { de: "Brutto-Jahreseinkommen (€)", en: "Gross annual income (€)", fr: "Revenu annuel brut (€)" },
  netIncome: { de: "Netto-Monatseinkommen (€)", en: "Net monthly income (€)", fr: "Revenu mensuel net (€)" },
  employedSince: { de: "Beschäftigt seit", en: "Employed since", fr: "En poste depuis" },

  // ── Current pension ──
  pensionSitTitle: {
    de: "Ihre aktuelle Vorsorge-Situation",
    en: "Your current pension situation",
    fr: "Votre situation de retraite actuelle",
  },
  statutoryPension: { de: "Gesetzliche Rentenversicherung", en: "Statutory pension insurance", fr: "Assurance retraite légale" },
  statutoryAmount: { de: "Erwartete monatliche Rente (€)", en: "Expected monthly pension (€)", fr: "Pension mensuelle attendue (€)" },
  companyPension: { de: "Betriebliche Altersvorsorge (bAV)", en: "Company pension (bAV)", fr: "Retraite d'entreprise (bAV)" },
  companyContribution: { de: "Monatlicher Beitrag (€)", en: "Monthly contribution (€)", fr: "Cotisation mensuelle (€)" },
  ripiester: { de: "Riester-Rente", en: "Riester pension", fr: "Retraite Riester" },
  ruerup: { de: "Rürup-Rente (Basisrente)", en: "Rürup pension (basic pension)", fr: "Retraite Rürup (pension de base)" },
  privatePension: { de: "Private Rentenversicherung", en: "Private pension insurance", fr: "Assurance retraite privée" },
  otherSavings: { de: "Sonstige Ersparnisse (€)", en: "Other savings (€)", fr: "Autres épargnes (€)" },
  monthlyBudget: { de: "Monatliches Budget für Altersvorsorge (€)", en: "Monthly pension budget (€)", fr: "Budget mensuel retraite (€)" },

  // ── Goals ──
  retirementAge: { de: "Gewünschtes Rentenalter", en: "Desired retirement age", fr: "Âge de départ souhaité" },
  targetPension: { de: "Gewünschte monatliche Rente (€)", en: "Desired monthly pension (€)", fr: "Pension mensuelle souhaitée (€)" },
  riskTolerance: { de: "Risikoneigung", en: "Risk tolerance", fr: "Tolérance au risque" },
  conservative: { de: "Konservativ — Sicherheit geht vor", en: "Conservative — Safety first", fr: "Conservateur — Sécurité d'abord" },
  balanced: { de: "Ausgewogen — Balance aus Sicherheit und Rendite", en: "Balanced — Mix of safety and returns", fr: "Équilibré — Mélange sécurité et rendement" },
  growth: { de: "Wachstumsorientiert — Höhere Rendite, mehr Risiko", en: "Growth — Higher returns, more risk", fr: "Croissance — Rendements élevés, plus de risque" },
  esgPreference: { de: "Nachhaltige Geldanlage (ESG)", en: "Sustainable investment (ESG)", fr: "Investissement durable (ESG)" },
  esgDesc: { de: "Bevorzugen Sie nachhaltige, soziale und umweltfreundliche Investments?", en: "Do you prefer sustainable, social, and environmentally friendly investments?", fr: "Préférez-vous des investissements durables, sociaux et respectueux de l'environnement?" },
  priority: { de: "Was ist Ihnen am wichtigsten?", en: "What matters most to you?", fr: "Qu'est-ce qui compte le plus pour vous?" },
  prioTax: { de: "Steuervorteile", en: "Tax benefits", fr: "Avantages fiscaux" },
  prioFlex: { de: "Flexibilität", en: "Flexibility", fr: "Flexibilité" },
  prioGuarantee: { de: "Garantierte Rente", en: "Guaranteed pension", fr: "Pension garantie" },
  prioReturns: { de: "Hohe Rendite", en: "High returns", fr: "Rendements élevés" },

  // ── Recommendations ──
  recTitle: { de: "Unsere Empfehlungen für Sie", en: "Our recommendations for you", fr: "Nos recommandations pour vous" },
  recSubtitle: {
    de: "Basierend auf Ihrem Profil empfehlen wir folgende Produkte:",
    en: "Based on your profile, we recommend the following products:",
    fr: "En fonction de votre profil, nous recommandons les produits suivants:",
  },
  monthlyFrom: { de: "Ab", en: "From", fr: "À partir de" },
  taxBenefit: { de: "Steuervorteil", en: "Tax benefit", fr: "Avantage fiscal" },
  guaranteed: { de: "Garantiert", en: "Guaranteed", fr: "Garanti" },
  flexible: { de: "Flexibel", en: "Flexible", fr: "Flexible" },
  selectProduct: { de: "Produkt auswählen", en: "Select product", fr: "Choisir ce produit" },
  selected: { de: "Ausgewählt ✓", en: "Selected ✓", fr: "Sélectionné ✓" },
  expectedReturn: { de: "Erwartete Rendite", en: "Expected return", fr: "Rendement attendu" },
  bestMatch: { de: "Beste Empfehlung", en: "Best match", fr: "Meilleure recommandation" },

  // ── Payment ──
  paymentTitle: { de: "Zahlungsinformationen", en: "Payment Information", fr: "Informations de paiement" },
  accountHolder: { de: "Kontoinhaber", en: "Account holder", fr: "Titulaire du compte" },
  iban: { de: "IBAN", en: "IBAN", fr: "IBAN" },
  bic: { de: "BIC / SWIFT", en: "BIC / SWIFT", fr: "BIC / SWIFT" },
  paymentFrequency: { de: "Zahlungsrhythmus", en: "Payment frequency", fr: "Fréquence de paiement" },
  monthly: { de: "Monatlich", en: "Monthly", fr: "Mensuel" },
  quarterly: { de: "Vierteljährlich", en: "Quarterly", fr: "Trimestriel" },
  annually: { de: "Jährlich", en: "Annually", fr: "Annuel" },
  contributionAmount: { de: "Beitragshöhe (€)", en: "Contribution amount (€)", fr: "Montant de la cotisation (€)" },
  sepaMandate: {
    de: "Ich ermächtige den Anbieter, Zahlungen von meinem Konto mittels SEPA-Lastschrift einzuziehen.",
    en: "I authorize the provider to collect payments from my account by SEPA direct debit.",
    fr: "J'autorise le fournisseur à prélever les paiements sur mon compte par prélèvement SEPA.",
  },

  // ── Contract ──
  contractTitle: { de: "Vertragsübersicht", en: "Contract Overview", fr: "Aperçu du contrat" },
  contractSubtitle: {
    de: "Bitte prüfen Sie Ihre Angaben und bestätigen Sie den Vertrag.",
    en: "Please review your details and confirm the contract.",
    fr: "Veuillez vérifier vos informations et confirmer le contrat.",
  },
  personalData: { de: "Persönliche Daten", en: "Personal Data", fr: "Données personnelles" },
  employmentData: { de: "Berufliche Daten", en: "Employment Data", fr: "Données professionnelles" },
  productData: { de: "Gewähltes Produkt", en: "Selected Product", fr: "Produit choisi" },
  paymentData: { de: "Zahlungsdaten", en: "Payment Data", fr: "Données de paiement" },
  termsAccept: {
    de: "Ich akzeptiere die Allgemeinen Geschäftsbedingungen und habe die Datenschutzerklärung gelesen.",
    en: "I accept the Terms and Conditions and have read the Privacy Policy.",
    fr: "J'accepte les Conditions Générales et j'ai lu la Politique de Confidentialité.",
  },
  withdrawalRight: {
    de: "Ich bin über mein 30-tägiges Widerrufsrecht informiert worden.",
    en: "I have been informed of my 30-day right of withdrawal.",
    fr: "J'ai été informé(e) de mon droit de rétractation de 30 jours.",
  },
  signContract: { de: "Vertrag unterschreiben", en: "Sign contract", fr: "Signer le contrat" },
  signature: { de: "Digitale Unterschrift", en: "Digital signature", fr: "Signature numérique" },
  signPlaceholder: { de: "Vollständiger Name zur Bestätigung", en: "Full name to confirm", fr: "Nom complet pour confirmer" },

  // ── Confirmation ──
  confirmTitle: { de: "Vielen Dank!", en: "Thank you!", fr: "Merci!" },
  confirmSubtitle: {
    de: "Ihr Antrag wurde erfolgreich eingereicht.",
    en: "Your application has been successfully submitted.",
    fr: "Votre demande a été soumise avec succès.",
  },
  confirmRef: { de: "Ihre Vertragsnummer", en: "Your contract number", fr: "Votre numéro de contrat" },
  confirmNext: { de: "Nächste Schritte", en: "Next steps", fr: "Prochaines étapes" },
  confirmStep1: {
    de: "Sie erhalten in Kürze eine Bestätigungs-E-Mail.",
    en: "You will receive a confirmation email shortly.",
    fr: "Vous recevrez un e-mail de confirmation sous peu.",
  },
  confirmStep2: {
    de: "Unsere Berater prüfen Ihren Antrag innerhalb von 2 Werktagen.",
    en: "Our advisors will review your application within 2 business days.",
    fr: "Nos conseillers examineront votre demande dans les 2 jours ouvrables.",
  },
  confirmStep3: {
    de: "Sie werden über den Status Ihres Antrags per E-Mail informiert.",
    en: "You will be notified about your application status via email.",
    fr: "Vous serez informé(e) du statut de votre demande par e-mail.",
  },
  downloadContract: { de: "Vertrag herunterladen (PDF)", en: "Download contract (PDF)", fr: "Télécharger le contrat (PDF)" },
  startNew: { de: "Neue Beratung starten", en: "Start new consultation", fr: "Nouvelle consultation" },

  // ── Products ──
  ripiesterName: { de: "Riester-Rente", en: "Riester Pension", fr: "Retraite Riester" },
  ripiesterDesc: {
    de: "Staatlich geförderte Altersvorsorge mit Zulagen und Steuervorteilen. Ideal für Angestellte und Familien.",
    en: "State-subsidized pension with allowances and tax benefits. Ideal for employees and families.",
    fr: "Retraite subventionnée par l'État avec allocations et avantages fiscaux. Idéale pour les salariés et les familles.",
  },
  ruerupName: { de: "Rürup-Rente (Basisrente)", en: "Rürup Pension (Basic Pension)", fr: "Retraite Rürup (Pension de base)" },
  ruerupDesc: {
    de: "Steuerlich attraktive Basisrente, besonders vorteilhaft für Selbständige und Gutverdiener.",
    en: "Tax-attractive basic pension, particularly advantageous for the self-employed and high earners.",
    fr: "Pension de base fiscalement attractive, particulièrement avantageuse pour les indépendants et les hauts revenus.",
  },
  bavName: { de: "Betriebliche Altersvorsorge (bAV)", en: "Company Pension (bAV)", fr: "Retraite d'entreprise (bAV)" },
  bavDesc: {
    de: "Arbeitgeberunterstützte Vorsorge mit Steuer- und Sozialversicherungsvorteilen durch Entgeltumwandlung.",
    en: "Employer-supported pension with tax and social insurance benefits through salary conversion.",
    fr: "Retraite soutenue par l'employeur avec avantages fiscaux et sociaux par conversion salariale.",
  },
  privateName: { de: "Private Rentenversicherung", en: "Private Pension Insurance", fr: "Assurance retraite privée" },
  privateDesc: {
    de: "Flexible private Vorsorge mit garantierter Rente und optionaler Kapitalentnahme.",
    en: "Flexible private pension with guaranteed annuity and optional capital withdrawal.",
    fr: "Retraite privée flexible avec rente garantie et retrait de capital optionnel.",
  },
  fondsName: { de: "Fondsgebundene Rentenversicherung", en: "Unit-Linked Pension Insurance", fr: "Assurance retraite en unités de compte" },
  fondsDesc: {
    de: "Renditestarke Vorsorge durch Investmentfonds — ideal für wachstumsorientierte Anleger.",
    en: "High-return pension through investment funds — ideal for growth-oriented investors.",
    fr: "Retraite à rendement élevé via des fonds d'investissement — idéale pour les investisseurs orientés croissance.",
  },
} as const;

type TranslationKey = keyof typeof translations;

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("de");

  const t = (key: TranslationKey): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] || entry.de || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
