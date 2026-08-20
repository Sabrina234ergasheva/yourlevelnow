const lessons = [
  // ============ GRAMMAR LESSONS ============
  {
    id: "les-g-b1-1",
    skill: "grammar",
    level: "B1",
    title: "Present Perfect vs Past Simple",
    type: "theory_practice",
    typeLabel: "📖 Nazariya + Amaliyot",
    duration: "15 min",
    summary: "O'tgan zamonda aniq vaqt ko'rsatilgan (Past Simple) va natijasi hozirga bog'liq bo'lgan (Present Perfect) harakatlar farqini o'rganing.",
    content: {
      explanation: `**Qoida va Farqlar:**
• **Past Simple**: O'tgan zamonda aniq ko'rsatilgan vaqtda tugallangan harakatlar uchun ishlatiladi.
  _Misol: "I visited London in 2021." (2021-yilda borga edim, aniq vaqt)._

• **Present Perfect**: O'tgan zamonda sodir bo'lgan, ammo natijasi va tajribasi hozirgi vaqt bilan bog'liq bo'lgan harakatlar.
  _Misol: "I have visited London three times." (Hayotiy tajriba, vaqt noma'lum)._`,
      keyPoints: [
        "Past Simple kalit so'zlari: yesterday, last week, in 2020, 2 days ago",
        "Present Perfect kalit so'zlari: already, yet, ever, never, just, since, for"
      ],
      practiceQuestion: {
        question: 'Qaysi jumla to\'g\'ri kiritilgan?',
        options: [
          'I have seen that movie yesterday.',
          'I saw that movie yesterday.',
          'I see that movie yesterday.',
          'I had seen that movie yesterday.'
        ],
        correctAnswer: 1,
        explanation: '"Yesterday" o\'tgan zamondagi aniq vaqtni ko\'rsatgani uchun Past Simple (saw) ishlatiladi.'
      }
    }
  },
  {
    id: "les-g-b2-2",
    skill: "grammar",
    level: "B2",
    title: "Conditionals: 1st, 2nd & Mixed Conditionals",
    type: "theory_practice",
    typeLabel: "📖 Shartli Cümleler",
    duration: "20 min",
    summary: "Haqiqiy va faraziy shartli gaplar (Conditionals) hamda ularning IELTS va so'zlashuvdagi qo'llanilishi.",
    content: {
      explanation: `**1. First Conditional (Reallik):**
If + Present Simple, Will + Verb
_Misol: If I study hard, I will pass the IELTS test._

**2. Second Conditional (Hozirgi Faraziy/Armon):**
If + Past Simple, Would + Verb
_Misol: If I were you, I would practice speaking every day._

**3. Third Conditional (O'tgan Zamon Armoni):**
If + Past Perfect, Would have + V3
_Misol: If I had known, I would have helped you._`,
      keyPoints: [
        'Second Conditional-da formal ingliz tilida "If I were" ishlatiladi.',
        'Mixed Conditionals o\'tgan zamondagi sababning hozirgi natijasini bog\'laydi.'
      ],
      practiceQuestion: {
        question: 'Bo\'sh joyni to\'ldiring: "If I ___ more time, I would learn Spanish."',
        options: ['have', 'had', 'would have', 'will have'],
        correctAnswer: 1,
        explanation: 'Second Conditional (faraziy holat) bo\'lgani uchun Past Simple (had) ishlatiladi.'
      }
    }
  },

  // ============ VOCABULARY LESSONS ============
  {
    id: "les-v-b1-1",
    skill: "vocabulary",
    level: "B1",
    title: "Top 15 Academic & General Collocations",
    type: "vocabulary_builder",
    typeLabel: "🗣️ So'z Birikmalari (Collocations)",
    duration: "12 min",
    summary: "Tabiiy so'zlashuv va insho yozish uchun eng ko'p ishlatiladigan akademik collocations.",
    content: {
      explanation: `**Collocations (Birga keluvchi so'zlar):**
So'zlarni alohida emas, birikma shaklida yodlash nutq ravonligini oshiradi.

1. **Make a decision** (Qaror qabul qilish) — _not "do a decision"_
2. **Gain experience** (Tajriba orttirish) — _not "get experience"_
3. **Conduct research** (Tadqiqot o'tkazish) — _formal_
4. **Achieve a goal** (Maqsadga erishish)
5. **Play a key role** (Muhim rol o'ynash)`,
      keyPoints: [
        "Har doim so'zni preposition (ko'makchisi) bilan birga yodlang.",
        "Inshoda \"do research\" o'rniga \"conduct research\" ishlatish darajani oshiradi."
      ],
      practiceQuestion: {
        question: 'Qaysi birikma ingliz tilida tabiiy va to\'g\'ri hisoblanadi?',
        options: [
          'Do a mistake',
          'Make a decision',
          'Take a choice',
          'Give an essay'
        ],
        correctAnswer: 1,
        explanation: '"Make a decision" to\'g\'ri birikma hisoblanadi.'
      }
    }
  },
  {
    id: "les-v-b2-2",
    skill: "vocabulary",
    level: "B2",
    title: "Phrasal Verbs for Speaking & Writing",
    type: "vocabulary_builder",
    typeLabel: "📖 Frazeologik Fe'llar",
    duration: "15 min",
    summary: "Nutqni boyituvchi va kundalik muloqotda keng qo'llaniladigan 10 ta muhim ibora.",
    content: {
      explanation: `**Top Phrasal Verbs:**
• **Carry out**: Amalga oshirmoq (_The team carried out the experiment._)
• **Figure out**: Tushunib yetmoq (_I figured out the solution._)
• **Bring up**: Mavzu ko'tarmoq (_She brought up an interesting point._)
• **Look forward to + V-ing**: Intizorlik bilan kutmoq (_I look forward to meeting you._)`,
      keyPoints: [
        '"Look forward to" fe\'lidan so\'ng fe\'lga -ing qo\'shiladi.',
        "Frazeologik fe'llarni kontekstda gap tuzib mashq qiling."
      ],
      practiceQuestion: {
        question: 'To\'g\'ri shaklni tanlang: "I look forward to ___ from you."',
        options: ['hear', 'hearing', 'heard', 'be hearing'],
        correctAnswer: 1,
        explanation: '"Look forward to" birikmasidan so\'ng fe\'l gerund (-ing) shaklida keladi: hearing.'
      }
    }
  },

  // ============ SPEAKING LESSONS ============
  {
    id: "les-s-b1-1",
    skill: "speaking",
    level: "B1",
    title: "Structuring Spontaneous Responses",
    type: "speaking_practice",
    typeLabel: "🎙️ Nutq Mashq va Strukturasi",
    duration: "15 min",
    summary: "Savollarga ikkilanmasdan, mantiqiy va 3 bosqichda javob berish sirlari.",
    content: {
      explanation: `**PREP Strukturasi:**
1. **P - Point**: Asosiy fikringizni ayting.
2. **R - Reason**: Sababini tushuntiring.
3. **E - Example**: Hayotiy misol keltiring.
4. **P - Point (Summary)**: Fikringizni yakunlang.

_Namuna Savol: "Do you like travelling?"_
_Javob: "Yes, absolutely (Point). Travelling allows me to learn about new cultures (Reason). For example, when I visited Samarkand last year, I learned so much history (Example). So yes, I love it (Summary)."_`,
      keyPoints: [
        'Savollarga faqat "Yes/No" deb qisqa javob bermang.',
        'Fikrni bog\'lash uchun "Because", "For instance", "Therefore" so\'zlaridan foydalaning.'
      ],
      practiceQuestion: {
        question: 'Nutqda misol keltirish uchun qaysi bog\'lovchi ishlatiladi?',
        options: [
          'However',
          'For instance',
          'Although',
          'In contrast'
        ],
        correctAnswer: 1,
        explanation: '"For instance" misol keltirish ("masalan") uchun ishlatiladi.'
      }
    }
  },

  // ============ LISTENING LESSONS ============
  {
    id: "les-l-b1-1",
    skill: "listening",
    level: "B1",
    title: "Listening for Key Details & Synonyms",
    type: "listening_practice",
    typeLabel: "🎧 Eshittirish va Sinonimlar",
    duration: "15 min",
    summary: "Audiodagi kalit so'zlar va sinonimlarni darhol ilg'ab olish strategiyalari.",
    content: {
      explanation: `**Eshitish Strategiyasi:**
Audio matnda savoldagi so'zlarning ayni o'zi emas, balki ularning **sinonimlari** ishlatiladi!

• Savolda: _"cheap"_ → Audioda: _"affordable" / "inexpensive"_
• Savolda: _"start"_ → Audioda: _"commence" / "begin"_
• Savolda: _"difficult"_ → Audioda: _"challenging" / "tough"_`,
      keyPoints: [
        "Savolni o'qiganda sinonimlarni xayolan taxmin qiling.",
        "Chalg'ituvchi so'zlarga (but, however, actually) e'tibor bering."
      ],
      practiceQuestion: {
        question: 'Audioda "The ticket was affordable" deyilsa, javobda qaysi so\'z nazarda tutilgan?',
        options: ['Expensive', 'Cheap', 'Free', 'Old'],
        correctAnswer: 1,
        explanation: '"Affordable" so\'zi "cheap" (hamyonbop/arzon) so\'ziga sinonimdir.'
      }
    }
  },

  // ============ READING LESSONS ============
  {
    id: "les-r-b2-1",
    skill: "reading",
    level: "B2",
    title: "Skimming and Scanning Techniques",
    type: "reading_practice",
    typeLabel: "📖 Tez O'qish Usullari",
    duration: "15 min",
    summary: "Matnni tezkor ko'zdan kechirish (Skimming) va kerakli ma'lumotni izlab topish (Scanning).",
    content: {
      explanation: `**1. Skimming (Umumiy ma'noni tushunish):**
Matnni har bir so'zini tarjima qilmasdan, sarlavha va har bir abzasning 1-jumlasini o'qib chiqish.

**2. Scanning (Aniq ma'lumot izlash):**
Sonlar, ismlar, sanalar yoki kalit so'zlarni ko'z bilan tezkor qidirish.`,
      keyPoints: [
        "Noma'lum so'zga to'xtab qolmang, umumiy kontekstga qarang.",
        "Vaqtni tejash uchun avval savollarni o'qing, so'ng matndan skan qiling."
      ],
      practiceQuestion: {
        question: 'Matndan aniq sana yoki ismni izlab topish usuli nima deyiladi?',
        options: ['Skimming', 'Scanning', 'Translating', 'Summarizing'],
        correctAnswer: 1,
        explanation: 'Aniq ma\'lumotni izlash "Scanning" deyiladi.'
      }
    }
  },

  // ============ WRITING LESSONS ============
  {
    id: "les-w-b2-1",
    skill: "writing",
    level: "B2",
    title: "Linking Words & Essay Structure",
    type: "writing_practice",
    typeLabel: "✍️ Insho va Bog'lovchilar",
    duration: "20 min",
    summary: "Inshoda abzaslarni va fikrlarni mantiqiy bog'lovchi konyuktsiyalar.",
    content: {
      explanation: `**Linking Devices (Bog'lovchilar):**
• **Fikr qo'shish**: Furthermore, In addition, Moreover
• **Zid fikr**: However, Nevertheless, On the other hand
• **Natija ko'rsatish**: Consequently, Therefore, As a result
• **Xulosa qilish**: To conclude, In conclusion`,
      keyPoints: [
        "Bir xil bog'lovchini (but, and) qayta-qayta ishlatmang.",
        "Har bir abzas bitta aniq asosiy fikrga ega bo'lishi kerak."
      ],
      practiceQuestion: {
        question: 'Zid fikr bildirish uchun qaysi bog\'lovchi ishlatiladi?',
        options: ['Furthermore', 'However', 'Therefore', 'In addition'],
        correctAnswer: 1,
        explanation: '"However" (lekin/ammo) zid fikrlarni bog\'lash uchun ishlatiladi.'
      }
    }
  }
]

export default lessons
