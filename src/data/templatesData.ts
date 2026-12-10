import { TemplateItem } from '../types';

export const templatesData: TemplateItem[] = [
  {
    id: 'milliy-oshxona',
    number: 1,
    title: 'Milliy Choyxona & Oshxona',
    category: 'Restaurant',
    categoryUz: 'Restoran va Taomlar',
    description: 'O’zbek milliy taomlari, Toshkent oshi, somsa va shashlik yetkazib berish hamda stol band qilish sayti.',
    iconName: 'Utensils',
    themeColor: 'from-amber-600 to-orange-700',
    heroBadge: 'Milliy Tamaddun',
    features: ['Onlayn stol band qilish', 'Menyu va narxlar', 'Tezkor yetkazib berish (+998)', 'Sharhlar bo\'limi'],
    sampleData: {
      phone: '+998 71 200-12-34',
      address: 'Toshkent sh., Chilonzor tumani, 5-mavze',
      priceRange: '45,000 so\'mdan boshlab',
      items: [
        { name: 'Toshkentcha Oshi', desc: 'Maxsuszog\'or yog\'ida, qo\'y go\'shti bilan', nameDesc: '35,000 so\'m', price: '35,000 so\'m' },
        { name: 'Jizzax Somsa', desc: 'Tandirda pishirilgan haqiqiy go\'shtli somsa', nameDesc: '', price: '12,000 so\'m' },
        { name: 'Uyg\'ur Lag\'mon', desc: 'Qo\'lda cho\'zilgan uy lapshasi', nameDesc: '', price: '28,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sherdor Milliy Choyxonasi - Toshkent</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header">
        <div class="container">
            <h1 class="logo">Sherdor Choyxonasi</h1>
            <nav class="nav">
                <a href="#menu">Menyu</a>
                <a href="#about">Biz haqimizda</a>
                <a href="#contact">Aloqa</a>
            </nav>
            <a href="#booking" class="btn">Stol Band Qilish</a>
        </div>
    </header>
    <section class="hero">
        <div class="container">
            <h2>Haqiqiy O'zbek Milliy Taomlari</h2>
            <p>Tandir somsa, Toshkent oshi va tansiq shashliklar - oilangiz uchun eng mazali tanlov.</p>
            <a href="#menu" class="btn-primary">Menyuni Ko'rish</a>
        </div>
    </section>
    <script src="script.js"></script>
</body>
</html>`,
      'style.css': `body { font-family: sans-serif; margin: 0; background: #fdfbf7; color: #1c1917; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
.header { background: #fff; padding: 1rem 0; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.logo { font-size: 1.5rem; font-weight: bold; color: #c2410c; }
.nav { display: flex; gap: 2rem; }
.nav a { text-decoration: none; color: #44403c; font-weight: 500; }
.btn { background: #c2410c; color: white; padding: 0.5rem 1rem; border-radius: 8px; text-decoration: none; }
.hero { padding: 5rem 0; text-align: center; background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('hero.jpg'); color: white; background-size: cover; }`,
      'script.js': `console.log("Sherdor Choyxonasi sayti yuklandi!");`,
      'README.md': `# Sherdor Milliy Choyxonasi\n\nBu sayt O'zbekiston milliy restoran va choyxonalari uchun maxsus tayyorlangan shablon.\n\n### Ishga tushirish\n\`npm install\` va \`npm run dev\`\n\n### GitHub & Vercel\nAlohida repozitoriyga joylab Vercelga deploy qiling.`
    }
  },
  {
    id: 'texno-market',
    number: 2,
    title: 'Texno Market - Elektronika Dokoni',
    category: 'E-Commerce',
    categoryUz: 'Elektronika va Savdo',
    description: 'Smartfonlar, noutbuklar va maishiy texnika onlayn savdo do\'koni shabloni.',
    iconName: 'Laptop',
    themeColor: 'from-blue-600 to-indigo-800',
    heroBadge: 'Smart Texnika',
    features: ['Mahsulotlar katalogi', 'Savatga qo\'shish', 'Muddatli to\'lov (Nasiya)', 'Tezkor yetkazib berish'],
    sampleData: {
      phone: '+998 71 123-45-67',
      address: 'Toshkent sh., Malika savdo markazi, 12-do\'kon',
      priceRange: '150,000 so\'mdan',
      items: [
        { name: 'iPhone 15 Pro Max', desc: '256GB, Natural Titanium', nameDesc: '', price: '14,500,000 so\'m' },
        { name: 'MacBook Air M3', desc: '8GB/256GB, Midnight', nameDesc: '', price: '13,200,000 so\'m' },
        { name: 'Dyson Airwrap', desc: 'Soch turmaklash vositasi', nameDesc: '', price: '5,800,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="uz">
<head><title>TexnoMarket - Elektronika</title><link rel="stylesheet" href="style.css"></head>
<body><header><h1>TexnoMarket</h1></header><script src="script.js"></script></body>
</html>`,
      'style.css': `body { font-family: system-ui; }`,
      'script.js': `console.log("TexnoMarket active");`,
      'README.md': `# TexnoMarket E-Commerce Shablon`
    }
  },
  {
    id: 'ipak-yuli-turizm',
    number: 3,
    title: 'Ipak Yo\'li Turizm Agentligi',
    category: 'Tourism',
    categoryUz: 'Turizm va Sayohat',
    description: 'Samarqand, Buxoro va Xiva bo\'ylab tarixiy sayohatlar va gid xizmatlari.',
    iconName: 'Compass',
    themeColor: 'from-emerald-600 to-teal-800',
    heroBadge: 'Qadimiy Shaharlar',
    features: ['Ekskursiya turlari', 'Mehmonxona bron qilish', 'VIP Gid xizmati', 'Onlayn to\'lov'],
    sampleData: {
      phone: '+998 66 234-56-78',
      address: 'Samarqand sh., Registon ko\'chasi, 15-uy',
      priceRange: '300,000 so\'mdan',
      items: [
        { name: 'Samarqand Sayohati', desc: 'Registon, Shohizinda, Gur Amir (2 kun)', nameDesc: '', price: '850,000 so\'m' },
        { name: 'Buxoro Qadimiy Qadamjolari', desc: 'Labi Hovuz, Ark qo\'rg\'oni (3 kun)', nameDesc: '', price: '1,200,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Ipak Yuli Turizm</title></head><body><h1>Samarqand & Buxoro</h1></body></html>`,
      'style.css': `body { color: #065f46; }`,
      'script.js': ``,
      'README.md': `# Turizm Shablon`
    }
  },
  {
    id: 'it-academy-uz',
    number: 4,
    title: 'CodeMaster IT Akademiyasi',
    category: 'Education',
    categoryUz: 'Ta\'lim va Kurslar',
    description: 'Dasturlash, Ingliz tili va Grafik dizayn bo\'yicha zamonaviy o\'quv markazi.',
    iconName: 'GraduationCap',
    themeColor: 'from-violet-600 to-purple-800',
    heroBadge: 'Kelajak Kasblari',
    features: ['Frontend va Backend kurslari', 'Mentorlik va amaliyot', 'Ishga joylashish kafolati', 'Sertifikat'],
    sampleData: {
      phone: '+998 71 202-33-44',
      address: 'Toshkent sh., Inha universiteti yonida',
      priceRange: '600,000 so\'m / oy',
      items: [
        { name: 'Full-Stack Dasturlash', desc: 'React, Node.js, TypeScript (6 oy)', nameDesc: '', price: '1,200,000 so\'m/oy' },
        { name: 'IELTS 7.5 Intensiv', desc: 'Professional o\'qituvchilar bilan (3 oy)', nameDesc: '', price: '800,000 so\'m/oy' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>CodeMaster Academy</title></head><body><h1>IT Kurslar</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# IT Academy Shablon`
    }
  },
  {
    id: 'toshkent-uy-joy',
    number: 5,
    title: 'Grand House Ko\'chmas Mulk',
    category: 'Real Estate',
    categoryUz: 'Ko\'chmas Mulk',
    description: 'Toshkent shahrida yangi uylar, kvartiralar sotish va ijaraga berish agentligi.',
    iconName: 'Home',
    themeColor: 'from-cyan-600 to-blue-700',
    heroBadge: 'Uy-Joy Markazi',
    features: ['Yangi uylar katalogi', 'Ipoteka maslahati', 'Narxlar va reja', 'Mutaxassis chaqirish'],
    sampleData: {
      phone: '+998 71 299-88-77',
      address: 'Toshkent sh., Mirzo Ulug\'bek tumani',
      priceRange: '$45,000 dan boshlab',
      items: [
        { name: 'Mirzo Ulug\'bek 3 xonali', desc: 'Evroremont, 85 m², 9-qavat', nameDesc: '', price: '$85,000' },
        { name: 'Yakkasaroy Hojimurod Hovli', desc: '3 sotix, 5 xona, garaj', nameDesc: '', price: '$145,000' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Grand House</title></head><body><h1>Ko'chmas Mulk</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Real Estate Shablon`
    }
  },
  {
    id: 'shifo-med-clinic',
    number: 6,
    title: 'MedLine Stomatologiya & Klinika',
    category: 'Healthcare',
    categoryUz: 'Tibbiyot va Salomatlik',
    description: 'Malakali shifokorlar, zamonaviy tibbiy jihozlar va onlayn qabulga yozilish.',
    iconName: 'Activity',
    themeColor: 'from-rose-600 to-pink-700',
    heroBadge: 'Sog\'lom Hayot',
    features: ['Shifokorlar jadvali', 'Onlayn navbat', 'Tibbiy tahlillar', '24/7 tez yordam'],
    sampleData: {
      phone: '+998 71 211-00-22',
      address: 'Toshkent sh., Yakkasaroy tumani, Shota Rustaveli ko\'ch.',
      priceRange: '50,000 so\'mdan',
      items: [
        { name: 'Stomatologik ko\'rik', desc: 'Zamonaviy rentgen va maslahat', nameDesc: '', price: 'Bepul' },
        { name: 'Tish implantatsiyasi', desc: 'Koreya va Shveytsariya implantlari', nameDesc: '', price: '2,500,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>MedLine Klinika</title></head><body><h1>Klinika Shablon</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# MedLine Shablon`
    }
  },
  {
    id: 'autocenter-uz',
    number: 7,
    title: 'AutoUzbekistan Avtosalon',
    category: 'Automotive',
    categoryUz: 'Avtosalon va Mashinalar',
    description: 'Yengil avtomobillar, test-drayv va avto ehtiyot qismlar katalogi.',
    iconName: 'Car',
    themeColor: 'from-slate-700 to-zinc-900',
    heroBadge: 'Tezlik va Qulaylik',
    features: ['Modellar katalogi', 'Test-drayvga yozilish', 'Kredit va lizing', 'Servis xizmati'],
    sampleData: {
      phone: '+998 71 277-55-44',
      address: 'Toshkent sh., Sergeli avtomobil bozori yaqinida',
      priceRange: '120,000,000 so\'mdan',
      items: [
        { name: 'Chevrolet Tracker Premier', desc: 'Turbo 1.2L, avtomat', nameDesc: '', price: '265,000,000 so\'m' },
        { name: 'BYD Song Plus Champion', desc: 'Plug-in Hybrid, 110km', nameDesc: '', price: '340,000,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>AutoUzbekistan</title></head><body><h1>Avtosalon</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Auto Shablon`
    }
  },
  {
    id: 'stroy-master-uz',
    number: 8,
    title: 'StroyMaster Qurilish & Remont',
    category: 'Construction',
    categoryUz: 'Qurilish va Ta\'mirlash',
    description: 'Evroremont, dizayn loyihalari va professional qurilish xizmatlari.',
    iconName: 'Wrench',
    themeColor: 'from-yellow-600 to-amber-800',
    heroBadge: 'Sifatli Qurilish',
    features: ['Dizayn loyihalar', 'Narx kalkulyatori', 'Kafolatlangan ish', 'Bepult o\'lchov'],
    sampleData: {
      phone: '+998 71 288-99-00',
      address: 'Toshkent sh., Yunusobod tumani',
      priceRange: '80,000 so\'m/m²',
      items: [
        { name: 'Kvartirani mukammal ta\'mirlash', desc: 'Pardozlash,elektrik, santeхnika', nameDesc: '', price: '1,500,000 so\'m/m²' },
        { name: '3D Dizayn loyihasi', desc: 'Interer va vizualizatsiya', nameDesc: '', price: '50,000 so\'m/m²' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>StroyMaster</title></head><body><h1>Qurilish</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Construction Shablon`
    }
  },
  {
    id: 'uzbekistan-it-agency',
    number: 9,
    title: 'Digital Tashkent Veb Studio',
    category: 'IT Agency',
    categoryUz: 'IT va Veb Studio',
    description: 'Biznes uchun professional veb-saytlar, mobil ilovalar va SEO xizmatlari.',
    iconName: 'Code',
    themeColor: 'from-indigo-600 to-blue-900',
    heroBadge: 'Raqamli Biznes',
    features: ['Veb sayt yaratish', 'Mobil ilovalar', 'SEO optimizatsiya', 'Texnik yordam'],
    sampleData: {
      phone: '+998 90 123-45-67',
      address: 'Toshkent sh., IT Park Uzbekistan',
      priceRange: '3,000,000 so\'mdan',
      items: [
        { name: 'Landing Page Sayt', desc: '1 kunda tayyor, sotuvchi dizayn', nameDesc: '', price: '3,500,000 so\'m' },
        { name: 'Internet do\'kon sayti', desc: 'Admin panel, to\'lov tizimlari', nameDesc: '', price: '8,000,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Digital Tashkent</title></head><body><h1>IT Agency</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# IT Agency Shablon`
    }
  },
  {
    id: 'beauty-salon-fergana',
    number: 10,
    title: 'Malika Go\'zallik Saloni',
    category: 'Beauty',
    categoryUz: 'Go\'zallik va Spa',
    description: 'Soch turmaklash, vizaj, kosmetologiya va spa xizmatlari.',
    iconName: 'Sparkles',
    themeColor: 'from-pink-600 to-rose-800',
    heroBadge: 'O\'ziga To\'q Go\'zallik',
    features: ['Soch kesish va bo\'yash', 'Kelinlar uchun makiyaj', 'Spa va massaj', 'Onlayn yozilish'],
    sampleData: {
      phone: '+998 91 333-22-11',
      address: 'Farg\'ona sh., Al Farg\'oniy ko\'chasi',
      priceRange: '40,000 so\'mdan',
      items: [
        { name: 'Kelinlik Makiyaji', desc: 'To\'liq obraz va pricheska', nameDesc: '', price: '1,200,000 so\'m' },
        { name: 'Ayollar soch turmagi', desc: 'Modern uslubda bichish', nameDesc: '', price: '80,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Malika Salon</title></head><body><h1>Beauty Salon</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Beauty Salon Shablon`
    }
  },
  {
    id: 'lawyer-consult-uz',
    number: 11,
    title: 'LexConsult Yuridik Markazi',
    category: 'Legal',
    categoryUz: 'Yuridik Xizmatlar',
    description: 'Biznes va fuqarolar uchun professional huquqiy maslahat va himoya.',
    iconName: 'Shield',
    themeColor: 'from-slate-800 to-zinc-900',
    heroBadge: 'Ishonchli Himoya',
    features: ['Biznes yuridik kuzatuvi', 'Sudda vakillik', 'Shartnomalar tuzish', 'Bepul onlayn savol'],
    sampleData: {
      phone: '+998 71 255-66-77',
      address: 'Toshkent sh., Amir Temur shoh ko\'chasi',
      priceRange: '150,000 so\'m / maslahat',
      items: [
        { name: 'Biznes shartnomasini tekshirish', desc: 'Huquqiy tahlil va xulosa', nameDesc: '', price: '400,000 so\'m' },
        { name: 'Sudda himoya qilish', desc: 'Fuqarolik yoki xo\'jalik sudi', nameDesc: '', price: '2,000,000 so\'mdan' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>LexConsult</title></head><body><h1>Lawyer</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Legal Shablon`
    }
  },
  {
    id: 'gullar-dokoni-uz',
    number: 12,
    title: 'Florist.uz Gullar Yetkazib Berish',
    category: 'Flowers',
    categoryUz: 'Gullar va Sovg\'alar',
    description: 'Toshkent bo\'ylab eng xushbo\'y atirgullar va eksklyuziv guldastalar.',
    iconName: 'Heart',
    themeColor: 'from-rose-500 to-red-700',
    heroBadge: 'Sevgi va Nafislik',
    features: ['101 ta atirgul', 'Tezkor 2 soatlik yetkazib berish', 'Ochiqcha sovg\'a', 'Onlayn to\'lov'],
    sampleData: {
      phone: '+998 99 888-77-66',
      address: 'Toshkent sh., Oybek ko\'chasi, 24',
      priceRange: '150,000 so\'mdan',
      items: [
        { name: '101 ta Qizil Atirgul', desc: 'Gollandiya atirgullari, lenta bilan', nameDesc: '', price: '1,800,000 so\'m' },
        { name: '15 ta Oq Atirgul guldastasi', desc: 'Nafis va chiroyli dizayn', nameDesc: '', price: '350,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Florist.uz</title></head><body><h1>Flowers</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Flowers Shablon`
    }
  },
  {
    id: 'fitness-gym-tashkent',
    number: 13,
    title: 'Titan Gym Fitnes Klubi',
    category: 'Fitness',
    categoryUz: 'Sport va Fitnes',
    description: 'Zamonaviy trenajyor zali, basseyn va professional trenerlar.',
    iconName: 'Zap',
    themeColor: 'from-amber-500 to-orange-600',
    heroBadge: 'Kuch va Salomatlik',
    features: ['Trenajyor zali', 'Personal trener', 'Basseyn va Sauna', 'Oylik abonement'],
    sampleData: {
      phone: '+998 71 244-11-22',
      address: 'Toshkent sh., Chilonzor, Muqumiy ko\'chasi',
      priceRange: '350,000 so\'m / oy',
      items: [
        { name: 'Oylik Cheksiz Abonement', desc: 'Zal + Basseyn + Sauna', nameDesc: '', price: '550,000 so\'m/oy' },
        { name: 'Personal Trener (12 mashg\'ulot)', desc: 'Individual dastur va ovqatlanish', nameDesc: '', price: '900,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Titan Gym</title></head><body><h1>Fitness</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Fitness Shablon`
    }
  },
  {
    id: 'hotel-buxoro-palace',
    number: 14,
    title: 'Bukhara Palace Mehmonxonasi',
    category: 'Hotel',
    categoryUz: 'Mehmonxona va Hostel',
    description: 'Qadimiy Buxoro shahrida qulay mehmonxona, nonushta va servis.',
    iconName: 'Compass',
    themeColor: 'from-amber-700 to-yellow-900',
    heroBadge: 'Milliy Mehmondo\'stlik',
    features: ['Lyuks xonalar', 'Bepul nonushta', 'Ekskursiya tashkili', 'Aeroportga transfer'],
    sampleData: {
      phone: '+998 65 224-00-11',
      address: 'Buxoro sh., B. Naqshband ko\'chasi',
      priceRange: '350,000 so\'m / kecha',
      items: [
        { name: 'Standard Ikki kishilik xona', desc: 'Katta krovat, konditsioner, Wi-Fi', nameDesc: '', price: '450,000 so\'m/kecha' },
        { name: 'Lyuks Apartament', desc: 'Alohida zal, shahar manzarasi', nameDesc: '', price: '950,000 so\'m/kecha' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Buxoro Palace</title></head><body><h1>Hotel</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Hotel Shablon`
    }
  },
  {
    id: 'wedding-decor-uz',
    number: 15,
    title: 'Tantana To\'y va Tadbirlar',
    category: 'Events',
    categoryUz: 'To\'y va Tadbirlar',
    description: 'To\'y, yubiley va korporativ tadbirlarni professional tashkil etish.',
    iconName: 'Sparkles',
    themeColor: 'from-pink-500 to-rose-600',
    heroBadge: 'Unutilmas Kunlar',
    features: ['Restoran bezash', 'Foto va Video', 'Boshlovchi va DJ', 'Tort va shirinliklar'],
    sampleData: {
      phone: '+998 90 999-11-22',
      address: 'Toshkent sh., Yakkasaroy to\'yxonalar uyi',
      priceRange: '5,000,000 so\'mdan',
      items: [
        { name: 'To\'y marosimini to\'liq bezash', desc: 'Gullar, yoritish va fotoclass', nameDesc: '', price: '7,500,000 so\'m' },
        { name: 'Professional Operator & Dron', desc: '4K sifatda to\'y videosi', nameDesc: '', price: '3,200,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Tantana Events</title></head><body><h1>Events</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Events Shablon`
    }
  },
  {
    id: 'express-kuryer-uz',
    number: 16,
    title: 'Tezkor Kuryer & Yuk Tashish',
    category: 'Logistics',
    categoryUz: 'Kuryer va Logistika',
    description: 'Toshkent shahar bo\'ylab va O\'zbekiston viloyatlariga tezkor pochta yetkazish.',
    iconName: 'Truck',
    themeColor: 'from-blue-700 to-indigo-900',
    heroBadge: 'Tez va Ishonchli',
    features: ['Shahar ichida 1 soatda', 'Viloyatlarga posilka', 'Hujjat yetkazish', 'Kuryer chaqirish'],
    sampleData: {
      phone: '+998 71 200-77-88',
      address: 'Toshkent sh., Shayxontohur tumani',
      priceRange: '20,000 so\'mdan',
      items: [
        { name: 'Shahar ichida hujjat/pochta', desc: '1 soat ichida olib borish', nameDesc: '', price: '25,000 so\'m' },
        { name: 'Viloyatlarga yuk jo\'natish', desc: '1 kunda manzilga yetkazish', nameDesc: '', price: '60,000 so\'mdan' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Tezkor Kuryer</title></head><body><h1>Logistics</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Logistics Shablon`
    }
  },
  {
    id: 'mehr-xayriya-fondi',
    number: 17,
    title: 'Mehr va Muruvvat Xayriya Fondi',
    category: 'Charity',
    categoryUz: 'Xayriya va Volontyor',
    description: 'Muhtoj oilalarga yordam ko\'rsatish, ehson qilish va xayriya aksiyalari.',
    iconName: 'Heart',
    themeColor: 'from-emerald-700 to-green-900',
    heroBadge: 'Savobli Ishlar',
    features: ['Onlayn ehson qilish', 'Loyihalar hisoboti', 'Volontyor bo\'lish', 'Bog\'lanish'],
    sampleData: {
      phone: '+998 71 210-33-22',
      address: 'Toshkent sh., Chilonzor tumani',
      priceRange: 'Ixtiyoriy miqdor',
      items: [
        { name: 'Oziq-ovqat jamlanmasi', desc: 'Bir oilaga 1 oylik ozuqa', nameDesc: '', price: '350,000 so\'m' },
        { name: 'Mehribonlik uyi bolalariga', desc: 'Qishki kiyim-kechak aksiyasi', nameDesc: '', price: '200,000 so\'m' }
      ]
    },
    files: {
      'index.html': `<!DOCTYPE html><html><head><title>Mehr Fondi</title></head><body><h1>Charity</h1></body></html>`,
      'style.css': ``, 'script.js': ``, 'README.md': `# Charity Shablon`
    }
  }
];
