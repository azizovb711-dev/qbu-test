// 101 ta test ma'lumotlari
const testData = [
    {
        question: "«Falsafa» so‘zining lug‘aviy ma’nosi to‘g‘ri ko‘rsatilgan javobni belgilang?",
        options: [
            "Lotincha, philo – sevaman va sophi – donishmandlik",
            "Yunoncha, phileo – sevaman va sophia – bilish",
            "Yunoncha, phileo – sevaman va sophia – donolik",
            "Lotincha, phileo – sevaman va sophia – donolik"
        ],
        correct: 2
    },
    {
        question: "Falsafa fanining dunyoqarash funksiyalari nimalardan iborat",
        options: [
            "Falsafa insonga o'zini o'zi va olamdagi o'rnini tushunishga yordamlashadi",
            "Falsafa o'z davri madaniyatining refleksiyasini amalga oshiradi",
            "Falsafa mavjud tuzumning kamchiliklariga qarshi kurashish uchun kishilar faoliyatini yo'naltiradi",
            "Falsafa kishilar harakterini yaxshilashga ko'maklashadi"
        ],
        correct: 0
    },
    {
        question: "Dunyoqarash bu –",
        options: [
            "Kishilarda mavjud bilimlar yig'indisi",
            "Insonni olamga va o'ziga nisbatan munosabatini harakterlovchi qarashlar, baholar, emotsiyalar yig'indisi",
            "Inson ongi tomonidan jamiyatda obyektiv mavjud bo'lgan ijtimoiy munosabatlarning in'ikosidir",
            "Shaxsning nuqtai nazarlari yig'indisi"
        ],
        correct: 1
    },
    {
        question: "Diniy dunyoqarashning asosiy belgisi nimadan iborat",
        options: [
            "Olamdagi hodisalarning o'zgarishiga ta'sir o'tkazuvchi g'ayritabiiy kuchlarning mavjudligiga ishonish",
            "Fan yutuqlariga shubha bilan qarash va uning yutuqlarini inkor etish",
            "Inson erkini inkor etish va uning taqdiri avvaldan xudo tomonidan belgilab qo'yilishini e'tirof etish",
            "Yagona yaratuvchi xudoga ishonish"
        ],
        correct: 0
    },
    {
        question: "Xudoning mavjudligini inkor etuvchi yo'nalish qanday nomlanadi",
        options: [
            "Skeptitsizm",
            "Ateizm",
            "Agnostitsizm",
            "Neotomizm"
        ],
        correct: 1
    },
    {
        question: "Ontologiya bu –",
        options: [
            "Borliq va uning fundamental prinsiplari haqidagi ta'limot",
            "To'g'ri fikrlash shakllari haqidagi ta'limot",
            "Jarayonlarning umumiy mohiyatga ega ekanligi haqidagi ta'limot",
            "Fanning mohiyati va tabiati haqidagi ta'limot"
        ],
        correct: 0
    },
    {
        question: "Gnoseologiya bu –",
        options: [
            "Bilishning tabiati va mohiyati haqidagi ta'limot",
            "Fanning rivojlanishi va funksiyalari haqidagi ta'limot",
            "Tafakkurning mantiqiy shakllari va qonunlari haqidagi ta'limot",
            "Olamning mohiyati va tuzilishi haqidagi ta'limot"
        ],
        correct: 0
    },
    {
        question: "Aksiologiya bu –",
        options: [
            "Adolat nazariyasi",
            "Rivojlanish haqidagi ta'limot",
            "Qadriyatlar haqidagi ta'limot",
            "Bir guruh odamlarning boshqalaridan ustunligi haqidagi nazariya"
        ],
        correct: 2
    },
    {
        question: "Falsafaning bilish muammolarini o'rganuvchi bo'limi",
        options: [
            "Ontologiya",
            "Gnoseologiya",
            "Etika",
            "Estetika"
        ],
        correct: 1
    },
    {
        question: "Materialistik falsafaning ta'limotiga ko'ra falsafaning asosiy masalasi",
        options: [
            "Ongning materiyaga munosabati",
            "Hayotning mazmuni",
            "Tabiiy va ijtimoiy olamlarning o'zaro munosabati",
            "Jamiyat rivojlanishining harakatlantiruvchi kuchlari"
        ],
        correct: 0
    },
    {
        question: "Idealizm uchun harakterli bo'lgan ta'kid...",
        options: [
            "Ong birlamchi bo'lib, materiya ongdan mustaqil holda mavjud bo'lmaydi",
            "Materiya va ong ikki ilk ibtido bo'lib bir-biridan mustaqil holda mavjud bo'ladi",
            "Bu qat'iy ziddiyatsiz bo'lgan tabiat haqidagi mulohazalar tizimi",
            "Ong birlamchi bo'lib materiya mavjud emas"
        ],
        correct: 0
    },
    {
        question: "Dualizm uchun harakterli bo'lgan tezis...",
        options: [
            "Materiya va ong ikki ilk ibtido bo'lib bir-biridan mustaqil holda mavjud bo'ladi",
            "Ong birlamchi bo'lib, materiya undan mustaqil ravishda mavjud bo'lmaydi",
            "Bu qat'iy ziddiyatsiz bo'lgan tabiat haqidagi mulohazalar tizimi",
            "Ong birlamchi bo'lib materiya mavjud emas"
        ],
        correct: 0
    },
    {
        question: "Qaysi falsafiy yo'nalish tarafdorlarining ta'kidlashicha 'hech qanday buyumlar mavjud emas. Biz faqat buyumlar haqida gapirishga ko'nikganmiz; haqiqatda esa faqat bizning tafakkurimiz va bizning idrokimiz bilan 'Men'imiz mavjud'dir",
        options: [
            "Subyektiv idealistlar",
            "Dualistlar",
            "Obyektiv idealistlar",
            "Materialistlar"
        ],
        correct: 0
    },
    {
        question: "Quyidagi fikrda qaysi dunyoqarash tipi haqida so'z ketadi: 'O'zida reallik va fantaziyani, tabiiylik va g'ayritabiiylikni, bilim va e'tiqodni, fikr va hissiyotni omuxtalashtirgan dunyoni yaxlit tushunishdir shaklidir'.",
        options: [
            "Mifologiya",
            "Falsafa",
            "Din",
            "Fan"
        ],
        correct: 0
    },
    {
        question: "Xristian va islom ilohiyotida ta'kidlanishicha xudo butun olamni olti kunda yaratgan. Xudoni o'zi esa tanasiz intellekt, mukammal shaxsdir. Bu falsafadagi qaysi yo'nalish ta'limotiga to'g'ri keladi.",
        options: [
            "Obyektiv idealizm",
            "Subyektiv idealizm",
            "Panteizm",
            "Vulgar materializm"
        ],
        correct: 0
    },
    {
        question: "Agnostitsizm bu –",
        options: [
            "Bilish nazariyasidagi olamni monand anglash mumkinligini inkor etuvchi yo'nalish",
            "Inson tajribasiga ishonchsizlik",
            "Olamdagi barcha jarayonlarni o'zaro alaqodorlik va rivojlanishda ko'ruvchi nuqtai nazar",
            "Olamni bilishni ratsional yo'llarini inkor etish"
        ],
        correct: 0
    },
    {
        question: "Olamni bilish imkoniyatini inkor etuvchi ta'limot",
        options: [
            "Agnostitsizm",
            "Materializm",
            "Dogmatika",
            "Pozitivizm"
        ],
        correct: 0
    },
    {
        question: "Buddizm va jaynizmda inson intilishlarining maqsadini anglatuvchi ruhning oliy holati...",
        options: [
            "Nirvana",
            "Sansara",
            "Jen",
            "Dao"
        ],
        correct: 0
    },
    {
        question: "Metodologiya nimani o'rganadi",
        options: [
            "Bilish va o'zgaruvchan faoliyat usullarini",
            "O'zgaruvchan faoliyat usullarini",
            "Borlik to'g'risidagi falsafiy bilim",
            "Olamni anglash, bilish nazariyasi"
        ],
        correct: 0
    },
    {
        question: "O'rta asr falsafasiga oid 'Bilim – bu kuchdir' iborasi qaysi mutafakkirga tegishli",
        options: [
            "Bekon",
            "Geraklit",
            "Pifagor",
            "Dekart"
        ],
        correct: 0
    },
    {
        question: "Qaysi mutafakkir o'z asarida 'Inson o'z tabiatiga ko'ra ijtimoiy tafakkurga ega bo'lgan jonzod' iborasini ishlatgan",
        options: [
            "Aristotel 'Siyosat' asarida",
            "Bekon o'z asarlarida",
            "Alisher Navoiy 'Xamsa'da",
            "Dekart o'z asarlarida"
        ],
        correct: 0
    },
    {
        question: "Sharq mutafakkirlaridan qaysi biriga 'Ikkinchi muallim' unvoniga muyassar bo'lgan?",
        options: [
            "Forobiy",
            "Yassaviy",
            "Moturidiy",
            "Najmiddin Kubro"
        ],
        correct: 0
    },
    {
        question: "Sxolastika so'zining manosi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "O'qish joyi, maktab",
            "Ota",
            "«Himoya qilish»",
            "«Madrasa»"
        ],
        correct: 0
    },
    {
        question: "Antik falsafaning asosiy prinsipi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Kosmosentrizm",
            "Teotsentrizm",
            "Antropotsentrizm",
            "Daulizm"
        ],
        correct: 0
    },
    {
        question: "«Upanishadalar»ning ma'nosi nima?",
        options: [
            "«Sirli bilim»",
            "«To'rt qoida»",
            "«Sirli kitob»",
            "«Katta axloq»"
        ],
        correct: 0
    },
    {
        question: "«Falsafa» atamasini birinchi bo'lib qo'llagan allomu bu...?",
        options: [
            "Pifagor",
            "Arastu",
            "Aflotun",
            "Suqrot"
        ],
        correct: 0
    },
    {
        question: "«Falsafa»ni «hikmatni qadrlash ilmi» deya ta'riflagan mutafakkir kim?",
        options: [
            "Abu Nasr Forobiy",
            "Abu Bakr Roziy",
            "Abu Rayhon Beruniy",
            "Abu Ali ibn Sino"
        ],
        correct: 0
    },
    {
        question: "«Fozil odamlar shahri» asari muallifi kim?",
        options: [
            "Abu Nasr Forobiy",
            "Abu Rayhon Beruniy",
            "Abu Ali Ibn Sino",
            "Abu Bakr Xorazmiy"
        ],
        correct: 0
    },
    {
        question: "Antissientizm falsafasining mohiyati nima?",
        options: [
            "Jamiyat taraqqiyotida fanning rolini inkor etadigan falsafiy oqim",
            "Bu diniy falsafiy ta'limot",
            "Bu inson va uning dunyoda o'zini anglashi haqidagi falsafiy ta'limot",
            "Fanning rolini mutlaqlashtiradigan diniy oqim"
        ],
        correct: 0
    },
    {
        question: "«Kategoriyalar» asarining muallifi kim?",
        options: [
            "Arastu",
            "Immanuil Kant",
            "Ogyust Kont",
            "Fridrix Vilgelm Gegel"
        ],
        correct: 0
    },
    {
        question: "«Patristika» so'zining ma'nosi...?",
        options: [
            "«Ota» («padre»)",
            "«Himoya»",
            "Vatanparvar",
            "Odillik"
        ],
        correct: 0
    },
    {
        question: "«Sistema» deganda nimani tushunasiz?",
        options: [
            "Narsa va hodisalarning bog'lanishi, aloqadorligi, munosabatining tartibi, tadrijiy rivojlanishni ifodalaydi",
            "Narsalarning munosabati, aloqasi, muhim jihatlari, o'zaro bog'lanishlari strukturaviy bog'lanishlarni ifodalaydi",
            "Maxsus, zaruriy, muhim, tartibli tadrijiy rivojlanishni ifodalaydi",
            "Olamda individual namoyon bo'ladigan tadrijiy rivojlanishni ifodalaydi"
        ],
        correct: 0
    },
    {
        question: "Agnostiklar bu...?",
        options: [
            "«Olamni bilish mumkin emas» deb hisoblovchi oqim vakillari",
            "«Bilish bilimning natijasidir» degan qarashni ilgari surgan oqim vakillari",
            "Bilishning shakllari va darajalarini ajratuvchi oqim vakillari",
            "«Olamni bilish mumkin» deb hisoblovchi oqim vakillari"
        ],
        correct: 0
    },
    {
        question: "Aqliy bilish bu ....?",
        options: [
            "Bilishning yuqori bosqichi, faqat insonlargagina xos bo'lgan bilishdir",
            "Barcha tirik mavjudotlarga xos bo'lgan, sezgilar vositasida bilishdir",
            "Bilishning oliy bosqichi, faqat insonlarga xos bo'lgan bilish",
            "Intuitsiya"
        ],
        correct: 0
    },
    {
        question: "Antropologiya nimani o'rganadi?",
        options: [
            "Inson mohiyatini, uning tabiat va jamiyatdagi o'rnini o'rganadi",
            "Tabiat va tabiat hodisalarini o'rganadi",
            "Tabiat va jamiyatning estetik tomonlarini o'rganadi",
            "Jamiyatning iqtisodiy tomonlarini o'rganadi"
        ],
        correct: 0
    },
    {
        question: "Bilish darajalari qaysilar?",
        options: [
            "Quyi, yuqori, oliy",
            "Past, o'rtacha, yuqori",
            "Ilmiy, falsafiy, diniy",
            "Aqliy, ruhiy, hissiy"
        ],
        correct: 0
    },
    {
        question: "Bilish nima?",
        options: [
            "Insonning tabiat, jamiyat va o'zi to'g'risida bilimlar xosil qilishga qaratilgan, aqliy, ma'naviy, faoliyat turi",
            "Bilimning natijasi",
            "Bilish insonni hayvondan ajratib turadigan xislat bo'lib, hissiyotga tayanadigan ilmiy mezon",
            "Insonni bilish imkoniyatlari"
        ],
        correct: 0
    },
    {
        question: "Bilish obyekti bu...?",
        options: [
            "Tadqiqotchi-olim, faylasuf, san'atkor va boshqalarning, umuman insonning bilimlar hosil qilish uchun ilmiy faoliyati qaratilgan narsa, hodisa va munosabatlar",
            "Bilim sohalari, texnik fanlar, insonning bilim bilan shug'ullanishi",
            "Har bir hodisa mohiyatini bir tomondan namoyon bo'lishi",
            "Eng kichik zarralar bilish obyekti va munosabatlari"
        ],
        correct: 0
    },
    {
        question: "Bilish predmeti bu...?",
        options: [
            "Subyektning bilish faoliyati qamrab olgan bilish obyektining ayrim sohalari va tomonlari",
            "Tabiat va jamiyatni o'rganishga qaratilgan yo'nalish",
            "Insonni o'rganishga qaratilgan yo'nalish",
            "Borliqni o'rganishga qaratilgan yo'nalish"
        ],
        correct: 0
    },
    {
        question: "Bilishning subyekti nima?",
        options: [
            "Bilish bilan shug'ullanuvchi va butun insoniyat bilishning subyekti",
            "Tadqiqotchi-olim, faylasuf, san'atkor va boshqalarning, umuman insonning bilimlar hosil qilish uchun ilmiy faoliyati qaratilgan narsa, hodisa va munosabatlar",
            "Jamiyatning muhim elementi bo'lib, faqatgina tabiatshunoslikni o'rganuvchilar",
            "Borliq"
        ],
        correct: 0
    },
    {
        question: "Bilishning falsafiy muammolari bilan shug'ullanadigan falsafiy ta'limot bu...?",
        options: [
            "Gnoseologiya",
            "Sotsiologiya",
            "Ontologiya",
            "Aksiologiya"
        ],
        correct: 0
    },
    {
        question: "Butun dunyo, barcha davlatlar va xalqlarning ishtirokisiz echish mumkin bo'lmagan muammolar qanday muammolar?",
        options: [
            "Umumbashariy muammolar",
            "Mintaqaviy muammolar",
            "Mahalliy muammolar",
            "Individual mummolar"
        ],
        correct: 0
    },
    {
        question: "Gnostiklar bu ...?",
        options: [
            "«Dunyoni bilish mumkin» deb hisoblaydigan faylasuflar",
            "«Dunyoni to'liq bilish mumkin emas» deb hisoblaydigan faylasuflar",
            "«Dunyoni anglash mumkin emas» deb hisoblaydigan faylasuflar",
            "«Dunyoni to'liq o'rganish mumkin emas» deb hisoblaydigan faylasuflar"
        ],
        correct: 0
    },
    {
        question: "Davrlar o'tishi bilan, taraqqiyot rivojlangan sari o'zgarib boradigan haqiqat turi bu...?",
        options: [
            "Nisbiy haqiqat",
            "Mutlaq haqiqat",
            "Mifologik haqiqat",
            "Konkret haqiqat"
        ],
        correct: 0
    },
    {
        question: "Davr o'tishi bilan, taraqqiyot rivojlangan sari o'zgarmaydigan haqiqat turi bu...?",
        options: [
            "Mutlaq haqiqat",
            "Nisbiy haqiqat",
            "Mifologik haqiqat",
            "Konkret haqiqat"
        ],
        correct: 0
    },
    {
        question: "Demokrit fikricha «Olamdagi narsalar asosi ...lardan tashkil topgan?",
        options: [
            "Atomlardan",
            "Sonlardan",
            "Suvdan",
            "Tuproq, suv, havo, olovdan"
        ],
        correct: 0
    },
    {
        question: "Jamiyat moddiy hayoti ehtiyojlariga qaysilar kiradi?",
        options: [
            "Oziq-ovqat, kiyim-kechak, turar joy, moddiy ne'matlar ishlab chiqarish, moddiy boyliklar, tabiiy zahiralar",
            "Kitoblar, texnika va texnologiya, internet",
            "Suv, havo, neft, gaz, oziq ovqatlar",
            "Ma'naviy tadbirlar, ma'rifiy suhbatlar, oziq ovqatlar"
        ],
        correct: 0
    },
    {
        question: "Individual ong bilan ijtimoiy ongning bir-biridan farqi nimada?",
        options: [
            "Individual ongning subyekti alohida shaxs bo'lsa, ijtimoiy ongning subyekti jamiat hisoblanadi",
            "Individual ong bilan ijtimoiy ongning farqi yo'q",
            "Individual ongning subyekti jamiyat, ijtimoiy ongning subyekti alohida shaxs",
            "Individual ongning subyekti xalq, elat, millat bo'lsa, ijtimoiy ong subyekti alohida inson"
        ],
        correct: 0
    },
    {
        question: "In'ikos nima?",
        options: [
            "Voqelikda narsa va hodisalarning inson miyasida aks etishi",
            "Voqelikda narsa va hodisalarning o'lchovi",
            "Voqelikda narsa va hodisalarning o'zaro aloqasi",
            "Voqelikda narsa va hodisalarning mikro va makro tuzilishi"
        ],
        correct: 0
    },
    {
        question: "Qadimgi Hindiston dastlabki yozma manbalari va eposliri?",
        options: [
            "Vedalar, Ramayana, Mahabharata, Kalala va Dimna",
            "Tavrotda, Ramayana, Mahabharata",
            "Injilda, Ramayana, Mahabharata, Kalala va Dimna",
            "Avestoda, Alpomishda"
        ],
        correct: 0
    },
    {
        question: "Qarama-qarshilik birligi va kurashi qonunining mohiyati nimada?",
        options: [
            "Narsa va hodisalarning bir-birini taqozo etuvchi va shu bilan birga inkor etuvchi kuchlarning o'zaro munosabati",
            "Narsa va hodisalarning miqdoriy tarzda namoyon bo'lishi",
            "Narsalarning umumiylii, yaxlitligi, nisbiy barqarorligida",
            "Predmetning hajmi, o'lchovi, og'irligi, harakat tezligida"
        ],
        correct: 0
    },
    {
        question: "Qonun bu…?",
        options: [
            "Olamdagi narsa va hodisalarning muhim, zaruriy, umumiy va takrorlanib turuvchi aloqadorliklarini ifodalaydi",
            "Qonun zaruriy bog'lanishlarni o'rganadi",
            "Qonun aloqadorliklarni, hodisalarni o'rganadi",
            "Narsa va hodisalarning miqdoriy tarzda namoyon bo'lishi"
        ],
        correct: 0
    },
    {
        question: "Metafizika so'zining lug'aviy ma'nosi nima?",
        options: [
            "Grekcha so'z bo'lib 'fizikadan keyin' degan ma'noni anglatadi",
            "Grekcha so'z bo'lib 'uslub' degan ma'noni anglatadi",
            "Yunoncha so'z bo'lib 'uslubiyat' degan ma'noni anglatadi",
            "Lotincha so'z bo'lib 'donishmandlik' degan ma'noni anglatadi"
        ],
        correct: 0
    },
    {
        question: "Mifologiya bu ...?",
        options: [
            "Mif-«afsona», logos-«ta'limot»",
            "Mif-«sarguzasht», logos-«ta'limot»",
            "Mif-«dunyoqarash», logos-«ta'limot»",
            "Mif-«ilohiyat», logos-«ta'limot»"
        ],
        correct: 0
    },
    {
        question: "Neopozitivizm qanday ma'noni anglatadi?",
        options: [
            "Neo–«yangi» va pozitiv – «ijobiy»",
            "Neo-«yangi» va pozitiv- «amaliy»",
            "Pozitiv-«qarshi» va neo-«yangilik»",
            "Neo-«yangi» va pozitiv-«faollik»"
        ],
        correct: 0
    },
    {
        question: "Pifagorchilar ta'limotiga ko'ra olamning asosida nima yotadi?",
        options: [
            "Sonlar",
            "Suv",
            "Havo",
            "Atom"
        ],
        correct: 0
    },
    {
        question: "Plyuralizm qanday ma`noni anglatadi?",
        options: [
            "Lotin tilidan olingan bo'lib 'ko'plik' degan ma'noni anglatadi",
            "Yunoncha 'yakka' degan ma'noni anglatadi",
            "Lotin tilida «ikki» degan ma'noni ifodolaydi",
            "Lotin tilida «jism» degan ma'noni ifodalaydi"
        ],
        correct: 0
    },
    {
        question: "Rivojlanish nima?",
        options: [
            "Orqaga qaytmaydigan, ilgarilama miqdoriy va sifatiy o'zgarishdir",
            "Orqaga qaytmaydigan, sifatiy, shakliy o'zgarish",
            "O'zgarishlarning shakli, muayyan sistema",
            "Olamdagi har qanday o'zgarish"
        ],
        correct: 0
    },
    {
        question: "Sinergetika ta'limotining asoschisi kim?",
        options: [
            "N.Prigojin",
            "Pifagor",
            "Arastu",
            "Abu Nasr Farobiy"
        ],
        correct: 0
    },
    {
        question: "Sistema nima?",
        options: [
            "Sistema-grekcha so'z bo'lib, butunlik, yaxlitlik elementlardan tashkil topgan birikma",
            "Elementlarning funksional faoliyati",
            "Sistema muhim metadalogik faoliyat",
            "Samaradorlikni ta'minlaydigan faoliyat"
        ],
        correct: 0
    },
    {
        question: "F.Nitsshe o'zining 'Zardo'sht tavallosi' asarida qanday g'oya ilgari surilgan?",
        options: [
            "Kuchli shaxslarni tarbiyalash goyasi",
            "Irodasiz kishilarni yetaklash g'oyasi",
            "Mahluqlik g'oyasi",
            "Xalqchillik g'oyasi"
        ],
        correct: 0
    },
    {
        question: "Diniy dunyoqarash...",
        options: [
            "Teologik",
            "Gnoseologik",
            "Sotsiologik",
            "Sofistik"
        ],
        correct: 0
    },
    {
        question: "Haqiqat tushunchasiga berilgan ta'rif qaysi qatorda to'g'ri ifodalangan?",
        options: [
            "Inson bilimining voqeilikka muvofiq kelishidir",
            "Haqiqat nisbiylikka va mustaqillikka ega bo'lgan falsafiy tushuncha",
            "Haqiqat hamisha obyekti va harakterga ega bo'lgan falsafiy tushuncha",
            "Haqiqat konkretlikka ega bo'lgan falsafiy tushuncha"
        ],
        correct: 0
    },
    {
        question: "Harakat turlari qaysilar?",
        options: [
            "Mexanik, fizik, kimyoviy, biologik, ijtimoiy",
            "Ijtimoiy, sotsiologik, biologik, fizik, mexanik",
            "Mexanik, fizik, jismoniy, biologik, madaniy",
            "Mexanik, kimyoviy, biologik, ijtimoiy, jismoniy"
        ],
        correct: 0
    },
    {
        question: "Hindlar 'Veda'ni kim tomonidan aytilgan so'zlar deb biladi?",
        options: [
            "Braxma",
            "Ram",
            "Lakshman",
            "Krishna"
        ],
        correct: 0
    },
    {
        question: "Ekzistensiya so'zining tom ma'nosi nima?",
        options: [
            "Mavjud bo'lmoq",
            "Himoyalanish",
            "Erkinlik",
            "Ihtiyorlik"
        ],
        correct: 0
    },
    {
        question: "Yunon tilida 'baxs va suhbatlashish san'ati' degan ma'nolarni ifodalaydigan falsafiy ta'limot bu…?",
        options: [
            "Dialektika",
            "Materializm",
            "Metafizika",
            "Plyuralizm"
        ],
        correct: 0
    },
    {
        question: "Dunyoqarashning tuzilishi qanday?",
        options: [
            "Dunyoni sezish, idrok etish, tushunish",
            "Dunyoni tasavvur qilish",
            "Axloqni yuksaltirish",
            "Dunyoni tushunish"
        ],
        correct: 0
    },
    {
        question: "Falsafiy dunyoqarash dunyoni nimalarga tayangan holda tushuntiradi?",
        options: [
            "Aql va bilimlarda",
            "Tuyg'ularda",
            "E'tiqodda",
            "Sezgilarda"
        ],
        correct: 0
    },
    {
        question: "Quyidagilardan qaysi biri dialektik bilimlar sohasiga tegishli?",
        options: [
            "Rivojlanish va o'zgarishlar haqidagi ta'limot",
            "Axloq haqidagi ta'limot",
            "Hayot haqidagi ta'limot",
            "Qonunlar va usullarni o'rganuvchi fan"
        ],
        correct: 0
    },
    {
        question: "Materialistlar bu….",
        options: [
            "Olamni azaldan, moddiy deb, ong bu materiyaning mahsuli deyuvchilar",
            "Ongni birinchi o'ringa qo'yuvchilar",
            "Olamning markaziga madaniyatni qo'yuvchilar",
            "Olamning markaziga g'oyani qo'yuvchilar"
        ],
        correct: 0
    },
    {
        question: "Fanning mohiyati bu - ...?",
        options: [
            "Borliq to'g'risidagi obyektiv bilimlarni aniqlash va tizimlashtirish",
            "Borliq to'g'risidagi subyektiv bilimlar",
            "Dalillarsiz aniqlash",
            "Hujjatlarni yig'ish"
        ],
        correct: 0
    },
    {
        question: "Obyektiv dunyoga va insonning undagi o'rniga, odamzotning o'zini qurshagan borliqqa va o'z-o'ziga bo'lgan munosabatiga nisbatan yondashuvlar tizimi, bu - ...",
        options: [
            "Dunyoqarash",
            "Tafakkur",
            "Idrok",
            "Tasavvur"
        ],
        correct: 0
    },
    {
        question: "Falsafiy tafakkur Qadimgi Sharq va G'arbda ijtimoiy ongning dastlabki shakli sifatida qanday ko'rinishda vujudga kelgan?",
        options: [
            "Mifologiya",
            "Ontologik",
            "Gnoseologik",
            "Dialektik"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyoda ma'naviy-falsafiy merosning eng qadimgisi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Avesto",
            "Talmut",
            "Injil",
            "Qur'oni Karim"
        ],
        correct: 0
    },
    {
        question: "'Ezgu fikr, ezgu so'z, ezgu amal' g'oyasi kim tomonidan ilgari surilgan?",
        options: [
            "Zardusht",
            "G'azzoliy",
            "Nasafiy",
            "Navoiy"
        ],
        correct: 0
    },
    {
        question: "Milet maktab asoschisi kim?",
        options: [
            "Fales",
            "Geraklit",
            "Demokrit",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Milet maktabining qaysi namoyondasi olamning asosiga suvni qo'ygan?",
        options: [
            "Fales",
            "Geraklit",
            "Demokrit",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Anaksimen olam asosiga nimni qo'ygan?",
        options: [
            "Havoni",
            "Suvni",
            "Tuproqni",
            "O'tni"
        ],
        correct: 0
    },
    {
        question: "Olam asosiga apeyronni qo'ygan G'arb faylasufi kim?",
        options: [
            "Anaksimandr",
            "Demokrit",
            "Platon",
            "Fales"
        ],
        correct: 0
    },
    {
        question: "'Ayni bir daryoga ikki marta tushishi mumkin emas, ikkinchi marta tushayotgan odamga yangi suvlar oqadi' degan fikr qaysi faylasufga tegishli?",
        options: [
            "Geraklit",
            "Suqrot",
            "Arastu",
            "Platon"
        ],
        correct: 0
    },
    {
        question: "Qadimgi hind falsafiy maktablarining ikki guruhi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Astika va Nastika",
            "Vedanta, Sankxya",
            "Yoga, Vaysheshika",
            "Nyaya va Mimansa"
        ],
        correct: 0
    },
    {
        question: "Dunyo bo'linmas bo'lakchalar (atomlar)dan tashkil topgan, degan ta'limotni ilgari surgan yunon faylasufi kim?",
        options: [
            "Demokrit",
            "Fales",
            "Geraklit",
            "Anaksimen"
        ],
        correct: 0
    },
    {
        question: "Sharq mutafakkirlaridan kim borliq muammosini hal qilishda «Vujudi vojib» va «Vujudi mumkin» ning o'zaro nisbatiga murojaat qiladi?",
        options: [
            "Forobiy",
            "Al – Xorazmiy",
            "At – Termiziy",
            "Beruniy"
        ],
        correct: 0
    },
    {
        question: "... – falsafiy kategoriya sifatida dunyoni, uning butun rang – barangligi va turli – tuman namoyon bo'lish shakllari bilan yaxlit aks ettirish imkonini beradi, bu nima?",
        options: [
            "Borliq",
            "Yo'qlik",
            "Bilish",
            "Harakat"
        ],
        correct: 0
    },
    {
        question: "... – inson va uning faoliyatidan qat'i nazar mavjud bo'lgan narsalar va jarayonlar borlig'i, bu nima?",
        options: [
            "Tabiat borlig'i",
            "Inson borlig'i",
            "Ma'naviy borliq",
            "Ijtimoiy borliq"
        ],
        correct: 0
    },
    {
        question: "Individuallashgan ma'naviy borliq - bu nima?",
        options: [
            "Insonning ichki dunyosi",
            "Insonning tashqi dunyosi",
            "Ijtimoiy makon va vaqt",
            "Jamiyatning ma'naviy hayoti"
        ],
        correct: 0
    },
    {
        question: "Falsafaning qaysi sohasida borliq va yo'qlik, mavjudlik va nomavjudlik muammolariga doir masalalar o'rganiladi?",
        options: [
            "Ontologiyada",
            "Gnoseologiyada",
            "Aksiologiyada",
            "Ijtimoiy falsafada"
        ],
        correct: 0
    },
    {
        question: "Ontologiya tushunchasini falsafada birinchi bor kim qo'llagan?",
        options: [
            "X.Volf",
            "D.Yum",
            "J.Berkli",
            "I.Kant"
        ],
        correct: 0
    },
    {
        question: "Dunyoni tushunish zamirida yotuvchi, nisbatan barqaror va mustaqil holda mavjud mohiyat nima deb atalad?",
        options: [
            "Substansiya",
            "Shakl",
            "Vaqt",
            "Harakat"
        ],
        correct: 0
    },
    {
        question: "Falsafa tarixida dualizmning yorqin vakili sifatida o'rin olgan faylasuf kim?",
        options: [
            "R.Dekart",
            "Gegel",
            "Shelling",
            "Spinoza"
        ],
        correct: 0
    },
    {
        question: "Monizm ta'limotiga to'g'ri ta'rif berilgan qatorni ko'rsating?",
        options: [
            "Dunyoning narsalar va hodisalar rang – barangligi bir substansiyadan iborat",
            "Dunyoning negizida ikkita emas undan ko'proq mohiyat bor",
            "Birinchi asos sifatida ikkita substansiya olingan falsafiy yondashuv",
            "Dunyoning to'rt asosi haqidagi ta'limot"
        ],
        correct: 0
    },
    {
        question: "'Men fikrlayapman demak, demak men mavjudman' iborasi muallifi kim?",
        options: [
            "Dekart",
            "Spinoza",
            "Kant",
            "F.Nitsshe"
        ],
        correct: 0
    },
    {
        question: "Tabiiy jarayonlar va hodisalar holatlarining har qanday o'zgarishi bu - ...",
        options: [
            "Harakat",
            "Taraqqiyot",
            "Rivojlanish",
            "O'zgarish"
        ],
        correct: 0
    },
    {
        question: "Elementar zarrachalar, maydon va atomlarning harakati qanday harakat hisoblanadi?",
        options: [
            "Fizik harakat",
            "Ximik harakat",
            "Biologik harakat",
            "Ijtimoiy harakat"
        ],
        correct: 0
    },
    {
        question: "Atomlar va molekulalarning harakati qanday harakat xisoblanadi?",
        options: [
            "Ximiyaviy",
            "Biologik",
            "Fizik",
            "Ijtimoiy"
        ],
        correct: 0
    },
    {
        question: "Insonning ongli faoliyati, inson tafakkuri, ijtimoiy guruhlarning faoliyati, o'zaro munosabatlari, jamiyat miqyosidagi ijtimoiy fikrlar harakatning qanday turiga kiradi?",
        options: [
            "Ijtimoiy harakat",
            "Biologik harakat",
            "Fizik harakat",
            "Ximik harakat"
        ],
        correct: 0
    },
    {
        question: "'Ekologiya' atamasi etimologik jihatdan yunoncha oikos va logos so'zlaridan kelib chiqqan bo'lib, oikos-bu....",
        options: [
            "Uy, boshpana",
            "Tabiat",
            "O'simlik",
            "Ta'limot"
        ],
        correct: 0
    },
    {
        question: "'Tabiatga salbiy antropogen ta'sir darajasi ortida tabiiy muhit tanazzuli orqaga qaytarib bo'lmaydigan xususiyat kasb etadigan holat... deyiladi.'",
        options: [
            "Ekologik tanglik",
            "Ekologik rivojlanish",
            "Ekologik o'sish",
            "Ekologik sakrash"
        ],
        correct: 0
    },
    {
        question: "'Noosfera' bu— ?",
        options: [
            "Aql-idrok sohasi",
            "Tabiiy bilim sohasi",
            "Ijtimoiy soha",
            "Iqtisodiy rivojlanish sohasi"
        ],
        correct: 0
    },
    {
        question: "Gumanizm so'zining ma'nosi?",
        options: [
            "Insonparvarlik",
            "Mehnatsevarlik",
            "Tinchliksevarlik",
            "Milliylik"
        ],
        correct: 0
    },
    {
        question: "Ong va ong osti hodisalarni ilk bor mufassal o'rgangan faylasuf kim?",
        options: [
            "Z.Freyd",
            "K.Yung",
            "D.Yum",
            "E.Fromm"
        ],
        correct: 0
    },
    {
        question: "'O'zingni bilsang, olamni bilasan' degan ibora qaysi muallif qalamiga mansub?",
        options: [
            "Suqrot",
            "Aflotun",
            "Aristotel",
            "Demokrit"
        ],
        correct: 0
    },
    {
        question: "'Dialektika' so'zining ma'nosini toping.",
        options: [
            "yun. Dialektika – suhbat qurish san'ati",
            "yun. Dialektika – sezgi, xis-tuyg'u",
            "yun. Dialektika – ong",
            "yun. Dialektika – ongsizlik"
        ],
        correct: 0
    },
    {
        question: "Dialektika kategoriyalarini tizimga solish va formal mantiqiy fikrlashning umumiy qonunlarini ishlab chiqishga urinish kimning ijodi bilan bog'liq?",
        options: [
            "Arastu",
            "Aflotun",
            "Suqrot",
            "Demokrit"
        ],
        correct: 0
    },
    {
        question: "'Sof aqlning tanqidi' asarining muallifi kim?",
        options: [
            "Kant",
            "Fixte",
            "Shelling",
            "Gegel"
        ],
        correct: 0
    },
    {
        question: "Falsafada 'narsa o'zida' g'oyasi kimga tegishli?",
        options: [
            "Kant",
            "Shelling",
            "Gegel",
            "Fixte"
        ],
        correct: 0
    },
    {
        question: "Subyektning bilish faoliyati qaratilgan narsa yoki xodisa bu ...?",
        options: [
            "Obyekt",
            "Makon",
            "Zamon",
            "Tushuncha"
        ],
        correct: 0
    },
    {
        question: "Ratsionalizm bu...",
        options: [
            "Aqliy bilim",
            "Xissiy bilim",
            "Emperik bilim",
            "Tajribaviy bilim"
        ],
        correct: 0
    },
    {
        question: "Ilmiy bilish darajalarini ko'rsating.",
        options: [
            "Empirik va nazariy",
            "Xissiy va amaliy",
            "Transendental va aqliy",
            "Empirik va amaliy"
        ],
        correct: 0
    },
    {
        question: "Falsafa metodlari qaysilar?",
        options: [
            "Dialetika, metafizika, sofistika, eklektika, sinergetika",
            "Tarixiy, obyektiv, subyektiv",
            "Doimiy, vaqtinchalik, mavsumiy",
            "Analiz, induksiya, deduksiya"
        ],
        correct: 0
    },
    {
        question: "'Sinergetika' so'zining ma'nosi?",
        options: [
            "Kelishuv, hamkorlik, o'zaro ta'sir",
            "Yurakdan, chin dildan degani",
            "O'ylamoq, hayol surmoq",
            "Kuzatish, chuqur tahlil qilish"
        ],
        correct: 0
    },
    {
        question: "'Madaniyat' so'zining ma'nosi qaysi javobda to'g'ri keltirilgan?",
        options: [
            "Arabcha 'madina' shahar degani",
            "Davlat so'zidan olingan",
            "Inglizcha 'uy' degani",
            "Lotincha 'kitob' so'zidan olingan"
        ],
        correct: 0
    },
    {
        question: "Harakat shakllari nechtaga bo'linadi?",
        options: [
            "5",
            "4",
            "3",
            "2"
        ],
        correct: 0
    },
    {
        question: "Dunyoda mavjud barcha jismlar makonlar necha o'lchamga ega?",
        options: [
            "3",
            "4",
            "5",
            "2"
        ],
        correct: 0
    },
    {
        question: "Borliqning shakllari nechtaga bo'linadi?",
        options: [
            "4 ta",
            "3 ta",
            "2 ta",
            "5 ta"
        ],
        correct: 0
    },
    {
        question: "'Ekzistensial falsafa' qachon paydo bo'lgan?",
        options: [
            "XX asrning 30 yillarida",
            "XIX asrning 30 yillarida",
            "XII asrning 30 yillarida",
            "XXI asrning boshlarida"
        ],
        correct: 0
    },
    {
        question: "'Oqib turgan daryoga ikki marta tushib bo'lmaydi' degan fikr asoschisi:",
        options: [
            "Geraklit",
            "Arastu",
            "Aflotun",
            "Epikur"
        ],
        correct: 0
    },
    {
        question: "Atomistik nazariyaga asos solgan qadimgi yunon faylasufi?",
        options: [
            "Demokrit",
            "Pifagor",
            "Anaksimen",
            "Lukresiy"
        ],
        correct: 0
    },
    {
        question: "Olamdagi barcha narsa-hodisalarning sababi o't (olov)deb hisoblagan faylasuf?",
        options: [
            "Geraklit",
            "Sokrat",
            "Levklipp",
            "Anaksimen"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyo mutafakkirlaridan 'Muallimi as-soniy' (Ikkinchi muallim') unvoniga sazovor bo'lgan?",
        options: [
            "Forobiy",
            "Ibn Sino",
            "Beruniy",
            "Farg'oniy"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyoda keng tarqalgan tasavvuf tariqatlarining asoschilari qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Yassaviy, Naqshband, Kubro",
            "Farg'oniy, Marg'inoniy, Naqshband",
            "Moturudiy, Xos Hojib, Yassaviy",
            "Zamahshariy, Firdavsiy, Kubro"
        ],
        correct: 0
    },
    {
        question: "'Dil ba yoru dast ba kor' iborasi kimga tegishli?",
        options: [
            "Bahovuddin Naqshband",
            "Yusuf Xos Hojib",
            "Abduholiq G'ijduvoniy",
            "Ahmad Yugnakiy"
        ],
        correct: 0
    },
    {
        question: "Alisher Navoiy asarlari to'g'ri berilgan javob?",
        options: [
            "'Lisonut tayr', 'Mahbubul qulub', 'Majolisun nafois'",
            "'Majolisun nafois', 'Qobusnoma', 'Najot'",
            "'Hibatul haqoyiq', 'Siyosatnoma', 'Irfon'",
            "'Mantiqut tayr', 'Tazkirat ush-shuaro', 'Chor unsur'"
        ],
        correct: 0
    },
    {
        question: "Tomizm falsafasining asoschisi kim?",
        options: [
            "Foma Akvinskiy",
            "Jak Mariten",
            "Pper Abelyar",
            "Gobbs"
        ],
        correct: 0
    },
    {
        question: "Fan mavjud barcha muammolarni hal etishi mumkinligini, ilmiy taraqqiyotning ijobiyligini asoslovchi hozirgi zamon falsafiy oqimi?",
        options: [
            "Ssientizm",
            "Neotomizm",
            "Ekzistensializm",
            "Pragmatizm"
        ],
        correct: 0
    },
    {
        question: "Ilm yetmagan joyda e'tiqodni qo'llash kerak. Bu g'oyani ifodalovchi hozirgi zamon falsafiy oqimi?",
        options: [
            "Neotomizm",
            "Neokantchilik",
            "Neopozitivizm",
            "Germinevtika"
        ],
        correct: 0
    },
    {
        question: "Yevropa falsafasida empirizm oqimi asoschisi, 'kuch - bilimdadir' iborasining muallifi?",
        options: [
            "Frensis Bekon",
            "Deni Didro",
            "Gelvesiy",
            "Golbax"
        ],
        correct: 0
    },
    {
        question: "Fazo tushunchasi quyidagilarni ifodalaydi:",
        options: [
            "narsalarning ko'lami, hajmi, o'zaro joylashish tartibi",
            "narsalarning uzunligini",
            "narsalarning katta-kichikligini",
            "yuqoridagilarning hammasi"
        ],
        correct: 0
    },
    {
        question: "Bilish bosqichlari qaysi qatorda berilgan?",
        options: [
            "hissiy bilish, aqliy bilish",
            "Sezgi, tushuncha, hissiy idrok",
            "aqliy bilish, tasavvur, xayol",
            "xulosa, tushuncha, tasavvur"
        ],
        correct: 0
    },
    {
        question: "Bilish jarayoni quyidagilarni ochishga qaratilgan",
        options: [
            "Haqiqatni",
            "Praktikani",
            "Voqealar tartibini",
            "Tarixiy hodisalarni"
        ],
        correct: 0
    },
    {
        question: "Haqiqat, bu:",
        options: [
            "narsa - hodisa to'g'risidagi bilimning ularga mos kelishi",
            "adolat to'g'risidagi fikr",
            "narsa - hodisalarning realligini his etish",
            "narsa - hodisalar to'g'risidagi ma'lumot"
        ],
        correct: 0
    },
    {
        question: "Nisbiy haqiqat, bu",
        options: [
            "bilish jarayonida to'ldirilishi mumkin bo'lgan bilim",
            "davr o'tishi bilan o'zgarmaydigan bilim",
            "nazariy bilim",
            "vaqtinchalik tasavvurlar"
        ],
        correct: 0
    },
    {
        question: "Obyektiv haqiqat, bu:",
        options: [
            "mazmuni inson va insoniyatga bog'liq bo'lmagan bilim",
            "mazmuni inson va insoniyatga bog'liq bo'lgan bilim",
            "mazmuni tabiatni aks etiradigan bilim",
            "mazmuni insonlarning hayotini aks etdiradigan bilim"
        ],
        correct: 0
    },
    {
        question: "Mutloq haqiqat, bu -",
        options: [
            "har tomonlama to'liq, aniq, mukammal, rad etib bo'lmaydigan bilim",
            "diniy haqiqat",
            "mavhum fikrlar",
            "har tomonlama to'liq"
        ],
        correct: 0
    },
    {
        question: "Barcha fanlar uchun xos bo'lgan metodlar, bu -",
        options: [
            "eng umumiy ilmiy metodlar",
            "hususiy ilmiy metodlar",
            "umumiy ilmiy metodlar",
            "fanlarni o'qitish metodikasi"
        ],
        correct: 0
    },
    {
        question: "Borliq muammosini o'rganadigan falsafaning sohasi?",
        options: [
            "Ontologiya",
            "Gnoseologiya",
            "Metodologiya",
            "Praksiologiya"
        ],
        correct: 0
    },
    {
        question: "Dialektik inkorning ma'nosi",
        options: [
            "yangining eski bag'rida vujudga kelishi, eskiga ijodiy munosabat",
            "so'zda 'yo'q' deyish degani",
            "o'zgalarni tan olmaslik",
            "ziddiyatlarni faqat so'zda tan olish"
        ],
        correct: 0
    },
    {
        question: "'Dunyoqarash' tushunchasiga berilgan to'g'ri javob:",
        options: [
            "olam to'g'risida umumlashtirilgan bilimlar majmui",
            "inson tomonidan hayolda yaratilgan obrazlar",
            "tabiat va jamiyat to'g'risidagi kundalik fikrlar",
            "odamning tasavvurlari"
        ],
        correct: 0
    },
    {
        question: "Antropologiya fani nimani o'rganadi?",
        options: [
            "insonni o'rganadi",
            "jonli mavjudotlarning barchasini o'rganadi",
            "tabiat hodisalarini o'rganadi",
            "jonsiz tabiatni o'rganadi"
        ],
        correct: 0
    },
    {
        question: "Faqat sababiy bog'lanishlar orqali dunyoning falsafiy manzarasini yoritib beruvchi oqim nima deb nomlanadi?",
        options: [
            "determinizm",
            "anarxizm",
            "nigilizm",
            "fatalizm"
        ],
        correct: 0
    },
    {
        question: "Ratsionalizm ta'limotining tub mohiyati nima?",
        options: [
            "bilishda aqlning roli hal qiluvchi ahamiyatga ega deb hisoblovchi ta'limot",
            "bilishda sezgi a'zolarini hal qiluvchi ahamiyatini e'tirof etuvchi ta'limot",
            "dunyoni bilish mumkin deb hisoblaydigan ta'limot",
            "umuminsoniy manfaatlarning ustuvorligini tan oluvchi ta'limot"
        ],
        correct: 0
    },
    {
        question: "Sensualizm va uning mohiyati nima?",
        options: [
            "bilishda sezgi a'zolarining hal qiluvchi ahamiyatini e'tirof etuvchi ta'limot",
            "bilishda aqlning roli hal qiluvchi ahamiyatga ega deb hisoblovchi ta'limot",
            "dunyoni bilish mumkinligini inkor etuvchi ta'limot",
            "milliy va umuminsoniy manfaatlarning mushtarakligi hamda ularning ustuvorligini tan oluvchi ta'limot"
        ],
        correct: 0
    },
    {
        question: "Shaxs erkinligi nima?",
        options: [
            "kishilar tomonidan anglab olingan zarurat",
            "kishi faoliyati uchun cheklanmagan imkoniyat",
            "kishining ichki dunyosi",
            "o'zining konstitusion xuquqlarini anglash"
        ],
        correct: 0
    },
    {
        question: "Ijtimoiy taraqqiyot va uning mezoni deganda Zardusht ta'limotida nima asos qilib olingan?",
        options: [
            "ezgulik va yovuzlik kuchlari o'rtasidagi ziddiyat",
            "diniy ibodatga amal qilish darajasi",
            "dunyoni anglash darajasi",
            "axloq normalariga amal qilish darajasi"
        ],
        correct: 0
    },
    {
        question: "Ijtimoiy muhitda tabiiy qonunlar hukm suradi deb hisoblaydigan falsafiy oqim?",
        options: [
            "Naturfilosofiya",
            "Panteizm",
            "Deizm",
            "Neorealizm"
        ],
        correct: 0
    },
    {
        question: "'Umumiy nisbiylik nazariyasi' ta'limotining asoschisi kim?",
        options: [
            "Eynshteyn",
            "I.Nyuton",
            "N.Bor",
            "R.Ernest"
        ],
        correct: 0
    },
    {
        question: "Pratogor, Suqrot, va Platon aytganidek falsafa bu - ... ?",
        options: [
            "Ishontirish emas, to'g'ri fikrlash san'atidir",
            "Falsafa olamni bilish",
            "Umumiylikni o'rganuvchi fan",
            "Ishontirish o'rgatuvchi fan"
        ],
        correct: 0
    },
    {
        question: "Falsafaning qaysi funksiyasida 'Haqiqat nima? Uning me'zonlari qanday?' degan savollar beriladi?",
        options: [
            "Gnoseologik funksiyada",
            "Dunyoqarash funksiyasida",
            "Mifologik funksiyasi",
            "Integrativ funksiyasi"
        ],
        correct: 0
    },
    {
        question: "Antik falsafaning asosiy savoli?",
        options: [
            "Dunyo nimadan yaratilgan?",
            "Hayot yashashga arziydimi?",
            "Inson nima?",
            "Xudoning borligini qanday asoslash mumkin?"
        ],
        correct: 0
    },
    {
        question: "Falsafaning predmeti bu?",
        options: [
            "Olamning yaxlit birligi",
            "Borliq",
            "Inson",
            "Fan"
        ],
        correct: 0
    },
    {
        question: "Dunyoqarashning qaysi shakllari e'tiqod va tuyg'ularga tayangan?",
        options: [
            "Mifologik va diniy dunyoqarash",
            "Falsafiy dunyoqarash",
            "Ilmiy dunyoqarash",
            "Kundalik dunyoqarash"
        ],
        correct: 0
    },
    {
        question: "Monoteizm bu?",
        options: [
            "Yakka xudolik",
            "Ko'p xudolik",
            "Xudosizlik",
            "Ruhlarga sig'inish"
        ],
        correct: 0
    },
    {
        question: "Magiya bu?",
        options: [
            "Ruhlar va ins-jinslarga sig'inish",
            "Hayvonlarga sig'inish",
            "Odamlarga sig'inish",
            "Yomg'irga sig'inish"
        ],
        correct: 0
    },
    {
        question: "Fetishizm bu?",
        options: [
            "U yoki bu predmetni odamlar hayotida ta'sir ko'rsatish deb sig'inish",
            "Odamlarga sig'inish",
            "Ruxlar va tabiat kuchlariga sig'inish",
            "Bulutlarga sig'inish"
        ],
        correct: 0
    },
    {
        question: "Mif atamasi qanday ma'nolarni anglatadi?",
        options: [
            "Rivoyat, afsona",
            "San'at, voqea",
            "O'yin, san'at",
            "Afsona, urush"
        ],
        correct: 0
    },
    {
        question: "Dunyoni sezish bu?",
        options: [
            "Bu o'zini qurshagan dunyoni sezgilar yordamida hissiy idrok etish",
            "Faqat obyektlarni anglash",
            "Inson o'zini tushunish",
            "Aql yordamida tushunish"
        ],
        correct: 0
    },
    {
        question: "Quyosh tutilishini bashorat qila olgan faylasuf kim?",
        options: [
            "Fales",
            "Anaksimandr",
            "Anaksimen",
            "Geraklit"
        ],
        correct: 0
    },
    {
        question: "Aksiologiya qanday fan?",
        options: [
            "Falsafaning qadriyatlarni o'rganish bilan shug'ullanuvchi alohida bo'limi",
            "An'analarni o'rganuvchi fan",
            "Urf - odatlarni o'rganuvchi fan",
            "Marosimlarni o'rganuvchi fan"
        ],
        correct: 0
    },
    {
        question: "Qaysi falsafiy konsepsiya tarafdorlari insonni uning tabiiy, biologik asosidan kelib chiqib tushuntirishga harakat qiladi",
        options: [
            "Biologizatorlik konsepsiya",
            "Sosiologizatorlik konsepsiyasi",
            "Ekzistensializm konsepsiyasi",
            "Kosmosientrizm konsepsiyasi"
        ],
        correct: 0
    },
    {
        question: "Inson tabiatini ijtimoiy munosabatlarda ko'rishga harakat qiladigan ta'limot?",
        options: [
            "Sosiologizatorlik konsepsiyasi",
            "Ekzistensializm konsepsiyasi",
            "Kosmosientrizm konsepsiyasi",
            "Biologizatorlik konsepsiya"
        ],
        correct: 0
    },
    {
        question: "Qaysi faylasuf tarixga mutloq ruh, amaliy aql taraqqiyoti sifatida yondashadi?",
        options: [
            "Gegel",
            "Kant",
            "Didro",
            "Kandorse"
        ],
        correct: 0
    },
    {
        question: "Sosiologiyaning fan sifatidagi asoschisini aniqlang?",
        options: [
            "O.Kont",
            "T.Kun",
            "Kant",
            "Gegel"
        ],
        correct: 0
    },
    {
        question: "Individual ong bu...",
        options: [
            "Ayrim insonda uning yashash sharoiti va ruhiy xususiyatlari ta'sirida shakllanadigan dunyoning subyektiv obrazi",
            "Dunyoning obyektiv obrazi",
            "Ommaviy ong turi",
            "Ijtimoiy ong"
        ],
        correct: 0
    },
    {
        question: "Etnik birliklarning ilk shaklini aniqlang?",
        options: [
            "Urug'",
            "Oila",
            "Individ",
            "Mahalla"
        ],
        correct: 0
    },
    {
        question: "Davlat qurilish shakliga ko'ra...",
        options: [
            "Unitar, federativ va konfederativ",
            "Monarxiya",
            "Respublika",
            "Unitar va monarxiya"
        ],
        correct: 0
    },
    {
        question: "Davlat boshqaruv shakliga ko'ra...",
        options: [
            "Monarxiya va respublikaga bo'linadi",
            "Unitar",
            "Federativ",
            "Unitar va federativ"
        ],
        correct: 0
    },
    {
        question: "Semiotika nimani o'rgatadi?",
        options: [
            "Belgilar va belgili tizimlarning xossalarini o'rganish",
            "Hatti – harakatlarni",
            "Tafakkur qonunlarini",
            "Grammatik qoidalar"
        ],
        correct: 0
    },
    {
        question: "'Simvol' so'zining ma'nosi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Yunoncha 'ramz', 'shartli belgi'",
            "Yunoncha, 'o'xshatish'",
            "Yunoncha, 'qiyoslash, o'lchash'",
            "Yunoncha, 'o'lchash'"
        ],
        correct: 0
    },
    {
        question: "Dialektika so'zini fanga kim kiritgan?",
        options: [
            "Suqrot",
            "Arastu",
            "Platon",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Bilishning negizini tashkil etuvchi asosiy tushunchalardan biri bu - …?",
        options: [
            "Amaliyot",
            "Tarix",
            "Sanoat",
            "Adabiyot"
        ],
        correct: 0
    },
    {
        question: "Amaliyotning tarkibiy qismlari qaysi javobda to'g'ri berilgan?",
        options: [
            "Maqsad, maqsadga muvofiq faoliyat, amaliyot vositalalari, amaliy harakat obyekti, harakat natijasi",
            "Vosita, inson, obyekt",
            "Vijdon, burch, inson",
            "Inson, obyekti, subyekt, jamiyat"
        ],
        correct: 0
    },
    {
        question: "Amaliyotning asosiy shakli qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Mehnat",
            "Mulohaza",
            "Tafakkur",
            "Kuzatish"
        ],
        correct: 0
    },
    {
        question: "Hodisalar va holatlar ahamiyatini bevosita his etish qanday nomlanadi?",
        options: [
            "Emosiya",
            "Ishonch",
            "Asos",
            "Shubha"
        ],
        correct: 0
    },
    {
        question: "Bilimning mutloq qadriyati – ?",
        options: [
            "Haqiqat",
            "Shubha",
            "Ishonch",
            "Ideal"
        ],
        correct: 0
    },
    {
        question: "Empirik bilish shakllarini sanab o'ting?",
        options: [
            "Kuzatish, eksperiment, ilmiy dalillash",
            "Modellashtirish tarixiy analogiya, bashorat",
            "ilmiy muammo, muammoli vaziyat, tarixilik",
            "Gipoteza, paradigma, nazariya"
        ],
        correct: 0
    },
    {
        question: "Empirik bilishning qaysi shakli tabiatning o'zida mavjud narsalar va hodisalarni qayd tadi?",
        options: [
            "Kuzatish",
            "Eksperiment",
            "Ilmiy dalillash",
            "Modellashtirish"
        ],
        correct: 0
    },
    {
        question: "Gipotezaga to'g'ri ta'rif berilgan qatorni belgilang?",
        options: [
            "Yangi dalillarning mohiyatini tushuntiruvchi qonun mavjudligi haqidagi asosli taxmindir",
            "Hodisalarning muayyan turkumi bu turkumdagi hodisalarning mohiyati va ularga nisbatan amal qiladigan borliq qonunlari haqidagi bilimlarning mantiqiy asoslangan tizimidir",
            "Borliqning eng muhim tomonlari, xossalari va munosabatlarini aks ettiruvchi umumiy tushunchalaridir",
            "Fan tarixning muayyan davrida uning rivojlanishini belgilovchi barqaror tamoyillar nazariyalar va metodlar majmui"
        ],
        correct: 0
    },
    {
        question: "Paradigma tushunchasini bilish nazaryaisiga kiritgan faylasuf nomini toping?",
        options: [
            "T.Kun",
            "D.Yum",
            "K.Popper",
            "K.Bort"
        ],
        correct: 0
    },
    {
        question: "Haqiqatni mantiqiy dalillar yordamisiz anglab yetish qobiliyati nima deb ataladi?",
        options: [
            "Intuitsiya",
            "Xulosa",
            "Tafakkur",
            "Sezgi"
        ],
        correct: 0
    },
    {
        question: "Bilim bu - ...?",
        options: [
            "Haqiqatga mos keladigan va asoslangan ishonchdir",
            "Bilim - yolg'on ma'lumot",
            "Hali asoslanmagan fikr",
            "Haqiqatga mos kelmaydigan fikr"
        ],
        correct: 0
    },
    {
        question: "Fan va falsafa kategoriyalarining farqi nimada?",
        options: [
            "Falsafiy kategoriyalar o'ta keng tushunchalardir",
            "Fan kategoriyalari o'ta ma'noli",
            "Falsafa kategoriyalari juda oz",
            "Fan kategoriyalari irrasionallikni tan oladi"
        ],
        correct: 0
    },
    {
        question: "Mantiqda mazmun tushunchasi qanday ma'noni anglatadi?",
        options: [
            "Mazmun uning muhim belgilari majmuini anglatadi",
            "Predmetning zid tomonlarini talqin qiladi",
            "Narsaning o'xshash tomonlarini ifodalaydi",
            "Shaklning aksi"
        ],
        correct: 0
    },
    {
        question: "Agnostiklarning eng yirik vakili kim?",
        options: [
            "Kant",
            "Shelling",
            "Gegel",
            "Fixte"
        ],
        correct: 0
    },
    {
        question: "Qarama-qarshilik bu - …?",
        options: [
            "Predmetning bir-birini istisno etuvchi va bir-birini nazarda tutuvchi tomonlaridir",
            "Miqdor va sifat o'zgarishlarining bir-biriga o'tishi",
            "Obyektiv dunyoning aksariyat yoki hatto barcha narsalari, hodisalari va jarayonlari bo'ysunadi",
            "Narsalar, hodisalarning bir holatdan boshqa holatga o'tishi"
        ],
        correct: 0
    },
    {
        question: "Jamiyat va tabiatning o'zaro aloqasida insonning oqilona faoliyati eng muhim omilga aylanadigan holatga erishishi qanday ataladi?",
        options: [
            "Noosfera",
            "Atmosfera",
            "Gidrosfera",
            "Litosfera"
        ],
        correct: 0
    },
    {
        question: "Falsafada turli jismlarning makonda mexanik siljishi, tabiiy jarayonlar va hodisalar holatlarining har qanday o'zgarishi nima deyiladi?",
        options: [
            "Harakat",
            "Rivojlanish",
            "Zamon",
            "O'sish"
        ],
        correct: 0
    },
    {
        question: "Birinchi asos sifatida ikkita substansiya olingan falsafiy yondashuv nima deb ataladi?",
        options: [
            "Dualizm",
            "Totemizm",
            "Fetishizm",
            "Deizm"
        ],
        correct: 0
    },
    {
        question: "Dunyoning negizida ikkita emas balki undan ko'proq mohiyat borligini tan oluvchi ta'limot?",
        options: [
            "Plyuralizm",
            "Dualizm",
            "Deizm",
            "Monizm"
        ],
        correct: 0
    },
    {
        question: "'Hamma narsa sondir' kimning fikri?",
        options: [
            "Pifagor",
            "Fales",
            "Anaksimandr",
            "Ksenofan"
        ],
        correct: 0
    },
    {
        question: "Faylasuflar orasida birinchi bo'lib, borliqni kategoriya sifatida kim tavsifladi?",
        options: [
            "Parmenid",
            "Anaksimandr",
            "Fales",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Falsafada borliq va yo'qlik o'rtasidagi o'zaro aloqa qanday?",
        options: [
            "Dialektik",
            "Ziddiyatli",
            "Chambarchas",
            "Aloqa yo'q"
        ],
        correct: 0
    },
    {
        question: "'Mantiq' atamasi qanday ma'noni anglatadi?",
        options: [
            "Arabcha so'z bo'lib 'fikr', 'so'z', 'aql', 'qonuniyat' degan ma'noni anglatadi",
            "Lotincha so'z bo'lib 'fikr', 'so'z', 'aql', 'qonuniyat' degan ma'noni anglatadi",
            "Arabcha so'z bo'lib 'ma'nolar majmui', 'ma'no', 'mani' degan ma'noni anglatadi",
            "Arabcha so'z bo'lib 'tushuncha', 'hukm', 'mulohaza', degan ma'noni anglatadi"
        ],
        correct: 0
    },
    {
        question: "Mantiq ilmining o'rganish obyektini nima?",
        options: [
            "Tafakkur",
            "Xissiyot",
            "Axloq",
            "Nafosat"
        ],
        correct: 0
    },
    {
        question: "'Tafakkur' atamasi qanday ma'noni anglatadi?",
        options: [
            "'Tafakkur' arabcha so'z bo'lib, o'zbek tilidagi 'fikrlash', 'aqliy bilish' so'zlarining sinonimi sifatida qo'llaniladi",
            "'Tafakkur' arabcha so'z bo'lib, o'zbek tilidagi 'xis qilish', 'xis etiladigan' so'zlarining sinonimi sifatida qo'llaniladi",
            "'Tafakkur' arabcha so'z bo'lib, o'zbek tilidagi 'bilim', 'ruxiyat' so'zlarining sinonimi sifatida qo'llaniladi",
            "'Tafakkur' lotincha so'z bo'lib, o'zbek tilidagi 'fikrlash', 'aqliy bilish' so'zlarining sinonimi sifatida qo'llaniladi"
        ],
        correct: 0
    },
    {
        question: "Tafakkur bilishning qanday bosqichi?",
        options: [
            "Yuqori bosqichi",
            "Quyi bosqichi",
            "Oliy bosqichi",
            "Quyi va yuqori bosqichlari"
        ],
        correct: 0
    },
    {
        question: "Hissiy bilish shakllari qiysilar?",
        options: [
            "Sezgi, idrok va tasavvur",
            "Sezgi, aql",
            "Sezgi, aql, tafakkur",
            "Tafakkur, intuitsiya"
        ],
        correct: 0
    },
    {
        question: "... avval idrok etilgan predmetning obrazini ma'lum bir signallar (berilgan predmet bilan ma'lum bir umumiylikka ega bo'lgan) ta'sirida miyada qayta hosil qilishdan, yoki shu va boshqa obrazlar negizida yangi obraz yaratishdan iborat Hissiy bilish shaklidir.",
        options: [
            "Tasavvur",
            "Idrok",
            "Sezgi",
            "Tafakkur"
        ],
        correct: 0
    },
    {
        question: "... bilishning yuqori-ratsional (lotincha ratio-aql) bilish bosqichi bo'lib, unda predmet va hodisalarning umumiy, muhim hususiyatlari aniqlanadi, ular o'rtasidagi ichki, zaruriy aloqalar, ya'ni qonuniy bog'lanishlar aks ettiriladi.",
        options: [
            "Tafakkur",
            "Tasavvur",
            "Idrok",
            "Sezgi"
        ],
        correct: 0
    },
    {
        question: "Tafakkur shakllari qaysilar?",
        options: [
            "Tushuncha, hukm va hulosa chiqarish",
            "Sezgi, idrok va tasavvur",
            "Tushuncha, hukm va tasavvur",
            "Sezgi, tushuncha va tasavvur"
        ],
        correct: 0
    },
    {
        question: "Etikani birinchi bo'lib ilmiy muomalaga kiritgan faylasuf?",
        options: [
            "Arastu",
            "Suqrot",
            "Demokrit",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Ma'lumka Arastu fanlarni uch guruhga bo'ladi: nazariy, amaliy va ijodiy. Etikani qanday fanlar sarasiga kiritadi?",
        options: [
            "Amaliy fanlar",
            "Nazariy fanlar",
            "Ijodiy fanlar",
            "Ham nazariy, ham amaliy fanlarga"
        ],
        correct: 0
    },
    {
        question: "Axloqshunoslik fanining asosiy vazifasi nima?",
        options: [
            "Tarbiya yo'llarini o'rgatish",
            "Insonda yuksak axloqiy fazilatlarini shakllantirish",
            "Diniy ta'lim berish",
            "Ma'naviyatni shakllantirish"
        ],
        correct: 0
    },
    {
        question: "Etika fanining fan sifatidagi maqsadi nima?",
        options: [
            "Milliy qadriyatlarni barqaror etish",
            "Zamonaviy komil insonni tarbiyalash",
            "Kishilarda huquqiy madaniyatni shakllantirish",
            "Ko'cha-kuyda yurish-turish qoidalarini o'rgatish"
        ],
        correct: 0
    },
    {
        question: "Qadimgi Turonliklarning eng qadimgi e'tiqodiy-axloqiy yodgorligi qaysi?",
        options: [
            "Xuastuanift",
            "Avesto",
            "Qobusnoma",
            "Shiroq afsonasi"
        ],
        correct: 0
    },
    {
        question: "Oilaning axloqiy asosini nima tashkil etadi?",
        options: [
            "Do'stlik",
            "Nikoh",
            "Hamjihatlilik",
            "Qon-qarindoshlik"
        ],
        correct: 0
    },
    {
        question: "'Qobusnoma' didaktik risolani kim yozgan?",
        options: [
            "Sakkokiy",
            "Kaykovus",
            "Lutfiy",
            "Turdi Farog'iy"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];
let startTime;
let timerInterval;
let isAnswerChecked = false;
let currentCorrectIndex = 0;

// Testni boshlash
function startTest() {
    currentQuestion = 0;
    userAnswers = [];
    isAnswerChecked = false;
    startTime = new Date();

    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;
    document.querySelector('.btn-next').style.display = 'flex';

    document.getElementById('results').classList.remove('show');
    document.getElementById('feedback').classList.remove('show');

    showQuestion();
}

// Vaqtni yangilash
function updateTimer() {
    const now = new Date();
    const diff = Math.floor((now - startTime) / 1000);
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    document.getElementById('timer').textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Savolni ko'rsatish
function showQuestion() {
    if (currentQuestion >= testData.length) {
        finishTest();
        return;
    }

    const questionData = testData[currentQuestion];

    // Variantlarni aralashtirish
    const shuffledOptions = [...questionData.options];
    const correctAnswer = shuffledOptions[questionData.correct];

    // Variantlarni aralashtirish
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }

    // Yangi to'g'ri javob indeksini topish
    currentCorrectIndex = shuffledOptions.indexOf(correctAnswer);

    const questionHTML = `
                <div class="question-container">
                    <div class="question-number">Savol ${currentQuestion + 1}/${testData.length}</div>
                    <div class="question-text">${questionData.question}</div>
                    <div class="options-container">
                        ${shuffledOptions.map((option, index) => `
                            <div class="option" onclick="selectOption(${index})">
                                <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

    document.getElementById('question-area').innerHTML = questionHTML;

    const progress = ((currentQuestion) / testData.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    isAnswerChecked = false;
    document.querySelector('.btn-next').disabled = true;
}

// Variantni tanlash
function selectOption(selectedIndex) {
    if (isAnswerChecked) return;

    const options = document.querySelectorAll('.option');
    const selectedOption = options[selectedIndex];
    const correctOption = options[currentCorrectIndex];

    // Barcha variantlardan oldingi klasslarni olib tashlash
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });

    // Tanlangan variantni belgilash
    selectedOption.classList.add('selected');

    // Javobni tekshirish
    const isCorrect = selectedIndex === currentCorrectIndex;

    // Natijani ko'rsatish
    if (isCorrect) {
        selectedOption.classList.add('correct');
        showFeedback('✅ Toʻgʻri javob!', 'correct');
    } else {
        selectedOption.classList.add('incorrect');
        correctOption.classList.add('correct');
        showFeedback(`❌ Notoʻgʻri! Toʻgʻri javob: ${String.fromCharCode(65 + currentCorrectIndex)}`, 'incorrect');
    }

    // Javobni saqlash
    userAnswers[currentQuestion] = {
        selected: selectedIndex,
        correct: currentCorrectIndex,
        isCorrect: isCorrect
    };

    isAnswerChecked = true;
    document.querySelector('.btn-next').disabled = false;

    // Agar oxirgi savol bo'lsa
    if (currentQuestion === testData.length - 1) {
        document.querySelector('.btn-next').style.display = 'none';
        document.querySelector('.btn-finish').disabled = false;
    }
}

// Feedback ko'rsatish
function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${type} show`;
}

// Keyingi savol
function nextQuestion() {
    if (currentQuestion < testData.length - 1) {
        currentQuestion++;
        showQuestion();
        document.getElementById('feedback').classList.remove('show');
    } else {
        finishTest();
    }
}

// Testni yakunlash
function finishTest() {
    clearInterval(timerInterval);

    let correctCount = 0;
    let resultsHTML = '';

    // Har bir savolni tekshirish
    testData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const hasAnswer = userAnswer !== undefined;
        const isCorrect = hasAnswer ? userAnswer.isCorrect : false;

        if (isCorrect) correctCount++;

        resultsHTML += `
                    <div class="result-item ${isCorrect ? 'result-correct' : 'result-incorrect'}" style="margin: 10px 0; padding: 10px; border-radius: 8px;">
                        <strong>${index + 1}. ${question.question}</strong><br>
                        ${hasAnswer ?
                `Sizning javob: ${String.fromCharCode(65 + userAnswer.selected)} | 
                             To'g'ri javob: ${String.fromCharCode(65 + userAnswer.correct)}` :
                '❌ Javob berilmagan'
            }
                    </div>
                `;
    });

    // Umumiy natija
    const percentage = (correctCount / testData.length) * 100;
    const grade = getGrade(percentage);

    document.getElementById('final-score').textContent = `${correctCount}/${testData.length}`;
    document.getElementById('final-grade').textContent = `${grade} (${percentage.toFixed(1)}%)`;
    document.getElementById('detailed-results').innerHTML = resultsHTML;
    document.getElementById('results').classList.add('show');

    // Tugmalarni o'chirish
    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;

    // Progress bar to'liq
    document.getElementById('progress').style.width = '100%';
}

// Baholash
function getGrade(percentage) {
    if (percentage >= 90) return '🏆 A\'lo';
    if (percentage >= 80) return '👍 Yaxshi';
    if (percentage >= 70) return '👌 Qoniqarli';
    if (percentage >= 60) return '⚠️ Qoniqarsiz';
    return '❌ Yomon';
}

// Dastlabki test ma'lumotlarini ko'rsatish
document.getElementById('question-area').innerHTML = `
            <div class="question-container" style="text-align: center;">
                <div class="question-text">
                    <h3>101 ta Test Tayyor!</h3>
                    <p>Jami: ${testData.length} ta savol</p>
                    <p>Har bir savol 4 ta variantli</p>
                    <p>Variantni belgilaganingizda darhol natijani ko'rasiz</p>
                </div>
                <button class="btn btn-start" onclick="startTest()" style="margin: 20px auto;">
                    🚀 Testni Boshlash
                </button>
            </div>
        `;