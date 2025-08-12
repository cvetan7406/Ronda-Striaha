"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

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

    // School Info
    "school.name": 'Българско училище „Родна стряха"',
    "school.location": "Арадиппу, Атиену и Ксилофагу, Кипър",
    "school.founded": "Дата на основаване: 3 октомври 2015 г.",
    "school.director": "Създател и директор: Калина Панчева",

    // Mission
    "mission.title": "Нашата мисия",
    "mission.text":
      "Вече десет години градим опит и доверие в преподаването на български език – както като първи, така и като чужд език. Нашата цел е не само да обучаваме, но и да предаваме любов към българската култура, история и традиции.",

    // Students
    "students.title": "Нашите ученици",
    "students.text":
      "През годините стотици деца от български семейства и смесени бракове са преминали през нашето училище. В игри и забавления те усвояват не само езика, но и:",
    "students.dances": "български народни танци",
    "students.traditions": "обичаи и традиции",
    "students.history": "история и география на България",

    // Education
    "education.title": "Образователни постижения",
    "education.preparation": "От учебната 2018/2019 г. предлагаме подготовка за кандидат-студенти.",
    "education.exam":
      "През 2019 г. станахме едно от първите неделни училища в чужбина, провеждащи изпит за ниво B2 по български език – съвместно с Департамента за езиково обучение на Софийски университет.",
    "education.curriculum":
      "Работим по актуалния учебен план на МОН и с одобрени учебници, което улеснява учениците, които се завръщат в България.",

    // Training
    "training.title": "Обучение и подкрепа",
    "training.methods":
      "Интерактивни уроци и иновативни методи, съчетани с усмихнат и квалифициран персонал, за да постигнем оптимален баланс и отлични резултати.",
    "training.groups": "Малки групи и индивидуален подход към всеки ученик.",
    "training.ages": "Детски групи от 4-годишна възраст, обучение до 12. клас и подготовка на кандидат-студенти.",
    "training.remote": "Възможност за дистанционно обучение за ученици от по-отдалечени райони.",

    // Events
    "events.title": "Празници и инициативи",
    "events.survachki": "Работилница за сурвачки",
    "events.christmas": "Коледен празник",
    "events.martenitsa": "Първомартенска и Великденска работилница",
    "events.literacy": "Ден на славянската писменост и култура",
    "events.national": "Отбелязване на национални празници",
    "events.trips": 'Обучителни маршрути в България по програми на МОН и „Еразъм+"',

    // Partnerships
    "partnerships.title": "Партньорства и подкрепа",
    "partnerships.ministry": "Министерство на образованието и науката на РБ",
    "partnerships.association": "Асоциацията на българските училища в чужбина",
    "partnerships.universities": "и още над 20 университета, участващи в наши инициативи",

    // Legal
    "legal.title": "Правна основа",
    "legal.text": "Училището работи по Постановление № 90 на Министерски съвет на Република България.",

    // Common
    "learn.more": "Научи повече",
    "enroll.child": "Запиши детето си",
    "view.gallery": "Виж галерията",
    "contact.us": "Свържи се с нас",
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

    // School Info
    "school.name": 'Βουλγαρικό Σχολείο "Rodna Striha"',
    "school.location": "Αραδίππου, Αθηένου και Ξυλοφάγου, Κύπρος",
    "school.founded": "Ημερομηνία ίδρυσης: 3 Οκτωβρίου 2015",
    "school.director": "Ιδρυτής και διευθυντής: Καλίνα Πάντσεβα",

    // Mission
    "mission.title": "Η αποστολή μας",
    "mission.text":
      "Εδώ και δέκα χρόνια χτίζουμε εμπειρία και εμπιστοσύνη στη διδασκαλία της βουλγαρικής γλώσσας - τόσο ως μητρική όσο και ως ξένη γλώσσα. Στόχος μας δεν είναι μόνο να διδάσκουμε, αλλά και να μεταδίδουμε την αγάπη για τον βουλγαρικό πολιτισμό, την ιστορία και τις παραδόσεις.",

    // Students
    "students.title": "Οι μαθητές μας",
    "students.text":
      "Με τα χρόνια εκατοντάδες παιδιά από βουλγαρικές οικογένειες και μικτούς γάμους έχουν περάσει από το σχολείο μας. Μέσα από παιχνίδια και διασκέδαση μαθαίνουν όχι μόνο τη γλώσσα, αλλά και:",
    "students.dances": "βουλγαρικούς λαϊκούς χορούς",
    "students.traditions": "έθιμα και παραδόσεις",
    "students.history": "ιστορία και γεωγραφία της Βουλγαρίας",

    // Education
    "education.title": "Εκπαιδευτικά επιτεύγματα",
    "education.preparation": "Από το ακαδημαϊκό έτος 2018/2019 προσφέρουμε προετοιμασία για υποψήφιους φοιτητές.",
    "education.exam":
      "Το 2019 γίναμε ένα από τα πρώτα κυριακάτικα σχολεία στο εξωτερικό που διεξάγει εξετάσεις επιπέδου B2 στη βουλγαρική γλώσσα - σε συνεργασία με το Τμήμα Γλωσσικής Εκπαίδευσης του Πανεπιστημίου της Σόφιας.",
    "education.curriculum":
      "Εργαζόμαστε με το τρέχον αναλυτικό πρόγραμμα του Υπουργείου Παιδείας και με εγκεκριμένα εγχειρίδια, κάτι που διευκολύνει τους μαθητές που επιστρέφουν στη Βουλγαρία.",

    // Training
    "training.title": "Εκπαίδευση και υποστήριξη",
    "training.methods":
      "Διαδραστικά μαθήματα και καινοτόμες μέθοδοι, σε συνδυασμό με χαμογελαστό και καταρτισμένο προσωπικό, για να επιτύχουμε βέλτιστη ισορροπία και εξαιρετικά αποτελέσματα.",
    "training.groups": "Μικρές ομάδες και ατομική προσέγγιση σε κάθε μαθητή.",
    "training.ages": "Παιδικές ομάδες από 4 ετών, εκπαίδευση έως την 12η τάξη και προετοιμασία υποψήφιων φοιτητών.",
    "training.remote": "Δυνατότητα εξ αποστάσεως εκπαίδευσης για μαθητές από πιο απομακρυσμένες περιοχές.",

    // Events
    "events.title": "Γιορτές και πρωτοβουλίες",
    "events.survachki": "Εργαστήριο για survachki",
    "events.christmas": "Χριστουγεννιάτικη γιορτή",
    "events.martenitsa": "Εργαστήριο Μαρτίου και Πάσχα",
    "events.literacy": "Ημέρα Σλαβικής Γραμματείας και Πολιτισμού",
    "events.national": "Εορτασμός εθνικών εορτών",
    "events.trips": 'Εκπαιδευτικές διαδρομές στη Βουλγαρία μέσω προγραμμάτων του Υπουργείου Παιδείας και "Erasmus+"',

    // Partnerships
    "partnerships.title": "Συνεργασίες και υποστήριξη",
    "partnerships.ministry": "Υπουργείο Παιδείας και Επιστημών της Βουλγαρίας",
    "partnerships.association": "Σύνδεσμος Βουλγαρικών Σχολείων στο Εξωτερικό",
    "partnerships.universities": "και άλλα πάνω από 20 πανεπιστήμια που συμμετέχουν στις πρωτοβουλίες μας",

    // Legal
    "legal.title": "Νομική βάση",
    "legal.text":
      "Το σχολείο λειτουργεί σύμφωνα με το Διάταγμα αρ. 90 του Υπουργικού Συμβουλίου της Δημοκρατίας της Βουλγαρίας.",

    // Common
    "learn.more": "Μάθετε περισσότερα",
    "enroll.child": "Εγγράψτε το παιδί σας",
    "view.gallery": "Δείτε τη γκαλερί",
    "contact.us": "Επικοινωνήστε μαζί μας",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("bg")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "bg" || saved === "el")) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
