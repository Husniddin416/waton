// Informatika va Mantiqiy savollar bazasi (ES Module)
export const initialQuestionsData = [
  // ================= INFORMATIKA (QUIZ) =================
  {
    id: 1,
    category: "informatika",
    subcategory: "Sanoq sistemalari",
    difficulty: "oson",
    type: "quiz",
    question: "O'nlik sanoq sistemasidagi 25 soni ikkilik (binary) sanoq sistemasida qanday yoziladi?",
    options: ["11001", "10101", "11100", "10011"],
    correctIndex: 0,
    explanation: "25 sonini 2 ga bo'lib qoldiqlarni teskari yozsak: 25 = 16 + 8 + 1 = 11001₂."
  },
  {
    id: 2,
    category: "informatika",
    subcategory: "Dasturlash asoslari",
    difficulty: "oson",
    type: "quiz",
    question: "Python tilida 'type([])' buyrug'i qanday natija qaytaradi?",
    options: ["<class 'tuple'>", "<class 'dict'>", "<class 'list'>", "<class 'set'>"],
    correctIndex: 2,
    explanation: "Kvadrat qavslar '[]' Python tilida ro'yxat (list) ma'lumot turini ifodalaydi."
  },
  {
    id: 3,
    category: "informatika",
    subcategory: "Xotira birliklari",
    difficulty: "oson",
    type: "quiz",
    question: "1 Megabayt (MB) necha Kilobaytga (KB) teng?",
    options: ["1000 KB", "1024 KB", "2048 KB", "512 KB"],
    correctIndex: 1,
    explanation: "Informatikada ikkilik darajalari asosida: 1 MB = 2¹⁰ KB = 1024 KB."
  },
  {
    id: 4,
    category: "informatika",
    subcategory: "Algoritmlar",
    difficulty: "orta",
    type: "quiz",
    question: "Tartiblangan massivda elementni qidirishning eng samarali algoritmi qaysi va uning murakkabligi nima?",
    options: [
      "Linear Search — O(n)",
      "Binary Search — O(log n)",
      "Bubble Sort — O(n²)",
      "Hash Search — O(n log n)"
    ],
    correctIndex: 1,
    explanation: "Ikkilik qidiruv (Binary search) tartiblangan ro'yxatni har qadamda ikkiga bo'ladi, murakkabligi O(log n)."
  },
  {
    id: 5,
    category: "informatika",
    subcategory: "Tarmoqlar",
    difficulty: "orta",
    type: "quiz",
    question: "Veb-brauzer va server o'rtasida xavfsiz (shifrlangan) aloqani ta'minlaydigan protokol qaysi?",
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    correctIndex: 2,
    explanation: "HTTPS (Hypertext Transfer Protocol Secure) SSL/TLS sertifikati orqali ma'lumotlarni shifrlangan holda uzatadi."
  },
  {
    id: 6,
    category: "informatika",
    subcategory: "Ma'lumotlar tuzilmasi",
    difficulty: "orta",
    type: "quiz",
    question: "LIFO (Last In, First Out — Oxirgi kirgan birinchi chiqadi) tamoyili qaysi ma'lumotlar tuzilmasiga tegishli?",
    options: ["Queue (Navbat)", "Stack (Stek)", "Tree (Daraxt)", "Graph (Graf)"],
    correctIndex: 1,
    explanation: "Stack idishdagi likopchalar taxlamiga o'xshaydi: eng oxirgi qo'yilgani birinchi olinadi (LIFO)."
  },
  {
    id: 7,
    category: "informatika",
    subcategory: "Kiberxavfsizlik",
    difficulty: "orta",
    type: "quiz",
    question: "Foydalanuvchilarni soxta veb-saytlar yoki havolalar orqali aldab parolini qo'lga kiritish hujumi qanday ataladi?",
    options: ["DDoS", "Phishing (Fishing)", "SQL Injection", "Brute Force"],
    correctIndex: 1,
    explanation: "Phishing — ijtimoiy muhandislik usuli bo'lib, odamlarni soxta xabarlar va saytlar bilan aldashdir."
  },
  {
    id: 8,
    category: "informatika",
    subcategory: "Dasturlash",
    difficulty: "qiyin",
    type: "quiz",
    question: "JavaScript tilida: console.log(typeof NaN) kodi konsolga nima chiqaradi?",
    options: ["'undefined'", "'null'", "'number'", "'NaN'"],
    correctIndex: 2,
    explanation: "JavaScript-da NaN ('Not a Number') bo'lsa ham, texnik jihatdan uning turi raqam ('number') hisoblanadi."
  },
  {
    id: 9,
    category: "informatika",
    subcategory: "Kompyuter arxitekturasi",
    difficulty: "qiyin",
    type: "quiz",
    question: "Protsessor ichidagi eng tez ishlaydigan juda kichik hajmdagi xotira qanday nomlanadi?",
    options: ["Kesh (L3 Cache)", "Registr (Register)", "Operativ xotira (RAM)", "ROM"],
    correctIndex: 1,
    explanation: "Registrlar to'g'ridan-to'g'ri protsessor yadrosining ichida joylashgan bo'lib, eng tezkor xotira turidir."
  },
  {
    id: 10,
    category: "informatika",
    subcategory: "Algoritmlar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Eng yomon holatda (Worst-case) QuickSort algoritmining vaqt murakkabligi qanday bo'ladi?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    correctIndex: 1,
    explanation: "Agar tayanch element (pivot) har doim eng kichik yoki eng katta bo'lib qolsa, QuickSort O(n²) vaqt oladi."
  },
  {
    id: 11,
    category: "informatika",
    subcategory: "Ma'lumotlar bazasi",
    difficulty: "orta",
    type: "quiz",
    question: "SQL tilida jadvallar orasidagi munosabatni va chet kalitni ifodalovchi tushuncha nima?",
    options: ["Primary Key", "Foreign Key", "Index", "Trigger"],
    correctIndex: 1,
    explanation: "Foreign Key (tashqi kalit) ikki jadval o'rtasidagi bog'liqlikni ta'minlaydi."
  },
  {
    id: 12,
    category: "informatika",
    subcategory: "Dasturlash asoslari",
    difficulty: "oson",
    type: "quiz",
    question: "Dasturlashda o'z-o'zini chaqiruvchi funksiya qanday nomlanadi?",
    options: ["Iteratsiya", "Rekursiya", "Polimorfizm", "Inkapsulyatsiya"],
    correctIndex: 1,
    explanation: "O'zini o'zi qayta chaqiradigan funksiyalar rekursiv funksiyalar (Recursion) deyiladi."
  },

  // ================= MANTIQIY SAVOLLAR (QUIZ) =================
  {
    id: 13,
    category: "mantiq",
    subcategory: "Matematik mantiq",
    difficulty: "oson",
    type: "quiz",
    question: "Tayoqchaning 2 ta uchi bor. Yarimta tayoqchaning nechta uchi bor?",
    options: ["1 ta", "2 ta", "0 ta", "3 ta"],
    correctIndex: 1,
    explanation: "Tayoqchani yarmidan sindirsangiz ham, har bir yarimta bo'lakning baribir 2 ta uchi bo'ladi!"
  },
  {
    id: 14,
    category: "mantiq",
    subcategory: "Ketma-ketlik",
    difficulty: "orta",
    type: "quiz",
    question: "Ketma-ketlikdagi keyingi sonni toping: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    correctIndex: 2,
    explanation: "Farqlar ketma-ket oshib bormoqda: +4, +6, +8, +10, keyingisi +12 bo'ladi. 30 + 12 = 42 (yoki 1x2, 2x3, 3x4, 4x5, 5x6, 6x7=42)."
  },
  {
    id: 15,
    category: "mantiq",
    subcategory: "Nostandart fikrlash",
    difficulty: "oson",
    type: "quiz",
    question: "Bir shifokor bemorga 3 ta tabletka berdi va har yarim soatda bittadan ichishni buyurdi. Bemor barcha tabletkalarni necha soatda ichib tugatadi?",
    options: ["1.5 soat", "1 soat", "2 soat", "30 daqiqa"],
    correctIndex: 1,
    explanation: "1-tabletka darhol (0-daqiqa), 2-si 30-daqiqada, 3-si 60-daqiqada (1 soatda) ichiladi. Jami 1 soat!"
  },
  {
    id: 16,
    category: "mantiq",
    subcategory: "Deduktiv mantiq",
    difficulty: "orta",
    type: "quiz",
    question: "Ota va o'g'il birgalikda 110 yoshda. Ota o'g'lidan 100 yosh katta bo'lsa, o'g'il necha yoshda?",
    options: ["10 yosh", "5 yosh", "15 yosh", "1 yosh"],
    correctIndex: 1,
    explanation: "Tenglama: x + (x + 100) = 110 => 2x = 10 => x = 5 yosh. Ota esa 105 yoshda."
  },
  {
    id: 17,
    category: "mantiq",
    subcategory: "Vaqt va hisob",
    difficulty: "orta",
    type: "quiz",
    question: "Soat 03:15 da soat mili va daqiqa mili orasidagi burchak necha gradus bo'ladi?",
    options: ["0°", "7.5°", "15°", "30°"],
    correctIndex: 1,
    explanation: "15 daqiqada soat mili 15 × 0.5° = 7.5° siljiydi. Daqiqa mili aniq 3 raqamida, oradagi burchak 7.5° bo'ladi."
  },
  {
    id: 18,
    category: "mantiq",
    subcategory: "Fazoviy mantiq",
    difficulty: "qiyin",
    type: "quiz",
    question: "Bir poyezd 120 km/soat tezlikda shimoldan janubga qarab harakatlanmoqda. Shamol sharqdan g'arbga 10 m/s tezlikda esmoqda. ELEKTR poyezdining tutuni qaysi tomonga yo'naladi?",
    options: ["Janubi-g'arbga", "G'arbga", "Tutun bo'lmaydi", "Shimolga"],
    correctIndex: 2,
    explanation: "Elektr poyezdida tutun umuman chiqmaydi!"
  },
  {
    id: 19,
    category: "mantiq",
    subcategory: "Ehtimollik va mantiq",
    difficulty: "qiyin",
    type: "quiz",
    question: "Qorong'i xonadagi tortmada 10 ta qora va 10 ta oq paypoq bor. Ko'rmasdan bir xil rangdagi bir juft paypoq olish uchun eng kamida nechta paypoq chiqarish kerak?",
    options: ["2 ta", "3 ta", "11 ta", "20 ta"],
    correctIndex: 1,
    explanation: "Dirixle tamoyili: bor-yo'g'i 2 xil rang bor. Agar 3 ta paypoq olsangiz, ulardan kamida ikkitasi albatta bir xil rangda bo'ladi."
  },
  {
    id: 20,
    category: "mantiq",
    subcategory: "Matematik mantiq",
    difficulty: "qiyin",
    type: "quiz",
    question: "Ko'lda nilufar guli o'smoqda. U har kuni o'z maydonini 2 baravar kattalashtiradi. Agar ko'l 48 kunda to'liq qoplansa, ko'lning yarmi necha kunda qoplangan?",
    options: ["24 kunda", "47 kunda", "12 kunda", "40 kunda"],
    correctIndex: 1,
    explanation: "Har kuni hajm 2 baravar oshsa, 48-kundan oldingi kuni, ya'ni 47-kunda ko'lning aynan yarmi qoplangan bo'ladi."
  },

  // ================= MANTIQIY JUMBOQLAR (RIDDLES - JAVOBNI KO'RISH USULI) =================
  {
    id: 101,
    category: "mantiq",
    subcategory: "Mashhur jumboq",
    difficulty: "orta",
    type: "riddle",
    question: "3 ta chiroq va 3 ta o'chirgich: Pastki qavatda 3 ta o'chirgich bor, yuqori xonada esa 3 ta oddiy lampochka. Siz faqat bir marta yuqoriga chiqishingiz mumkin. Qaysi o'chirgich qaysi lampochkaniki ekanini qanday aniqlaysiz?",
    hint: "Lampochkaning faqat yorug'ligiga emas, issiqligiga ham e'tibor bering.",
    answer: "1-o'chirgichni yoqib, 5-10 daqiqa kutasiz. So'ng uni o'chirib, darhol 2-o'chirgichni yoqasiz va yuqoriga chiqasiz. Yoniq turgan chiroq — 2-o'chirgichniki; o'chiq lekin issiq chiroq — 1-o'chirgichniki; sovuq va o'chiq chiroq — 3-o'chirgichniki bo'ladi."
  },
  {
    id: 102,
    category: "mantiq",
    subcategory: "Daryodan o'tish",
    difficulty: "orta",
    type: "riddle",
    question: "Bo'ri, echki va karam: Dehqon daryodan bo'ri, echki va karamni qayiqda olib o'tishi kerak. Qayiqqa faqat dehqon va uning bitta narsasi sig'adi. Bo'ri echkini, echki esa karamni yolg'iz qoldirilsa yeb qo'yadi. Dehqon ularni qanday tartibda bexatar olib o'tadi?",
    hint: "Echki asosiy xavf tug'diruvchi 'vositachi'. Uni qaytarib olib kelishga to'g'ri kelishi mumkin.",
    answer: "1) Dehqon avval echkini olib o'tadi (bo'ri karamni yemaydi). 2) Qaytib kelib bo'rini olib o'tadi, bo'rini qoldirib, echkini o'zi bilan ortga qaytaradi! 3) Echkini qoldirib, karamni olib o'tadi va bo'ri yoniga qo'yadi. 4) Ortga qaytib, oxirida echkini olib o'tadi."
  },
  {
    id: 103,
    category: "informatika",
    subcategory: "Kriptografik jumboq",
    difficulty: "qiyin",
    type: "riddle",
    question: "Alice va Bob xavfsiz quti orqali qimmatbaho xat almashmoqchi. Lekin pochta xizmatidagi kuryer qulfsiz har qanday qutini ochib o'g'irlaydi. Alice va Bobning bir xil kaliti yo'q. Ular xatni qanday yetkazishadi?",
    hint: "Ikki tomonlama qulflash (Diffie-Hellman protokolining jismoniy analogi).",
    answer: "Alice xatni qutiga solib o'zining qulfi bilan qulflaydi va Bobga yuboradi. Bob qutini olgach, o'zining qulfini ham unga ilib, Alicega qaytaradi (qutida 2 ta qulf bo'ladi). Alice o'z qulfini yechib Bobga qaytaradi. Bob endi o'z qulfini ochib xatni o'qiydi!"
  },
  {
    id: 104,
    category: "mantiq",
    subcategory: "Og'irlik va tarozi",
    difficulty: "qiyin",
    type: "riddle",
    question: "Sizda 8 ta tanga bor, ularning 7 tasi bir xil og'irlikda, 1 tasi esa soxta va boshqalaridan yengilroq. Ikki pallali tarozida atigi 2 marta tortib, soxta tangani qanday topasiz?",
    hint: "Tangalarni 3 guruhga bo'ling: 3, 3 va 2.",
    answer: "Tangalarni 3, 3 va 2 ga ajratamiz. 1-tortish: 3 ta tangani 3 ta tanga bilan tortamiz. Agar ular teng kelsa, soxta tanga qolgan 2 tasining ichida (2-tortishda o'sha 2 tani o'zaro solishtirib yengilini topamiz). Agar 3 taliklardan biri yengil chiqsa, o'sha yengil 3 tadan 2 tasini taroziga qo'yamiz: yengili chiqsa shu, teng bo'lsa tortilmagan uchinchisi soxta!"
  },
  {
    id: 105,
    category: "mantiq",
    subcategory: "Nostandart fikrlash",
    difficulty: "oson",
    type: "riddle",
    question: "U nimaki: yoshligida baland bo'yli, qariganida esa past bo'yli bo'ladi?",
    hint: "U olov bilan do'st.",
    answer: "Sham (yoki qalam). U yongani sari qisqarib, past bo'lib boradi."
  },

  // ================= 1-BO'LIM: PYTHON VA JAVASCRIPT =================
  {
    id: 106,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "orta",
    type: "quiz",
    question: "Python'da ro'yxat (list) oxiriga yangi element qo'shish uchun qaysi metod ishlatiladi?",
    options: ["add()", "append()", "push()", "insert_end()"],
    correctIndex: 1,
    explanation: "Python'da ro'yxat (list) oxiriga bitta element qo'shish uchun append() metodi ishlatiladi."
  },
  {
    id: 107,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "orta",
    type: "quiz",
    question: "JavaScript'da o'zgaruvchini faqat blok ichida ko'rinadigan (block-scoped) qilib e'lon qilish uchun qaysi kalit so'z ishlatiladi?",
    options: ["var", "let", "def", "dim"],
    correctIndex: 1,
    explanation: "let (va const) blok doirasida (block-scoped) amal qiladi, var esa funksiya doirasida."
  },
  {
    id: 108,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "oson",
    type: "quiz",
    question: "Python'da len([10, 20, 30, 40]) nimani qaytaradi?",
    options: ["3", "4", "100", "Xatolik (TypeError)"],
    correctIndex: 1,
    explanation: "Ro'yxatda 4 ta element bor, shuning uchun len() funksiyasi 4 qaytaradi."
  },
  {
    id: 109,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "qiyin",
    type: "quiz",
    question: "JavaScript'da typeof null ifodasi qanday natija qaytaradi?",
    options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""],
    correctIndex: 2,
    explanation: "JavaScript'ning tarixiy xususiyati (bugi) sababli typeof null natijasi \"object\" qaytaradi."
  },
  {
    id: 110,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "oson",
    type: "quiz",
    question: "Python'da funksiya e'lon qilish uchun qaysi kalit so'z ishlatiladi?",
    options: ["function", "func", "def", "lambda"],
    correctIndex: 2,
    explanation: "Python'da oddiy funksiya def kalit so'zi bilan e'lon qilinadi."
  },
  {
    id: 111,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "qiyin",
    type: "quiz",
    question: "JavaScript'da qiymatni ham, ma'lumot turini ham qat'iy solishtiradigan operator qaysi?",
    options: ["==", "=", "===", "!="],
    correctIndex: 2,
    explanation: "=== (qat'iy tenglik) operatori qiymat bilan birga ma'lumot turini ham tekshiradi."
  },
  {
    id: 112,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "orta",
    type: "quiz",
    question: "Python'da kalit-qiymat (key: value) juftliklaridan tashkil topgan ma'lumot tuzilmasi qanday ataladi?",
    options: ["Tuple", "Set", "Dictionary (dict)", "Array"],
    correctIndex: 2,
    explanation: "Dictionary (dict) ma'lumotlarni kalit-qiymat (key: value) ko'rinishida saqlaydi."
  },
  {
    id: 113,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "orta",
    type: "quiz",
    question: "JavaScript'da massiv (array) oxiridagi elementni o'chirib, uni qaytaradigan metod qaysi?",
    options: ["shift()", "pop()", "slice()", "remove()"],
    correctIndex: 1,
    explanation: "pop() massivning oxirgi elementini o'chiradi va o'sha elementni qaytaradi."
  },
  {
    id: 114,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "oson",
    type: "quiz",
    question: "Python'da 2 ** 3 ifodasining qiymati nechaga teng?",
    options: ["6", "8", "9", "5"],
    correctIndex: 1,
    explanation: "** operatori darajaga ko'tarishni bildiradi: 2³ = 2 × 2 × 2 = 8."
  },
  {
    id: 115,
    category: "informatika",
    subcategory: "1-bo'lim: Python va JavaScript",
    difficulty: "oson",
    type: "quiz",
    question: "JavaScript'da konsolga ma'lumot chiqarishning eng keng tarqalgan usuli qaysi?",
    options: ["print()", "echo()", "console.log()", "log.console()"],
    correctIndex: 2,
    explanation: "JavaScript'da konsolga xabar yoki qiymat chiqarish uchun console.log() ishlatiladi."
  },

  // ================= 2-BO'LIM: MANTIQ (1-10) =================
  {
    id: 116,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qanday idishdan ovqat yeb bo'lmaydi?",
    options: ["Chuqur idishdan", "Bo'sh idishdan", "Sopol idishdan", "Katta idishdan"],
    correctIndex: 1,
    explanation: "Bo'sh idishda ovqat bo'lmagani uchun undan ovqat yeb bo'lmaydi."
  },
  {
    id: 117,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Uni qancha ko'p olsang, u shuncha kattalashadi. Bu nima?",
    options: ["Havo", "Chuqur (o'ra)", "Suv", "Qum"],
    correctIndex: 1,
    explanation: "Chuqur (o'ra) dan tuproqni qancha ko'p olsangiz, u shuncha kattalashadi."
  },
  {
    id: 118,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "5 ta olma bor edi, siz 2 tasini oldingiz. Sizda nechta olma bo'ldi?",
    options: ["3 ta", "5 ta", "2 ta", "7 ta"],
    correctIndex: 2,
    explanation: "Siz 2 ta olma olganingiz uchun sizda 2 ta olma bo'ladi."
  },
  {
    id: 119,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qaysi oyda 28 kun bor?",
    options: ["Faqat fevralda", "Barcha oylarda", "Faqat martda", "Faqat kabisa yilida"],
    correctIndex: 1,
    explanation: "Har bir oyda kamida 28 kun bor (fevralda 28/29, qolganlarida 30 yoki 31 kun)."
  },
  {
    id: 120,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Oq uyning devori oq, qizil uyning devori qizil, yashil uyning devori yashil. Issiqxonaning devori qanday rangda?",
    options: ["Yashil", "Oq", "Shaffof (oyna yoki plyonka)", "Ko'k"],
    correctIndex: 2,
    explanation: "Issiqxonaning devorlari quyosh nuri o'tishi uchun shaffof (oyna yoki plyonka) bo'ladi."
  },
  {
    id: 121,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Yomg'ir ostida bosh kiyimsiz va soyabonsiz yurgan kishining sochi nega ho'l bo'lmadi?",
    options: ["Yomg'ir tez to'xtagan", "Chunki u kal edi", "U yugurib ketgan", "Yomg'ir iliq edi"],
    correctIndex: 1,
    explanation: "Uning sochi bo'lmagani (kal bo'lgani) uchun sochi ho'l bo'lmagan."
  },
  {
    id: 122,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Xonada 4 burchak bor. Har burchakda bittadan mushuk o'tiribdi. Har bir mushukning ro'parasida 3 tadan mushuk o'tiribdi. Jami nechta mushuk bor?",
    options: ["12 ta", "16 ta", "4 ta", "7 ta"],
    correctIndex: 2,
    explanation: "Xonada jami 4 ta mushuk bor: har biri qolgan 3 tasiga qarab o'tiribdi."
  },
  {
    id: 123,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Nima doim oldinga yuradi, lekin joyidan jilmaydi?",
    options: ["Mashina", "Vaqt (yoki soat)", "Shamol", "Soyabon"],
    correctIndex: 1,
    explanation: "Vaqt va soat strelkasi doim oldinga yuradi, lekin joyidan siljimaydi."
  },
  {
    id: 124,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Sizga tegishli, lekin undan boshqalar sizdan ko'ra ko'proq foydalanadi. Bu nima?",
    options: ["Telefoningiz", "Ismingiz", "Uyingiz", "Kitobingiz"],
    correctIndex: 1,
    explanation: "Ismingiz sizga tegishli, ammo uni boshqalar sizni chaqirganda ko'proq ishlatadi."
  },
  {
    id: 125,
    category: "mantiq",
    subcategory: "2-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Qaysi oy 29 kunga ega bo'lishi mumkin?",
    options: [
      "Faqat fevral",
      "Kabisa yilida fevral (va qolgan barcha oylarda 29-sana bor)",
      "Faqat yanvar",
      "Hech qaysi oy"
    ],
    correctIndex: 1,
    explanation: "Kabisa yilida fevral 29 kun bo'ladi, qolgan barcha oylarda ham 29-sana mavjud."
  },

  // ================= 3-BO'LIM: MANTIQ (11-20) =================
  {
    id: 126,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Nima suvga tushsa ho'l bo'lmaydi?",
    options: ["Tosh", "Soya", "Qog'oz", "Kiyim"],
    correctIndex: 1,
    explanation: "Soya moddiy jism emas, shuning uchun suvga tushsa ham ho'l bo'lmaydi."
  },
  {
    id: 127,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qanday savolga hech qachon «ha» deb javob berib bo'lmaydi?",
    options: [
      "«Soat nechchi?»",
      "«Siz uxlayapsizmi?»",
      "«Ismingiz nima?»",
      "«Bugun havo yaxshimi?»"
    ],
    correctIndex: 1,
    explanation: "Agar rostdan uxlayotgan bo'lsangiz, gapira olmaysiz va «ha» deya olmaysiz."
  },
  {
    id: 128,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir qo'lda nechta barmoq bor?",
    options: ["4 ta", "5 ta (odatiy holatda)", "10 ta", "6 ta"],
    correctIndex: 1,
    explanation: "Odatiy holatda bir qo'lda 5 ta barmoq bo'ladi."
  },
  {
    id: 129,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Qishda issiq, yozda sovuq bo'ladigan narsa nima?",
    options: ["Qor", "Termometr ko'rsatkichi (yoki isitish/sovutish moslamasi)", "Suv", "Shamol"],
    correctIndex: 1,
    explanation: "Isitish/sovutish moslamasi qishda issiq, yozda sovuq beradi."
  },
  {
    id: 130,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Ko'zlari bor, lekin ko'rmaydi. Bu nima?",
    options: ["Ko'zoynak", "Kartoshka (yoki igna)", "Soat", "Kuzgu"],
    correctIndex: 1,
    explanation: "Kartoshkaning «ko'zlari» va ignaning «ko'zi» bor, lekin ular ko'rmaydi."
  },
  {
    id: 131,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qaysi oy 30 kunlik?",
    options: [
      "Faqat may",
      "Aprel, iyun, sentyabr, noyabr (va boshqa oylarda ham 30-kun bor)",
      "Faqat fevral",
      "Faqat dekabr"
    ],
    correctIndex: 1,
    explanation: "Aprel, iyun, sentyabr va noyabr 30 kunlik oylardir (fevraldan tashqari qolganlarida ham 30-sana bor)."
  },
  {
    id: 132,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Bitta qog'ozni amalda odatda necha marta buklash mumkin?",
    options: ["Cheksiz marta", "Taxminan 7–8 marta", "100 marta", "Faqat 2 marta"],
    correctIndex: 1,
    explanation: "Har buklaganda qalinlik ikki barobar oshgani uchun odatiy qog'ozni amalda 7–8 marta buklash mumkin."
  },
  {
    id: 133,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qanday stolning oyoqlari yo'q?",
    options: [
      "Yog'och stolning",
      "Ma'lumotlar jadvalidagi qator/ustunlar yoki «stol» so'zining",
      "Oshxona stolining",
      "Maktab partasining"
    ],
    correctIndex: 1,
    explanation: "Jadval (table/stol) yoki «stol» so'zining oyoqlari bo'lmaydi."
  },
  {
    id: 134,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi qush ucha olmaydi, lekin yugura oladi?",
    options: ["Burgut", "Tuyaqush", "Qaldirg'och", "Kabutar"],
    correctIndex: 1,
    explanation: "Tuyaqush ucha olmaydi, ammo juda tez yugura oladi."
  },
  {
    id: 135,
    category: "mantiq",
    subcategory: "3-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "10 ta qush shoxda o'tiribdi. Ovchi bittasini otdi. Nechtasi qoldi?",
    options: ["9 ta", "Hech biri qolmadi (o'q ovozidan uchib ketadi)", "1 ta", "5 ta"],
    correctIndex: 1,
    explanation: "O'q ovozini eshitgan qolgan qushlar darhol uchib ketadi."
  },

  // ================= 4-BO'LIM: MANTIQ (21-30) =================
  {
    id: 136,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qanday so'z teskari o'qilsa ham o'zgarmaydi?",
    options: ["Kitob", "Kiyik (yoki «radar», «level»)", "Qalam", "Daftar"],
    correctIndex: 1,
    explanation: "Palindrom so'zlar (masalan, «kiyik», «radar», «level») o'ngdan ham, chapdan ham bir xil o'qiladi."
  },
  {
    id: 137,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Nima yuqoriga ko'tariladi, lekin hech qachon pastga tushmaydi?",
    options: ["Samolyot", "Insonning yoshi", "Lift", "To'p"],
    correctIndex: 1,
    explanation: "Insonning yoshi har yili oshib boradi, lekin hech qachon kamaymaydi."
  },
  {
    id: 138,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Qaysi soat kuniga faqat ikki marta aniq vaqtni ko'rsatadi?",
    options: [
      "Elektron soat",
      "To'xtab qolgan strelkali soat",
      "Qum soat",
      "Quyosh soati"
    ],
    correctIndex: 1,
    explanation: "To'xtab qolgan strelkali soat 12 soatlik siklda kuniga 2 marta to'g'ri vaqtga to'g'ri keladi."
  },
  {
    id: 139,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir qutida 3 ta olma bor. Siz 2 tasini oldingiz. Qutida nechta olma qoldi?",
    options: ["2 ta", "1 ta", "3 ta", "0 ta"],
    correctIndex: 1,
    explanation: "3 ta olmadan 2 tasi olinsa, qutida 1 ta olma qoladi."
  },
  {
    id: 140,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi hayvon «uy» ko'tarib yuradi, lekin og'irligi unga yuk emas?",
    options: ["Fil", "Toshbaqa", "Ot", "Sher"],
    correctIndex: 1,
    explanation: "Toshbaqaning kosasi uning tabiiy «uyi» hisoblanadi."
  },
  {
    id: 141,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Xom tuxumni beton polga tashlasangiz, nima sinmasdan butun qoladi?",
    options: ["Tuxumning o'zi", "Beton pol butun qoladi", "Tuxum po'chog'i", "Hech narsa"],
    correctIndex: 1,
    explanation: "Beton pol tuxumdan ancha qattiq — tuxum sinadi, beton pol esa butun qoladi."
  },
  {
    id: 142,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Nima tishlari bor, lekin hech narsani chaynamaydi?",
    options: ["Timsoh", "Taroq (yoki arra)", "Bo'ri", "Akula"],
    correctIndex: 1,
    explanation: "Taroq va arraning tishlari bor, lekin ular ovqat chaynamaydi."
  },
  {
    id: 143,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi narsani sindirmasdan turib ishlatib bo'lmaydi?",
    options: ["Qalam", "Tuxum", "Stakan", "Telefon"],
    correctIndex: 1,
    explanation: "Tuxumni ishlatish uchun avval uni sindirish kerak."
  },
  {
    id: 144,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir kunda nechta soat bor?",
    options: ["12 soat", "24 soat", "36 soat", "48 soat"],
    correctIndex: 1,
    explanation: "Bir sutkada (kunda) 24 soat bor."
  },
  {
    id: 145,
    category: "mantiq",
    subcategory: "4-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Qanday qilib 8 raqamini teng ikkiga bo'lib, 0 ga o'xshash shakl hosil qilish mumkin?",
    options: [
      "Vertikal chiziq bilan bo'lib",
      "Gorizontal chiziq bilan o'rtasidan bo'lib",
      "Matematikada 8 / 2 = 0 bo'ladi",
      "Bo'lib bo'lmaydi"
    ],
    correctIndex: 1,
    explanation: "8 raqamini gorizontal chiziq bilan o'rtasidan bo'lsangiz, ikkita 0 ga o'xshash shakl hosil bo'ladi."
  },

  // ================= 5-BO'LIM: MANTIQ (31-40) =================
  {
    id: 146,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi daraxtda barg bo'lmaydi?",
    options: ["Olma daraxtida", "Quruq (qurigan) yoki chizma daraxtda", "Chinorda", "Terakda"],
    correctIndex: 1,
    explanation: "Qurigan yoki temir/chizma daraxtda barg bo'lmaydi."
  },
  {
    id: 147,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Nima doim oldingizda turadi, lekin uni ko'rib bo'lmaydi?",
    options: ["Devor", "Kelajak", "Oyna", "Yo'l"],
    correctIndex: 1,
    explanation: "Kelajak har doim oldinda turadi, lekin uni ko'z bilan ko'rib bo'lmaydi."
  },
  {
    id: 148,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi hayvon (qush) o'z ismini ayta oladi?",
    options: ["Bulbul", "Kakku («kak-ku»)", "Chumchuq", "Qarg'a"],
    correctIndex: 1,
    explanation: "Kakku qushi sayraganda «kak-ku» deb o'z nomini aytgandek eshitiladi."
  },
  {
    id: 149,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Bir xonada 3 ta sham yonib turibdi. Biri o'chsa, nechta sham qoladi?",
    options: ["2 ta", "3 ta (o'chgani ham shamligicha qoladi)", "1 ta", "0 ta"],
    correctIndex: 1,
    explanation: "Sham o'chgani bilan yo'q bo'lib ketmaydi — xonada baribir 3 ta sham qoladi."
  },
  {
    id: 150,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qanday kitobda birorta ham so'z yo'q?",
    options: ["Ertak kitobida", "Bo'sh daftar/kitob yoki rasm albomida", "Darslikda", "Lug'atda"],
    correctIndex: 1,
    explanation: "Bo'sh daftar yoki faqat rasmli albomda so'zlar bo'lmaydi."
  },
  {
    id: 151,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi rangni yeb bo'ladi?",
    options: ["Qora", "Sabzi rangi (sabzining o'zi) yoki apelsin", "Ko'k", "Kulrang"],
    correctIndex: 1,
    explanation: "Sabzi va apelsin ham rang, ham yeyiladigan meva/sabzavot nomidir."
  },
  {
    id: 152,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Nima yomg'ir yog'ganda ham, qor yog'ganda ham o'zgarmaydi?",
    options: ["Qog'oz", "Tosh", "Tuz", "Shakar"],
    correctIndex: 1,
    explanation: "Tosh yomg'irda ham, qorda ham erib yoki o'zgarib ketmaydi."
  },
  {
    id: 153,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qaysi oy eng qisqa?",
    options: ["Fevral", "May (3 harfdan iborat)", "Yanvar", "Iyul"],
    correctIndex: 1,
    explanation: "So'z uzunligi jihatidan «May» atigi 3 ta harfdan iborat eng qisqa oy nomidir."
  },
  {
    id: 154,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Nima yuguradi, lekin oyog'i yo'q?",
    options: ["Ot", "Daryo (yoki vaqt)", "It", "Quyon"],
    correctIndex: 1,
    explanation: "Daryo oqib «yuguradi», vaqt ham o'tadi, lekin ularning oyog'i yo'q."
  },
  {
    id: 155,
    category: "mantiq",
    subcategory: "5-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qaysi narsani ushlab bo'lmaydi, lekin ko'rish mumkin?",
    options: ["Olma", "Kamalak (yoki soya)", "Tosh", "Kitob"],
    correctIndex: 1,
    explanation: "Kamalak va soyani ko'z bilan ko'rish mumkin, lekin qo'l bilan ushlab bo'lmaydi."
  }
];
