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
  },

  // ================= 6-BO'LIM: MANTIQ (41-50) =================
  {
    id: 156,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Boshqa xonada 3 ta lampochka, siz turgan xonada 3 ta kalit bor. Xonaga faqat 1 marta kirib, qaysi kalit qaysi lampochkaniki ekanini qanday topasiz?",
    options: [
      "Hammasini birdan yoqib kiriladi",
      "1-kalitni 5–10 daqiqa yoqib o'chirib, 2-kalitni yoqib kiriladi (yonig'i — 2, issig'i — 1, sovug'i — 3)",
      "Faqat bittasini yoqib kiriladi",
      "Topishning iloji yo'q"
    ],
    correctIndex: 1,
    explanation: "1-kalitni 5–10 daqiqa yoqib o'chiring, 2-kalitni yoqib kiring: yonib turgani — 2-kalit, o'chiq lekin issiq — 1-kalit, o'chiq va sovuq — 3-kalit."
  },
  {
    id: 157,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "7 daqiqalik va 4 daqiqalik qum soatlari yordamida aniq 9 daqiqani o'lchash mumkinmi?",
    options: [
      "Yo'q, faqat 11 daqiqa o'lchash mumkin",
      "Ha: ikkalasini birga ag'darib, 4+3+1+1 = 9 daqiqa qilib o'lchash mumkin",
      "Faqat 3 daqiqa o'lchash mumkin",
      "Faqat 14 daqiqa o'lchash mumkin"
    ],
    correctIndex: 1,
    explanation: "Ikkalasini birga ag'daring: 4 lik tugaganda 4 likni ag'daring; 7 lik tugaganda (4 likda 1 daqiqa qoladi) 7 likni ag'daring; 4 likdagi 1 daqiqa tugaganda 7 likni yana ag'daring → 4 + 3 + 1 + 1 = 9 daqiqa."
  },
  {
    id: 158,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qorong'ida qopdan 10 ta oq va 10 ta qora paypoq orasidan bir xil rangdagi 1 juft chiqishi uchun kamida nechta olish kerak?",
    options: ["2 ta", "3 ta", "11 ta", "10 ta"],
    correctIndex: 1,
    explanation: "Eng yomon holatda dastlabki 2 tasi oq va qora chiqadi, 3-si esa albatta ulardan biri bilan juftlashadi."
  },
  {
    id: 159,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Ota 45 yoshda, o'g'il 15 yoshda. Necha yildan keyin ota o'g'lidan 2 baravar katta bo'ladi?",
    options: ["10 yildan keyin", "15 yildan keyin", "20 yildan keyin", "30 yildan keyin"],
    correctIndex: 1,
    explanation: "15 yildan keyin ota 60 yoshda, o'g'il 30 yoshda bo'ladi (60 = 2 × 30)."
  },
  {
    id: 160,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Ikki kishi bir vaqtda daryoga keldi. Qayiq faqat 1 kishini ko'taradi, lekin ikkalasi ham narigi qirg'oqqa o'tdi. Qanday?",
    options: [
      "Biri suzib o'tdi",
      "Ular daryoning qarama-qarshi qirg'oqlariga kelgan edi",
      "Qayiqni kengaytirishdi",
      "Ko'prikdan o'tishdi"
    ],
    correctIndex: 1,
    explanation: "Ular daryoning ikki qarama-qarshi qirg'og'ida bo'lgani uchun navbatma-navbat o'tib ketishgan."
  },
  {
    id: 161,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Elektropoyezd shimoldan janubga 80 km/soat tezlikda boryapti, shamol g'arbdan sharqqa 40 km/soat esyapti. Tutuni qayerga ketadi?",
    options: ["Sharqqa", "Shimolga", "Elektropoyezdda tutun bo'lmaydi", "Janubga"],
    correctIndex: 2,
    explanation: "Elektropoyezd elektr energiyasida yuradi, undan tutun chiqmaydi."
  },
  {
    id: 162,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Sartarosh faqat o'z soqolini o'zi olmaydigan erkaklarning soqolini oladi. Sartaroshning soqolini kim oladi?",
    options: [
      "O'zi oladi",
      "Sartarosh — ayol kishi (aks holda paradoks hosil bo'ladi)",
      "Boshqa sartarosh",
      "Hech kim"
    ],
    correctIndex: 1,
    explanation: "Agar sartarosh erkak bo'lsa mantiqiy paradoks yuzaga keladi; demak sartarosh — ayol kishi."
  },
  {
    id: 163,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "5 ta qizning har birining bittadan akasi bor. Oilada jami nechta bola bor?",
    options: ["10 ta", "6 ta", "7 ta", "5 ta"],
    correctIndex: 1,
    explanation: "5 ta qiz va barchasi uchun umumiy 1 ta aka — jami 6 ta bola bor."
  },
  {
    id: 164,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "100 ta yoniq shamdan 30 tasini shamol, 20 tasini kechqurun o'chirishdi. Ertasi kuni nechta sham qoladi?",
    options: ["100 ta", "50 ta (o'chirilganlari)", "30 ta", "20 ta"],
    correctIndex: 1,
    explanation: "O'chirilmagan 50 ta sham ertasi kungacha yonib tugaydi, o'chirilgan 50 ta sham qoladi."
  },
  {
    id: 165,
    category: "mantiq",
    subcategory: "6-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "3 ta quti bor: olma, nok va aralash. Barcha yorliqlar noto'g'ri yopishtirilgan. Faqat bitta qutidan bitta meva olib aniqlash uchun qaysi qutidan olish kerak?",
    options: [
      "«Olma» yorliqli qutidan",
      "«Aralash» yorliqli qutidan",
      "«Nok» yorliqli qutidan",
      "Aniqlab bo'lmaydi"
    ],
    correctIndex: 1,
    explanation: "«Aralash» yorliqli qutida faqat olma yoki faqat nok bo'ladi. Undan chiqqan mevaga qarab qolgan ikkala quti ham darhol aniqlanadi."
  },

  // ================= 7-BO'LIM: MANTIQ (51-60) =================
  {
    id: 166,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "25 ta ot bor. Har poygada faqat 5 ta ot qatnasha oladi, sekundomer yo'q. Eng tez 3 ta otni aniqlash uchun kamida nechta poyga kerak?",
    options: ["5 ta poyga", "6 ta poyga", "7 ta poyga", "8 ta poyga"],
    correctIndex: 2,
    explanation: "5 guruhda 5 poyga + g'oliblar o'rtasida 6-poyga + 2- va 3-o'rin da'vogarlari o'rtasida 7-poyga — jami 7 ta poyga."
  },
  {
    id: 167,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "100 ta qulflangan eshik va 100 ta o'quvchi bor. k-o'quvchi k-karrali eshiklarni teskari holatga o'tkazadi. Oxirida nechta eshik ochiq qoladi?",
    options: ["50 ta", "10 ta", "25 ta", "1 ta"],
    correctIndex: 1,
    explanation: "Faqat toq sonli bo'luvchilarga ega to'liq kvadrat raqamli eshiklar (1, 4, 9, ..., 100) ochiq qoladi — jami 10 ta."
  },
  {
    id: 168,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "8 ta bir xil tangadan bittasi og'irroq. Pallali tarozida kamida necha marta tortib uni topish mumkin?",
    options: ["3 marta", "2 marta", "4 marta", "1 marta"],
    correctIndex: 1,
    explanation: "3 va 3 tangani torting, so'ng og'irroq guruhdan (yoki qolgan 2 tadan) 1 va 1 ni torting — jami 2 marta."
  },
  {
    id: 169,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "100 kg xo'l qo'ziqorin tarkibida 99% suv bor. U quritilgach, suv ulushi 98% bo'ldi. Qo'ziqorin necha kg bo'lib qoldi?",
    options: ["98 kg", "50 kg", "99 kg", "25 kg"],
    correctIndex: 1,
    explanation: "Quruq modda 1 kg o'zgarmaydi. Agar 1 kg endi 2% ni tashkil etsa, jami massa 100% = 50 kg bo'ladi."
  },
  {
    id: 170,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Xonada rostgo'y, yolg'onchi va vaziyatga qarab gapiradigan 3 kishi bor. 1-si «2-si yolg'onchi», 2-si «3-si o'zgaruvchan», 3-si «1-si yolg'onchi» dedi. Kim rostgo'y?",
    options: ["3-kishi", "1-kishi", "2-kishi", "Hech biri"],
    correctIndex: 1,
    explanation: "3-kishi «1-kishi yolg'onchi» degani uchun o'zi rostgo'y bo'lolmaydi (ziddiyat); tahlilga ko'ra 1-kishi rostgo'y."
  },
  {
    id: 171,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Soat 03:15 da soat va daqiqa millari orasidagi burchak necha gradus?",
    options: ["0 gradus", "7.5 gradus", "15 gradus", "5 gradus"],
    correctIndex: 1,
    explanation: "Daqiqa mili 90° da, soat mili 3.25 × 30° = 97.5° da; orasidagi burchak 7.5°."
  },
  {
    id: 172,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "5 litrlik va 3 litrlik idishlar yordamida 4 litr suvni qanday o'lchash mumkin?",
    options: [
      "O'lchab bo'lmaydi",
      "5 L ni to'ldirib 3 L ga quyiladi (2 L qoladi), 2 L ni 3 L ga quyib, yana 5 L dan 1 L to'ldiriladi → 4 L qoladi",
      "Ikkalasini yarim-yarim to'ldiriladi",
      "Faqat 2 litr o'lchash mumkin"
    ],
    correctIndex: 1,
    explanation: "5→3 (2 L qoladi), 3 ni bo'shatib 2 L ni unga quying, 5 L ni to'ldirib 3 L to'lguncha 1 L quying — 5 L idishda 4 L qoladi."
  },
  {
    id: 173,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Ota o'g'lidan 21 yosh katta. 6 yildan keyin ota o'g'lidan 5 baravar katta bo'ladi. Hozir ota qayerda?",
    options: [
      "Ishda",
      "Ona bilan birga (bola hali tug'ilmagan, -0.75 yosh = 9 oydan keyin tug'iladi)",
      "Bozorda",
      "Bog'da"
    ],
    correctIndex: 1,
    explanation: "O = B + 21 va O + 6 = 5(B + 6) tenglamadan B = -0.75 yil (9 oy) chiqadi — bola hali tug'ilmagan, ota ona yonida."
  },
  {
    id: 174,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Faqat musbat va har xil 4 ta toq son yig'indisi 10 ga teng bo'lishi mumkinmi?",
    options: [
      "Ha, 1+3+3+3 = 10",
      "Yo'q, eng kichik 4 ta har xil musbat toq son yig'indisi 1+3+5+7 = 16 bo'ladi",
      "Ha, 2+2+3+3 = 10",
      "Ha, 1+1+3+5 = 10"
    ],
    correctIndex: 1,
    explanation: "Eng kichik 4 ta har xil musbat toq sonlar yig'indisi 1 + 3 + 5 + 7 = 16 ga teng."
  },
  {
    id: 175,
    category: "mantiq",
    subcategory: "7-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "5 ta kishi qo'l berib ko'rishdi, har biri qolganlari bilan faqat bir marta. Jami nechta qo'l berish bo'ldi?",
    options: ["20 ta", "10 ta", "5 ta", "25 ta"],
    correctIndex: 1,
    explanation: "Formula: 5 × 4 / 2 = 10 ta qo'l berib ko'rishish."
  },

  // ================= 8-BO'LIM: MANTIQ (61-70) =================
  {
    id: 176,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Xonada 100 ta odam bor: 99% «xo'jayin», 1% «xizmatchi». Nechta «xo'jayin» chiqib ketsa, ularning ulushi 98% bo'ladi?",
    options: ["1 ta", "50 ta", "2 ta", "49 ta"],
    correctIndex: 1,
    explanation: "1 ta xizmatchi 2% bo'lishi uchun jami 50 kishi qolishi kerak (49 xo'jayin + 1 xizmatchi). Demak 50 ta xo'jayin chiqib ketishi lozim."
  },
  {
    id: 177,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "3 kishi 30$ to'ladi (xona 25$, xizmatchi 2$ oldi, 3$ qaytardi). 3×9=27$ + 2$ = 29$. Qolgan 1 dollar qayerda?",
    options: [
      "Xizmatchining cho'ntagida",
      "Yo'qolmagan: 27$ ichida 25$ xona va 2$ xizmatchi puli allaqachon bor (27 + 3 = 30$)",
      "Kassada qolgan",
      "Mehmonxonada yo'qolgan"
    ],
    correctIndex: 1,
    explanation: "27$ ga 2$ qo'shilmaydi, balki 25$ (xona) + 2$ (xizmatchi) = 27$ va qaytarilgan 3$ = 30$."
  },
  {
    id: 178,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "1 dan 100 gacha bo'lgan sonlarda «1» raqami necha marta uchraydi?",
    options: ["20 marta", "21 marta", "19 marta", "11 marta"],
    correctIndex: 1,
    explanation: "1–9: 1 ta; 10–19: 11 ta; 21,31,...,91: 8 ta; 100: 1 ta → jami 21 marta."
  },
  {
    id: 179,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Ko'prikdan 4 kishi (o'tish vaqtlari 1, 2, 5, 10 daqiqa) tunda 1 ta fonar bilan ko'pi bilan 2 kishi bo'lib o'tadi. Eng kamida necha daqiqa ketadi?",
    options: ["19 daqiqa", "17 daqiqa", "18 daqiqa", "15 daqiqa"],
    correctIndex: 1,
    explanation: "(1,2)→2, (1)←1, (5,10)→10, (2)←2, (1,2)→2. Jami: 2 + 1 + 10 + 2 + 2 = 17 daqiqa."
  },
  {
    id: 180,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "12 ta tuxumdan 11 tasi sindi. Nechtasi butun qoldi?",
    options: ["11 ta", "1 ta", "0 ta", "2 ta"],
    correctIndex: 1,
    explanation: "12 tadan 11 tasi sinsa, 1 tasi butun qoladi."
  },
  {
    id: 181,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Agar soat 2 baravar sekin yursa, uning strelkasida 30 daqiqa o'tishi uchun real vaqtda qancha vaqt ketadi?",
    options: ["15 daqiqa", "60 daqiqa (1 soat)", "30 daqiqa", "120 daqiqa"],
    correctIndex: 1,
    explanation: "Soat 2 baravar sekin yurgani uchun 30 daqiqa ko'rsatishi uchun 2 × 30 = 60 daqiqa (1 soat) kerak."
  },
  {
    id: 182,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi sonni o'ziga qo'shganda ham, ko'paytirganda ham bir xil natija chiqadi?",
    options: ["1", "2", "3", "4"],
    correctIndex: 1,
    explanation: "2 + 2 = 4 va 2 × 2 = 4."
  },
  {
    id: 183,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir oilada 2 ota va 2 o'g'il bor, lekin jami 3 kishi. Bu qanday?",
    options: [
      "Biri mehmonga kelgan",
      "Bobo, ota va o'g'il",
      "3 aka-uka",
      "Mumkin emas"
    ],
    correctIndex: 1,
    explanation: "Bobo va ota — 2 ota; ota va nabira — 2 o'g'il; jami 3 kishi."
  },
  {
    id: 184,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Qopda 50 ta qizil va 50 ta ko'k shar bor. Ko'zni yumib, albatta qizil shar chiqarish uchun kamida nechta shar olish kerak?",
    options: ["2 ta", "51 ta", "50 ta", "100 ta"],
    correctIndex: 1,
    explanation: "Eng yomon holatda avval 50 ta ko'k shar chiqadi, 51-si albatta qizil bo'ladi."
  },
  {
    id: 185,
    category: "mantiq",
    subcategory: "8-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir odam 1-qavatdan liftda 10-qavatga chiqadi, lekin 6-qavatgacha chiqib, qolganini piyoda chiqadi. Nega?",
    options: [
      "Lift buzilgan",
      "Bo'yi past bo'lgani uchun 10-qavat tugmasiga qo'li yetmaydi",
      "Sport bilan shug'ullanadi",
      "6-qavatda do'sti yashaydi"
    ],
    correctIndex: 1,
    explanation: "Bo'yi pastligi sababli liftdagi 6-qavatdan yuqori tugmalarga qo'li yetmaydi."
  },

  // ================= 9-BO'LIM: MANTIQ (71-80) =================
  {
    id: 186,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Agar 2 + 3 = 10, 7 + 2 = 63, 6 + 5 = 66 bo'lsa, 8 + 4 = ?",
    options: ["48", "96", "32", "84"],
    correctIndex: 1,
    explanation: "Qoida: (a + b) × a. Shunga ko'ra (8 + 4) × 8 = 12 × 8 = 96."
  },
  {
    id: 187,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Bir xonada 4 kishi bor. Har biri boshqalari bilan bir martadan ko'rishsa, jami nechta ko'rishish bo'ladi?",
    options: ["12 ta", "6 ta", "4 ta", "8 ta"],
    correctIndex: 1,
    explanation: "4 × 3 / 2 = 6 ta ko'rishish bo'ladi."
  },
  {
    id: 188,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "O'zbekcha yozuvda qaysi harfdan vergul/chiziq olib tashlansa ham unli harf bo'lib qolaveradi?",
    options: ["«sh» harfidan", "«o'» harfidan (chizig'i olib tashlansa «o» qoladi)", "«ch» harfidan", "«ng» harfidan"],
    correctIndex: 1,
    explanation: "Yozuvda «o'» belgisidagi vergul/chiziq olib tashlansa, «o» harfining o'zi qoladi."
  },
  {
    id: 189,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "3 ta mushuk 3 ta sichqonni 3 daqiqada tutsa, 100 ta mushuk 100 ta sichqonni necha daqiqada tutadi?",
    options: ["100 daqiqada", "3 daqiqada", "1 daqiqada", "300 daqiqada"],
    correctIndex: 1,
    explanation: "Har bir mushuk 1 ta sichqonni 3 daqiqada tutadi, demak 100 ta mushuk ham 3 daqiqada tutadi."
  },
  {
    id: 190,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Shaharda faqat rostgo'y va yolg'onchilar yashaydi. A deydi: «Men ham, B ham yolg'onchimiz». A va B kim?",
    options: [
      "Ikkisi ham rostgo'y",
      "A — yolg'onchi, B — rostgo'y",
      "Ikkisi ham yolg'onchi",
      "A — rostgo'y, B — yolg'onchi"
    ],
    correctIndex: 1,
    explanation: "A rostgo'y bo'lolmaydi (o'zini yolg'onchi degani uchun); ikkisi ham yolg'onchi bo'lsa A ning gapi rost bo'lib qolardi. Demak A yolg'onchi, B rostgo'y."
  },
  {
    id: 191,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "1 dan 100 gacha bo'lgan barcha butun sonlar yig'indisi nechaga teng?",
    options: ["5000", "5050", "4950", "5500"],
    correctIndex: 1,
    explanation: "Gauss formulasi: 100 × 101 / 2 = 5050."
  },
  {
    id: 192,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "qiyin",
    type: "quiz",
    question: "Poyezd 60 km/soat tezlikda 120 km yo'lni bosib o'tdi, qaytishda 40 km/soat tezlikda yurdi. O'rtacha tezligi nechaga teng?",
    options: ["50 km/soat", "48 km/soat", "45 km/soat", "52 km/soat"],
    correctIndex: 1,
    explanation: "Umumiy masofa 240 km; vaqt: 2 + 3 = 5 soat. O'rtacha tezlik: 240 / 5 = 48 km/soat."
  },
  {
    id: 193,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "9 ta nuqtani 3×3 kvadrat shaklda qo'yib, qalamni uzmasdan faqat 4 ta to'g'ri chiziq bilan tutashtirish mumkinmi?",
    options: [
      "Yo'q, kamida 5 ta chiziq kerak",
      "Ha, chiziqlarni 3×3 kvadrat chegarasidan tashqariga chiqarib chizsa bo'ladi",
      "Faqat 3 ta chiziq bilan bo'ladi",
      "Mumkin emas"
    ],
    correctIndex: 1,
    explanation: "Ha, to'g'ri chiziqlarni 3×3 kvadratning chegarasidan tashqariga cho'zib chizilsa, 4 ta chiziq bilan tutashtirish mumkin."
  },
  {
    id: 194,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "oson",
    type: "quiz",
    question: "Qaysi sonning barcha raqamlari ko'paytmasi 0 ga teng?",
    options: [
      "Faqat 0 ning o'zi",
      "Tarkibida kamida bitta 0 raqami bor har qanday son (masalan: 10, 205, 1000)",
      "Faqat juft sonlarning",
      "Hech qaysi sonning"
    ],
    correctIndex: 1,
    explanation: "Har qanday sonni 0 ga ko'paytirganda natija 0 bo'ladi, shuning uchun tarkibida 0 bor sonlarning raqamlari ko'paytmasi 0 dir."
  },
  {
    id: 195,
    category: "mantiq",
    subcategory: "9-bo'lim: Mantiqiy savollar",
    difficulty: "orta",
    type: "quiz",
    question: "Agar bugun chorshanba bo'lsa, 100 kundan keyin haftaning qaysi kuni bo'ladi?",
    options: ["Payshanba", "Juma", "Shanba", "Dushanba"],
    correctIndex: 1,
    explanation: "100 ni 7 ga bo'lganda qoldiq 2 bo'ladi (100 mod 7 = 2). Chorshanbadan 2 kun keyin — juma."
  }
];
