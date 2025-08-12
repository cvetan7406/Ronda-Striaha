"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "bg" | "el"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  bg: {
    // Navigation
    "nav.home": "Начало",
    "nav.about": "За нас",
    "nav.education": "Образование",
    "nav.activities": "Извънкласни дейности",
    "nav.news": "Новини и събития",
    "nav.gallery": "Галерия",
    "nav.enrollment": "Записване",
    "nav.contact": "Контакти",

    // Hero Section
    "hero.welcome": "Добре дошли в българското училище „Родна стряха“ в Кипър!",
    "hero.subtitle": "Тук пазим българския език, култура и дух – с любов, търпение и вдъхновение.",
    "hero.learnMore": "Научете повече",
    "hero.enroll": "Запишете детето си",
    "hero.gallery": "Разгледайте галерията",

    // Quick Info
    "quickInfo.title": "Бързи факти",
    "quickInfo.founded": "Основано",
    "quickInfo.students": "Ученици",
    "quickInfo.teachers": "Учители",
    "quickInfo.years": "Години опит",

    // Mission
    "mission.title": "Нашата мисия",
    "mission.description":
      "Вече десет години градим опит и доверие в преподаването на български език – както като първи, така и като чужд език. Нашата цел е не само да обучаваме, но и да предаваме любов към българската култура, история и традиции.",

    // About
    "about.title": "За нас",
    "about.description":
      "Училище „Родна стряха“ е основано през 2004 г. с мисията да запази българския език и културната идентичност сред нашите деца в Кипър. Днес сме най-голямото българско училище на острова и гордо издигаме знамето на знанието, традицията и духовността.",
    "about.history": "История на училището",
    "about.team": "Нашият екип",

    // Education
    "education.title": "Образование",
    "education.description":
      "В „Родна стряха“ образованието съчетава традиционни и модерни методи. Работим с грижа за всяко дете – и най-важното: с любов.",
    "education.preschool": "Предучилищна възраст",
    "education.primary": "Начално образование",
    "education.secondary": "Основно образование",

    // Contact
    "contact.title": "Контакти",
    "contact.address": "Адрес",
    "contact.phone": "Телефон",
    "contact.email": "Имейл",
    "contact.form.title": "Свържете се с нас",
    "contact.form.name": "Име",
    "contact.form.email": "Имейл",
    "contact.form.subject": "Тема",
    "contact.form.message": "Съобщение",
    "contact.form.send": "Изпрати",

    // Enrollment
    "enrollment.title": "Записване",
    "enrollment.description":
      "Искате ли детето ви да учи на български, дори далеч от родината? В „Родна стряха“ то ще бъде посрещнато със знания, топлота и грижа.",
    "enrollment.form.title": "Формуляр за записване",
    "enrollment.form.childName": "Име на детето",
    "enrollment.form.childAge": "Възраст на детето",
    "enrollment.form.parentName": "Име на родителя",
    "enrollment.form.parentEmail": "Имейл на родителя",
    "enrollment.form.parentPhone": "Телефон на родителя",
    "enrollment.form.submit": "Изпрати заявка",

    // News
    "news.title": "Новини и събития",
    "news.readMore": "Прочетете повече",
    "news.latest": "Последни новини",

    // Gallery
    "gallery.title": "Галерия",
    "gallery.firstDay": "Първи учебен ден",
    "gallery.christmas": "Коледно тържество",
    "gallery.awakening": "Ден на народните будители",
    "gallery.easter": "Великденски работилници",

    // Events
    "events.title": "Предстоящи събития",
    "events.subscribe": "Абонирайте се за новини",

    // Footer
    "footer.rights": "Всички права запазени",
  },
  el: {
    // Navigation
    "nav.home": "Αρχική",
    "nav.about": "Σχετικά με εμάς",
    "nav.education": "Εκπαίδευση",
    "nav.activities": "Εξωσχολικές δραστηριότητες",
    "nav.news": "Νέα και εκδηλώσεις",
    "nav.gallery": "Γκαλερί",
    "nav.enrollment": "Εγγραφή",
    "nav.contact": "Επικοινωνία",

    // Hero Section
    "hero.welcome": "Καλώς ήρθατε στο βουλγαρικό σχολείο «Rodna Striha» στην Κύπρο!",
    "hero.subtitle": "Εδώ διατηρούμε τη βουλγαρική γλώσσα, πολιτισμό και πνεύμα – με αγάπη, υπομονή και έμπνευση.",
    "hero.learnMore": "Μάθετε περισσότερα",
    "hero.enroll": "Εγγράψτε το παιδί σας",
    "hero.gallery": "Δείτε τη γκαλερί",

    // Quick Info
    "quickInfo.title": "Γρήγορα στοιχεία",
    "quickInfo.founded": "Ιδρύθηκε",
    "quickInfo.students": "Μαθητές",
    "quickInfo.teachers": "Δάσκαλοι",
    "quickInfo.years": "Χρόνια εμπειρίας",

    // Mission
    "mission.title": "Η αποστολή μας",
    "mission.description":
      "Εδώ και δέκα χρόνια χτίζουμε εμπειρία και εμπιστοσύνη στη διδασκαλία της βουλγαρικής γλώσσας – τόσο ως μητρική όσο και ως ξένη γλώσσα. Στόχος μας είναι όχι μόνο να διδάσκουμε, αλλά και να μεταδίδουμε την αγάπη για τον βουλγαρικό πολιτισμό, την ιστορία και τις παραδόσεις.",

    // About
    "about.title": "Σχετικά με εμάς",
    "about.description":
      "Το σχολείο «Rodna Striha» ιδρύθηκε το 2004 με την αποστολή να διατηρήσει τη βουλγαρική γλώσσα και την πολιτιστική ταυτότητα μεταξύ των παιδιών μας στην Κύπρο. Σήμερα είμαστε το μεγαλύτερο βουλγαρικό σχολείο στο νησί και υψώνουμε με περηφάνια τη σημαία της γνώσης, της παράδοσης και της πνευματικότητας.",
    "about.history": "Ιστορία του σχολείου",
    "about.team": "Η ομάδα μας",

    // Education
    "education.title": "Εκπαίδευση",
    "education.description":
      "Στο «Rodna Striha» η εκπαίδευση συνδυάζει παραδοσιακές και σύγχρονες μεθόδους. Εργαζόμαστε με φροντίδα για κάθε παιδί – και το πιο σημαντικό: με αγάπη.",
    "education.preschool": "Προσχολική ηλικία",
    "education.primary": "Πρωτοβάθμια εκπαίδευση",
    "education.secondary": "Δευτεροβάθμια εκπαίδευση",

    // Contact
    "contact.title": "Επικοινωνία",
    "contact.address": "Διεύθυνση",
    "contact.phone": "Τηλέφωνο",
    "contact.email": "Email",
    "contact.form.title": "Επικοινωνήστε μαζί μας",
    "contact.form.name": "Όνομα",
    "contact.form.email": "Email",
    "contact.form.subject": "Θέμα",
    "contact.form.message": "Μήνυμα",
    "contact.form.send": "Αποστολή",

    // Enrollment
    "enrollment.title": "Εγγραφή",
    "enrollment.description":
      "Θέλετε το παιδί σας να μάθει βουλγαρικά, ακόμα και μακριά από την πατρίδα; Στο «Rodna Striha» θα υποδεχτεί με γνώσεις, ζεστασιά και φροντίδα.",
    "enrollment.form.title": "Φόρμα εγγραφής",
    "enrollment.form.childName": "Όνομα παιδιού",
    "enrollment.form.childAge": "Ηλικία παιδιού",
    "enrollment.form.parentName": "Όνομα γονέα",
    "enrollment.form.parentEmail": "Email γονέα",
    "enrollment.form.parentPhone": "Τηλέφωνο γονέα",
    "enrollment.form.submit": "Υποβολή αίτησης",

    // News
    "news.title": "Νέα και εκδηλώσεις",
    "news.readMore": "Διαβάστε περισσότερα",
    "news.latest": "Τελευταία νέα",

    // Gallery
    "gallery.title": "Γκαλερί",
    "gallery.firstDay": "Πρώτη μέρα σχολείου",
    "gallery.christmas": "Χριστουγεννιάτικη γιορτή",
    "gallery.awakening": "Ημέρα των εθνικών αφυπνιστών",
    "gallery.easter": "Πασχαλινά εργαστήρια",

    // Events
    "events.title": "Επερχόμενες εκδηλώσεις",
    "events.subscribe": "Εγγραφείτε για ενημερώσεις",

    // Footer
    "footer.rights": "Όλα τα δικαιώματα διατηρούνται",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("bg")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
