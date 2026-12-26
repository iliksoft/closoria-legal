const SUPPORTED_LANGS = ['tr', 'en', 'ar', 'es', 'de', 'fr', 'id', 'pt', 'ko', 'ja'];

const GENDER_LABELS = {
  tr: { f: 'Kadın Stili', m: 'Erkek Stili' },
  en: { f: "Women's Look", m: "Men's Look" },
  ar: { f: 'إطلالة نسائية', m: 'إطلالة رجالية' },
  es: { f: 'Estilo Mujer', m: 'Estilo Hombre' },
  de: { f: 'Damen-Look', m: 'Herren-Look' },
  fr: { f: 'Style Femme', m: 'Style Homme' },
  id: { f: 'Gaya Wanita', m: 'Gaya Pria' },
  pt: { f: 'Visual Feminino', m: 'Visual Masculino' },
  ko: { f: '여성 스타일', m: '남성 스타일' },
  ja: { f: 'レディース', m: 'メンズ' },
};

const outfits = [
  {
    gender: 'f',
    isDress: true,
    faceH: 42,
    faceY: 16,
    top: 'assets/samples/sample_women_midi_dress.png',
    bottom: '',
    shoes: 'assets/samples/sample_women_heels.png',
    outer: 'assets/samples/sample_women_blazer.png',
    match: 99,
    pieces: {
      tr: ['Midi Elbise', 'Klasik Blazer', 'Stiletto Topuklu'],
      en: ['Midi Dress', 'Tailored Blazer', 'Classic Heels'],
      ar: ['فستان ميدي', 'بليزر كلاسيكي', 'كعب عالي'],
      es: ['Vestido Midi', 'Blazer Entallado', 'Tacones Clásicos'],
      de: ['Midikleid', 'Blazer', 'Klassische Heels'],
      fr: ['Robe Midi', 'Blazer Cintré', 'Escarpins'],
      id: ['Gaun Midi', 'Blazer Rapi', 'Heels Klasik'],
      pt: ['Vestido Midi', 'Blazer Alfaiataria', 'Salto Clássico'],
      ko: ['미디 드레스', '테일러드 블레이저', '클래식 힐'],
      ja: ['ミディドレス', 'テーラードブレザー', 'クラシックヒール'],
    },
    titles: {
      tr: 'Zarif Akşam & Ofis Şıklığı',
      en: 'Chic Evening & Office Look',
      ar: 'إطلالة مسائية ومكتبية أنيقة',
      es: 'Estilo Elegante de Oficina y Noche',
      de: 'Eleganter Büro- & Abend-Look',
      fr: 'Chic Bureau & Soirée',
      id: 'Gaya Kantor & Malam Elegan',
      pt: 'Visual Elegante Escritório & Noite',
      ko: '세련된 오피스 & 이브닝 룩',
      ja: '上品なオフィス＆イブニング',
    },
    weathers: {
      tr: '18°C • Açık • İstanbul',
      en: '18°C • Clear • London',
      ar: '20°C • صافٍ • الرياض',
      es: '19°C • Despejado • Madrid',
      de: '17°C • Klar • Berlin',
      fr: '18°C • Clair • Paris',
      id: '25°C • Cerah • Jakarta',
      pt: '20°C • Limpo • São Paulo',
      ko: '18°C • 맑음 • 서울',
      ja: '19°C • 晴れ • 東京',
    },
  },
  {
    gender: 'm',
    faceH: 40,
    faceY: 17,
    top: 'assets/samples/sample_white_shirt.png',
    bottom: 'assets/samples/sample_beige_chino.png',
    shoes: 'assets/samples/sample_white_sneaker.png',
    outer: 'assets/samples/sample_navy_trench.png',
    match: 98,
    pieces: {
      tr: ['Beyaz Oxford Gömlek', 'Bej Chino Pantolon', 'Beyaz Sneaker'],
      en: ['White Oxford Shirt', 'Sand Beige Chinos', 'White Sneakers'],
      ar: ['قميص أبيض كلاسيكي', 'بنطال تشينو بيج', 'حذاء رياضي أبيض'],
      es: ['Camisa Oxford Blanca', 'Chino Beige', 'Zapatillas Blancas'],
      de: ['Weißes Oxford-Hemd', 'Beige Chino', 'Weiße Sneaker'],
      fr: ['Chemise Oxford', 'Chino Beige', 'Baskets Blanches'],
      id: ['Kemeja Oxford Putih', 'Chino Beige', 'Sneakers Putih'],
      pt: ['Camisa Oxford Branca', 'Calça Chino Bege', 'Tênis Branco'],
      ko: ['화이트 옥스퍼드 셔츠', '베이지 치노 팬츠', '화이트 스니커즈'],
      ja: ['白オックスフォードシャツ', 'ベージュチノパン', '白スニーカー'],
    },
    titles: {
      tr: 'Smart Casual • Günlük',
      en: 'Smart Casual • Daily',
      ar: 'إطلالة يومية أنيقة',
      es: 'Smart Casual • Diario',
      de: 'Smart Casual • Alltag',
      fr: 'Chic Décontracté • Jour',
      id: 'Smart Casual • Harian',
      pt: 'Smart Casual • Diário',
      ko: '스마트 캐주얼 • 데일리',
      ja: 'スマートカジュアル・デイリー',
    },
    weathers: {
      tr: '19°C • Güneşli • İzmir',
      en: '19°C • Sunny • New York',
      ar: '22°C • مشمس • دبي',
      es: '20°C • Soleado • Barcelona',
      de: '18°C • Sonnig • München',
      fr: '19°C • Ensoleillé • Lyon',
      id: '26°C • Cerah • Bandung',
      pt: '22°C • Ensolarado • Lisboa',
      ko: '19°C • 맑음 • 부산',
      ja: '20°C • 晴れ • 大阪',
    },
  },
  {
    gender: 'f',
    faceH: 42,
    faceY: 16,
    top: 'assets/samples/sample_women_blouse.png',
    bottom: 'assets/samples/sample_women_trousers.png',
    shoes: 'assets/samples/sample_women_heels.png',
    outer: 'assets/samples/sample_women_blazer.png',
    match: 99,
    pieces: {
      tr: ['Şık Kadın Bluz', 'Kumaş Pantolon', 'Topuklu Ayakkabı'],
      en: ['Tailored Blouse', 'Wide-Leg Trousers', 'Classic Heels'],
      ar: ['بلوزة أنيقة', 'بنطال قماشي واسع', 'كعب كلاسيكي'],
      es: ['Blusa Elegante', 'Pantalón de Pinzas', 'Tacones'],
      de: ['Elegante Bluse', 'Stoffhose', 'Heels'],
      fr: ['Blouse Chic', 'Pantalon Fluide', 'Escarpins'],
      id: ['Blus Elegan', 'Celana Kain', 'Heels'],
      pt: ['Blusa Elegante', 'Calça Social', 'Salto'],
      ko: ['테일러드 블라우스', '와이드 트라우저', '클래식 힐'],
      ja: ['エレガントブラウス', 'ワイドパンツ', 'ヒール'],
    },
    titles: {
      tr: 'Modern Ofis • İş Stili',
      en: 'Modern Office • Work Edit',
      ar: 'أسلوب عمل عصري',
      es: 'Oficina Moderna • Trabajo',
      de: 'Modernes Büro • Business',
      fr: 'Bureau Moderne • Travail',
      id: 'Kantor Modern • Kerja',
      pt: 'Escritório Moderno • Trabalho',
      ko: '모던 오피스 • 워크 룩',
      ja: 'モダンオフィス・ワーク',
    },
    weathers: {
      tr: '16°C • Parçalı Bulutlu • İstanbul',
      en: '16°C • Partly Cloudy • Milan',
      ar: '19°C • معتدل • الدوحة',
      es: '17°C • Nublado • Valencia',
      de: '15°C • Mild • Frankfurt',
      fr: '16°C • Doux • Paris',
      id: '24°C • Berawan • Jakarta',
      pt: '18°C • Ameno • Porto',
      ko: '16°C • 구름 조금 • 서울',
      ja: '17°C • 曇り • 東京',
    },
  },
  {
    gender: 'm',
    faceH: 44,
    faceY: 15,
    top: 'assets/samples/sample_navy_sweater.png',
    bottom: 'assets/samples/sample_blue_jeans.png',
    shoes: 'assets/samples/sample_black_boots.png',
    outer: 'assets/samples/sample_navy_trench.png',
    match: 97,
    pieces: {
      tr: ['Lacivert Triko Kazak', 'Koyu Mavi Jean', 'Siyah Deri Bot'],
      en: ['Navy Knit Sweater', 'Dark Blue Jeans', 'Black Leather Boots'],
      ar: ['كنزة صوف كحلية', 'جينز أزرق داكن', 'بوت جلدي أسود'],
      es: ['Jersey Azul Marino', 'Vaqueros Oscuros', 'Botines Negros'],
      de: ['Navy-Strickpullover', 'Dunkelblaue Jeans', 'Schwarze Boots'],
      fr: ['Pull Maille Marine', 'Jean Brut', 'Bottines Noires'],
      id: ['Sweater Rajut Navy', 'Jeans Biru Tua', 'Boots Kulit Hitam'],
      pt: ['Suéter Azul Marinho', 'Jeans Escuro', 'Botas Pretas'],
      ko: ['네이비 니트 스웨터', '다크 블루 진', '블랙 레더 부츠'],
      ja: ['ネイビーニット', 'ダークデニム', 'ブラックブーツ'],
    },
    titles: {
      tr: 'Serin Hava • Şehir Stili',
      en: 'Cool Weather • City Edit',
      ar: 'طقس بارد • إطلالة المدينة',
      es: 'Clima Fresco • Urbano',
      de: 'Kühles Wetter • City-Stil',
      fr: 'Temps Frais • Urbain',
      id: 'Cuaca Sejuk • Gaya Kota',
      pt: 'Clima Ameno • Urbano',
      ko: '선선한 날씨 • 시티 룩',
      ja: '肌寒い日・シティスタイル',
    },
    weathers: {
      tr: '11°C • Serin • Ankara',
      en: '11°C • Crisp • London',
      ar: '15°C • لطيف • عمّان',
      es: '12°C • Fresco • Bilbao',
      de: '10°C • Kühl • Hamburg',
      fr: '11°C • Frais • Bordeaux',
      id: '21°C • Sejuk • Bandung',
      pt: '14°C • Fresco • Porto',
      ko: '11°C • 쌀쌀함 • 인천',
      ja: '12°C • 涼しい • 京都',
    },
  },
  {
    gender: 'f',
    faceH: 41,
    faceY: 17,
    top: 'assets/samples/women_ivory_blouse.png',
    bottom: 'assets/samples/women_navy_skirt.png',
    shoes: 'assets/samples/sample_black_boots.png',
    outer: 'assets/samples/sample_navy_trench.png',
    match: 99,
    pieces: {
      tr: ['İpek Bluz', 'Lacivert Midi Etek', 'Siyah Deri Bot'],
      en: ['Ivory Silk Blouse', 'Navy Pleated Skirt', 'Black Leather Boots'],
      ar: ['بلوزة حرير عاجية', 'تنورة ميدي كحلية', 'بوت جلدي أسود'],
      es: ['Blusa de Seda', 'Falda Midi Azul', 'Botines Negros'],
      de: ['Seidenbluse', 'Midirock Navy', 'Schwarze Boots'],
      fr: ['Blouse en Soie', 'Jupe Plissée', 'Bottines Noires'],
      id: ['Blus Sutra Gading', 'Rok Lipit Navy', 'Boots Kulit Hitam'],
      pt: ['Blusa de Seda', 'Saia Midi Plissada', 'Botas Pretas'],
      ko: ['아이보리 실크 블라우스', '네이비 플리츠 스커트', '블랙 레더 부츠'],
      ja: ['シルクブラウス', 'プリーツスカート', 'ブラックブーツ'],
    },
    titles: {
      tr: 'Klasik İpek & Pileli Etek',
      en: 'Classic Silk & Pleated Skirt',
      ar: 'حرير كلاسيكي وتنورة بليسيه',
      es: 'Seda Clásica y Falda Plisada',
      de: 'Klassische Seide & Faltenrock',
      fr: 'Soie Classique & Jupe Plissée',
      id: 'Sutra Klasik & Rok Lipit',
      pt: 'Seda Clássica & Saia Plissada',
      ko: '클래식 실크 & 플리츠 스커트',
      ja: 'シルク＆プリーツスカート',
    },
    weathers: {
      tr: '15°C • Parçalı Bulutlu • İstanbul',
      en: '15°C • Mild • Paris',
      ar: '18°C • معتدل • الرياض',
      es: '16°C • Templado • Madrid',
      de: '14°C • Mild • München',
      fr: '15°C • Doux • Lyon',
      id: '24°C • Cerah • Jakarta',
      pt: '17°C • Ameno • Lisboa',
      ko: '15°C • 맑음 • 서울',
      ja: '16°C • 晴れ • 東京',
    },
  },
  {
    gender: 'm',
    faceH: 43,
    faceY: 15,
    top: 'assets/samples/sample_black_tshirt.png',
    bottom: 'assets/samples/sample_beige_chino.png',
    shoes: 'assets/samples/sample_white_sneaker.png',
    outer: 'assets/samples/sample_navy_trench.png',
    match: 97,
    pieces: {
      tr: ['Siyah Minimal Tişört', 'Bej Chino Pantolon', 'Beyaz Sneaker'],
      en: ['Black Minimal Tee', 'Beige Chinos', 'White Sneakers'],
      ar: ['تيشيرت أسود بسيط', 'بنطال تشينو بيج', 'حذاء رياضي أبيض'],
      es: ['Camiseta Negra', 'Chino Beige', 'Zapatillas Blancas'],
      de: ['Schwarzes T-Shirt', 'Beige Chino', 'Weiße Sneaker'],
      fr: ['T-Shirt Noir', 'Chino Beige', 'Baskets Blanches'],
      id: ['Kaos Hitam Minimalis', 'Chino Beige', 'Sneakers Putih'],
      pt: ['Camiseta Preta', 'Chino Bege', 'Tênis Branco'],
      ko: ['블랙 미니멀 티셔츠', '베이지 치노', '화이트 스니커즈'],
      ja: ['黒ミニマルTシャツ', 'ベージュチノ', '白スニーカー'],
    },
    titles: {
      tr: 'Minimal Hafta Sonu',
      en: 'Minimal Weekend',
      ar: 'نهاية أسبوع بسيطة',
      es: 'Fin de Semana Minimalista',
      de: 'Minimalistisches Wochenende',
      fr: 'Week-End Minimaliste',
      id: 'Akhir Pekan Minimalis',
      pt: 'Fim de Semana Minimalista',
      ko: '미니멀 위켄드',
      ja: 'ミニマル週末コーデ',
    },
    weathers: {
      tr: '22°C • Güneşli • Antalya',
      en: '22°C • Sunny • Los Angeles',
      ar: '24°C • مشمس • دبي',
      es: '23°C • Soleado • Málaga',
      de: '21°C • Sonnig • Köln',
      fr: '22°C • Ensoleillé • Nice',
      id: '27°C • Cerah • Bali',
      pt: '24°C • Ensolarado • Rio',
      ko: '22°C • 맑음 • 제주',
      ja: '22°C • 晴れ • 横浜',
    },
  },
  {
    gender: 'f',
    faceH: 41,
    faceY: 16,
    bottomOffsetY: -8,
    top: 'assets/samples/women_sapphire_cardigan.png',
    bottom: 'assets/samples/sample_women_skirt.png',
    shoes: 'assets/samples/sample_black_boots.png',
    outer: 'assets/samples/sample_women_blazer.png',
    match: 98,
    pieces: {
      tr: ['Safir Triko Hırka', 'Şık Etek', 'Siyah Deri Bot'],
      en: ['Sapphire Cardigan', 'Chic Skirt', 'Black Leather Boots'],
      ar: ['كارديغان ياقوتي', 'تنورة أنيقة', 'بوت جلدي أسود'],
      es: ['Cárdigan Zafiro', 'Falda Elegante', 'Botines Negros'],
      de: ['Saphir-Cardigan', 'Schicker Rock', 'Schwarze Boots'],
      fr: ['Cardigan Saphir', 'Jupe Chic', 'Bottines Noires'],
      id: ['Kardigan Safir', 'Rok Elegan', 'Boots Hitam'],
      pt: ['Cardigã Safira', 'Saia Elegante', 'Botas Pretas'],
      ko: ['사파이어 가디건', '시크 스커트', '블랙 부츠'],
      ja: ['サファイアカーディガン', 'シックスカート', 'ブラックブーツ'],
    },
    titles: {
      tr: 'Safir Triko • Günlük Zarafet',
      en: 'Sapphire Knit • Daily Chic',
      ar: 'كارديغان ياقوتي • أناقة يومية',
      es: 'Punto Zafiro • Elegancia Diaria',
      de: 'Saphir-Strick • Täglicher Chic',
      fr: 'Maille Saphir • Chic Quotidien',
      id: 'Rajut Safir • Elegan Harian',
      pt: 'Tricô Safira • Elegância Diária',
      ko: '사파이어 니트 • 데일리 시크',
      ja: 'サファイアニット・デイリーシック',
    },
    weathers: {
      tr: '17°C • Az Bulutlu • Bursa',
      en: '17°C • Mild • Vienna',
      ar: '20°C • معتدل • الدوحة',
      es: '18°C • Templado • Sevilla',
      de: '16°C • Mild • Berlin',
      fr: '17°C • Doux • Nice',
      id: '25°C • Cerah • Bandung',
      pt: '20°C • Ameno • São Paulo',
      ko: '17°C • 선선함 • 대구',
      ja: '18°C • 穏やか • 大阪',
    },
  },
  {
    gender: 'm',
    faceH: 43,
    faceY: 15,
    top: 'assets/samples/sample_black_tshirt.png',
    bottom: 'assets/samples/sample_blue_jeans.png',
    shoes: 'assets/samples/sample_black_boots.png',
    outer: 'assets/samples/sample_navy_trench.png',
    match: 96,
    pieces: {
      tr: ['Siyah Tişört', 'Koyu Mavi Jean', 'Siyah Deri Bot'],
      en: ['Black Minimal Tee', 'Dark Blue Jeans', 'Black Leather Boots'],
      ar: ['تيشيرت أسود', 'جينز أزرق داكن', 'بوت جلدي أسود'],
      es: ['Camiseta Negra', 'Vaqueros Oscuros', 'Botines Negros'],
      de: ['Schwarzes T-Shirt', 'Dunkelblaue Jeans', 'Schwarze Boots'],
      fr: ['T-Shirt Noir', 'Jean Brut', 'Bottines Noires'],
      id: ['Kaos Hitam', 'Jeans Biru Tua', 'Boots Hitam'],
      pt: ['Camiseta Preta', 'Jeans Escuro', 'Botas Pretas'],
      ko: ['블랙 티셔츠', '다크 블루 진', '블랙 부츠'],
      ja: ['黒Tシャツ', 'ダークデニム', 'ブラックブーツ'],
    },
    titles: {
      tr: 'Akşam • Şehir Kombini',
      en: 'Evening • Urban Look',
      ar: 'إطلالة مسائية عصرية',
      es: 'Noche • Estilo Urbano',
      de: 'Abend • Urbaner Stil',
      fr: 'Soirée • Look Urbain',
      id: 'Malam • Gaya Urban',
      pt: 'Noite • Visual Urbano',
      ko: '이브닝 • 어반 룩',
      ja: 'イブニング・アーバン',
    },
    weathers: {
      tr: '14°C • Serin • İstanbul',
      en: '14°C • Crisp • New York',
      ar: '17°C • لطيف • عمّان',
      es: '15°C • Fresco • Madrid',
      de: '13°C • Kühl • Berlin',
      fr: '14°C • Frais • Paris',
      id: '22°C • Sejuk • Jakarta',
      pt: '16°C • Ameno • Lisboa',
      ko: '14°C • 선선함 • 서울',
      ja: '15°C • 涼しい • 東京',
    },
  },
];

const i18n = {
  tr: {
    nav_features: 'Özellikler',
    nav_difference: 'Neden Closoria?',
    nav_privacy: 'Gizlilik',
    nav_terms: 'Kullanım Koşulları',
    nav_download: 'İndir',
    eyebrow: 'Dijital Gardırop & Kişisel Stil Asistanı',
    hero_h1_a: 'Daha Fazla Kombin.',
    hero_h1_b: 'Daha Fazla Sen.',
    footer_tagline: 'Senin Dolabın, Senin Tarzın, Senin Kombinlerin.',
    hero_lead:
      'Yeni kıyafet satın almak yerine mevcut dolabını yeniden keşfet. Hava durumuna göre günlük kombinlerini manken veya kendi fotoğrafın üzerinde gör, seyahat valizini dakikalar içinde hazırla.',
    store_ios_sub: "App Store'dan indirin",
    store_android_sub: "Google Play'den alın",
    trust_1: '✓ %100 Cihaz İçi Gizlilik',
    trust_2: '✓ Ücretsiz İndir & Başla',
    trust_3: '✓ Reklamsız & Sakin Arayüz',
    demo_shuffle: 'Kombin Değiştir ↻',
    demo_add_coat: '+ Dış Giyim',
    demo_remove_coat: 'Dış Giyimi Çıkar',
    demo_match: '★ Uyum %',
    feat_eyebrow: 'Lookbook Özellikleri',
    feat_title: 'Sıradan bir dolap uygulaması değil; her sabah yanında olan stil asistanı.',
    feat_sub:
      'Karmaşık sosyal akışlar ve reklamlar olmadan — yalnızca senin gardırobun ve senin stilin.',
    b1_tag: 'Gerçek Oranlı Manken & Kendi Fotoğrafın',
    b1_title: 'Kıyafetlerini giyinmiş halde gör, dokunarak değiştir',
    b1_desc:
      'Kadın, Erkek veya Unisex silüet seç — ya da kendi boy/yüz fotoğrafını yalnızca cihazında kullanarak kıyafetlerini doğrudan üzerinde dene.',
    b2_tag: '10 Saniyede Dijital Dolap',
    b2_title: 'Toplu yükle veya mağaza linkini yapıştır',
    b2_desc:
      'Galeriden tek seferde 10+ fotoğraf seç veya mağaza ürün linkini (URL) yapıştır; Closoria baskın rengi ve arka plan temizliğini cihaz içinde otomatik yapar.',
    b3_tag: 'Akıllı Seyahat & Valiz',
    b3_title: 'Diş fırçasından gün-gün kombinlere',
    b3_desc:
      'Yaz tatili, iş seyahati veya kış tatiline göre gideceğin şehrin hava durumunu çeker; kişisel bakım, elektronik ve gün-gün kombin listeni otomatik oluşturur.',
    b4_tag: 'Tesettür & Renk Analizi',
    b4_title: 'Sana özel kurallar ve renk profili',
    b4_desc:
      'Tek dokunuşla Tesettür / Muhafazakâr Modu aç, İlkbahar/Yaz/Sonbahar/Kış renk profilini belirle ve satın almadan önce yeni parçaların kaç kombin açacağını test et.',
    b5_tag: '%100 Cihaz İçi Gizlilik',
    b5_title: 'Fotoğrafların telefonundan çıkmaz',
    b5_desc:
      'Tüm görsellerin, çamaşır takibin ve kombin geçmişin yalnızca kendi cihazında saklanır. Tek dokunuşla tam yedeğini al; verilerin asla kilitlenmez.',
    diff_eyebrow: 'Rakiplerde Olmayan Farklar',
    diff_title: 'Diğer dolap uygulamalarının eksik bıraktığı her şey, tek uygulamada.',
    diff_sub:
      "Kullanıcıların en çok şikayet ettiği kilitli veriler, kirli kıyafet önerileri, reklamlar ve karmaşık arayüzler Closoria'da yok.",
    d1_pill: "Sadece Closoria'da",
    d1_title: 'Almadan Önce Test Et',
    d1_desc:
      'Yeni bir parça satın almadan önce dolabındaki mevcut kıyafetlerle kaç yeni kombin açacağını simüle et. Pişman alışverişleri bitir.',
    d2_pill: 'Gerçek Hayat',
    d2_title: 'Çamaşır Takibi & Katman Uyarısı',
    d2_desc:
      'Kirli sepetindeki parçaları asla önermez. Sabah-akşam 7°C+ sıcaklık farkı varsa ceket/katman uyarısı verir.',
    d3_pill: 'Tam Valiz',
    d3_title: 'Diş Fırçasından Gün-Gün Kombine',
    d3_desc:
      'Sadece kıyafet değil; tatil/iş türüne göre kişisel bakım, elektronik, gün+1 temel ihtiyaçlar ve hedef şehrin hava durumuna göre gün-gün kombin planı.',
    d4_pill: 'Sıfır Bulut Riski',
    d4_title: 'Kendi Fotoğrafın + %100 Cihaz İçi',
    d4_desc:
      'Kendi boy veya yüz fotoğrafını yalnızca telefonunda kullan. Sunucuya fotoğraf yüklenmez, gizliliğin tamamen sende kalır.',
    d5_pill: 'Akıllı Analiz',
    d5_title: 'Giyim Başına Maliyet & Dolap Eksikleri',
    d5_desc:
      'Hangi parça parasını çıkardı, dolabında hangi eksik parçayı alırsan en çok kombin açılır? Hepsi tek ekranda.',
    d6_pill: 'Özgürlük',
    d6_title: 'Tek Tıkla Yedekleme & Reklamsız Deneyim',
    d6_desc:
      'Verin asla kilitlenmez; tüm dolabını istediğin an tek dokunuşla yedekle ve geri yükle. Reklamsız, sakin ve hızlı.',
    cmp_col_feat: 'Özellik',
    cmp_col_other: 'Diğer Uygulamalar',
    cmp_1: 'Gerçek oranlı manken üzerinde giyinmiş görünüm',
    cmp_1_o: 'Zayıf • Çoğunlukla düz ızgara',
    cmp_2: 'Kendi boy veya yüz fotoğrafınla giydirme (cihaz içi)',
    cmp_2_o: 'Sınırlı • Ücretli kredi veya yok',
    cmp_3: 'Almadan Önce Test Et (kombin açma simülasyonu)',
    cmp_3_o: 'Yok',
    cmp_4: 'Akıllı valiz: kişisel bakım, elektronik ve gün+1 temel ihtiyaçlar',
    cmp_4_o: 'Yetersiz • Sadece temel kıyafet',
    cmp_5: 'Hedef şehir hava durumuna göre gün-gün seyahat kombin planı',
    cmp_5_o: 'Yok',
    cmp_6: 'Sabah-akşam sıcaklık farkı (7°C+) katman uyarısı',
    cmp_6_o: 'Yok',
    cmp_7: 'Çamaşır sepeti takibi (kirli parçayı asla önermez)',
    cmp_7_o: 'Yok',
    cmp_8: 'Tesettür / Muhafazakâr Mod (tek dokunuş filtre)',
    cmp_8_o: 'Yok',
    cmp_9: 'Kişisel Renk Mevsimi profili (İlkbahar / Yaz / Sonbahar / Kış)',
    cmp_9_o: 'Az / Zayıf',
    cmp_10: 'Toplu fotoğraf yükleme & mağaza linkinden (URL) içe aktarma',
    cmp_10_o: 'Yavaş • Çoğunlukla tek tek',
    cmp_11: 'Dolap Eksikleri Analizi & Giyim Başına Maliyet (CPW)',
    cmp_11_o: 'Yetersiz • Basit sayaç',
    cmp_12: '30 Günlük Kapsül Gardırop & Haftalık Kombin Takvimi',
    cmp_12_o: 'Sınırlı',
    cmp_13: '%100 cihaz içi gizlilik (fotoğraflar sunucuya yüklenmez)',
    cmp_13_o: 'Zorunlu bulut hesabı',
    cmp_14: 'Tek tıkla tam yedekleme & reklamsız sakin arayüz',
    cmp_14_o: 'Veri kilidi & reklamlar',
    cta_eyebrow: 'Hemen Başla',
    cta_title: 'Dolabını yeniden keşfetmeye hazır mısın?',
    cta_sub:
      "Closoria'yı indir; her sabah ne giyeceğini saniyeler içinde gör, seyahat valizini tek dokunuşla planla.",
    footer_copy: '© 2026 Closoria (closoria.com). Tüm hakları saklıdır.',
  },
  en: {
    nav_features: 'Features',
    nav_difference: 'Why Closoria?',
    nav_privacy: 'Privacy',
    nav_terms: 'Terms of Use',
    nav_download: 'Download',
    eyebrow: 'Digital Wardrobe & Personal Style Assistant',
    hero_h1_a: 'More Outfits.',
    hero_h1_b: 'More You.',
    footer_tagline: 'Your Closet, Your Style, Your Combinations.',
    hero_lead:
      'Rediscover your existing closet instead of buying more. Preview weather-smart daily outfits dressed on a mannequin or your own photo, and pack complete suitcases in minutes.',
    store_ios_sub: 'Download on the',
    store_android_sub: 'GET IT ON',
    trust_1: '✓ 100% On-Device Privacy',
    trust_2: '✓ Free to Download & Start',
    trust_3: '✓ Ad-Free & Calm UI',
    demo_shuffle: 'Shuffle Outfit ↻',
    demo_add_coat: '+ Outerwear',
    demo_remove_coat: 'Remove Coat',
    demo_match: '★ Match ',
    feat_eyebrow: 'Lookbook Features',
    feat_title: 'Not just a closet catalog — your calm daily style assistant.',
    feat_sub:
      'Zero noisy social feeds and zero ads — just your wardrobe and your personal style.',
    b1_tag: 'True-Proportion Mannequin & Your Photo',
    b1_title: 'See clothes dressed on a mannequin, tap to swap',
    b1_desc:
      'Pick Female, Male, or Unisex silhouette — or privately use your own full-body or face photo on-device. Swipe to browse daily outfits.',
    b2_tag: '10-Second Digital Closet',
    b2_title: 'Batch upload or paste any store product URL',
    b2_desc:
      'Select 10+ gallery photos at once or paste a store product URL; Closoria detects dominant color and cleans light backgrounds right on your device.',
    b3_tag: 'Smart Travel & Packing',
    b3_title: 'From toothbrush to day-by-day outfits',
    b3_desc:
      'Fetches destination weather for beach, business, or winter trips and generates both your day-by-day outfit plan and full personal care checklist.',
    b4_tag: 'Modest Mode & Color Season',
    b4_title: 'Personalized rules & seasonal color analysis',
    b4_desc:
      'Enable Modest Fashion Mode in one tap, set your Spring/Summer/Autumn/Winter color season, and test how many outfits a prospective item unlocks.',
    b5_tag: '100% On-Device Privacy',
    b5_title: 'Your photos never leave your phone',
    b5_desc:
      'All garment photos, laundry tracking, and wear logs stay strictly on your device. Export your full backup anytime — never locked in.',
    diff_eyebrow: 'What Competitors Miss',
    diff_title: 'Everything other closet apps leave out — in one calm app.',
    diff_sub:
      'No data lock-in, no dirty-laundry suggestions, no ads, and no noisy social clutter.',
    d1_pill: 'Closoria Exclusive',
    d1_title: 'Try-Before-You-Buy Simulator',
    d1_desc:
      'Before buying a new item, see exactly how many new outfits it unlocks with your existing wardrobe. End regret purchases.',
    d2_pill: 'Real-Life Smart',
    d2_title: 'Laundry Basket & Temp-Swing Alerts',
    d2_desc:
      'Never recommends items in the wash. Warns you to layer up when morning-to-evening temperature swings exceed 7°C.',
    d3_pill: 'Complete Suitcase',
    d3_title: 'From Toothbrush to Day-by-Day Outfits',
    d3_desc:
      'Not just clothes — toiletries, electronics, days+1 essentials, and a destination-weather day-by-day outfit plan.',
    d4_pill: 'Zero Cloud Risk',
    d4_title: 'Your Own Photo + 100% On-Device',
    d4_desc:
      'Use your own full-body or face photo strictly on your phone. Zero server uploads — your privacy stays completely yours.',
    d5_pill: 'Smart Analytics',
    d5_title: 'Cost Per Wear & Wardrobe Gap Analyzer',
    d5_desc:
      'Track which pieces paid for themselves and which single missing item unlocks the most new outfits.',
    d6_pill: 'True Ownership',
    d6_title: '1-Tap Backup & Ad-Free Experience',
    d6_desc:
      'Your wardrobe is never locked in — export or restore your entire closet anytime with one tap. Calm, fast, and ad-free.',
    cmp_col_feat: 'Feature',
    cmp_col_other: 'Other Closet Apps',
    cmp_1: 'True-proportion dressed mannequin view',
    cmp_1_o: 'Weak • Mostly flat-lay grids',
    cmp_2: 'Dress your own full-body or face photo (on-device)',
    cmp_2_o: 'Limited • Paid credits or none',
    cmp_3: 'Try-Before-You-Buy outfit unlock simulator',
    cmp_3_o: 'Not available',
    cmp_4: 'Smart suitcase: toiletries, electronics & days+1 essentials',
    cmp_4_o: 'Insufficient • Clothes list only',
    cmp_5: 'Destination-weather day-by-day travel outfit plan',
    cmp_5_o: 'Not available',
    cmp_6: 'Morning-to-evening temp-swing (7°C+) layering alert',
    cmp_6_o: 'Not available',
    cmp_7: 'Laundry basket tracking (never suggests dirty items)',
    cmp_7_o: 'Not available',
    cmp_8: 'Modest Fashion Mode (one-tap filter)',
    cmp_8_o: 'Not available',
    cmp_9: 'Personal Color Season profile (Spring / Summer / Autumn / Winter)',
    cmp_9_o: 'Rare / Weak',
    cmp_10: 'Batch multi-photo upload & store URL importer',
    cmp_10_o: 'Slow • Mostly one-by-one',
    cmp_11: 'Wardrobe Gap Analyzer & Cost Per Wear (CPW)',
    cmp_11_o: 'Insufficient • Basic counter',
    cmp_12: '30-Day Capsule Wardrobe & Weekly Outfit Calendar',
    cmp_12_o: 'Limited',
    cmp_13: '100% on-device privacy (photos never leave your phone)',
    cmp_13_o: 'Forced cloud account',
    cmp_14: '1-tap full backup & calm ad-free UI',
    cmp_14_o: 'Data lock-in & ads',
    cta_eyebrow: 'Get Started',
    cta_title: 'Ready to rediscover your wardrobe?',
    cta_sub:
      'Download Closoria — see what to wear in seconds every morning and pack smarter for every trip.',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
  },
  ar: {
    nav_features: 'المميزات',
    nav_difference: 'لماذا Closoria؟',
    nav_privacy: 'الخصوصية',
    nav_terms: 'شروط الاستخدام',
    nav_download: 'تحميل',
    eyebrow: 'خزانة رقمية ومساعد أناقة شخصي',
    hero_h1_a: 'تنسيقات أكثر.',
    hero_h1_b: 'أنتِ أكثر.',
    footer_tagline: 'خزانتك، أسلوبك، تنسيقاتك اليومية.',
    hero_lead:
      'أعيدي اكتشاف خزانتك الحالية بدلاً من شراء المزيد. شاهدي تنسيقاتك اليومية حسب الطقس على المانيكان أو صورتك الشخصية، وجهّزي حقيبة سفرك في دقائق.',
    store_ios_sub: 'حمّله من',
    store_android_sub: 'احصل عليه من',
    trust_1: '✓ خصوصية 100% على جهازك',
    trust_2: '✓ تحميل مجاني وبدء فوري',
    trust_3: '✓ واجهة هادئة بدون إعلانات',
    demo_shuffle: 'تغيير التنسيق ↻',
    demo_add_coat: '+ معطف خارجي',
    demo_remove_coat: 'إزالة المعطف',
    demo_match: '★ التناسق %',
    feat_eyebrow: 'مميزات الخزانة الذكية',
    feat_title: 'ليس مجرد تطبيق خزانة — بل مساعد أناقتك اليومي كل صباح.',
    feat_sub:
      'بدون إعلانات أو ضجيج شبكات اجتماعية — فقط خزانتك وأناقتك الخاصة.',
    b1_tag: 'مانيكان بنسب حقيقية وصورتك الشخصية',
    b1_title: 'شاهدي ملابسك مرتداة وغيّري القطع بلمسة',
    b1_desc:
      'اختاري مجسماً نسائياً أو رجالياً أو استخدمي صورتك الشخصية على جهازك فقط لتجربة التنسيقات مباشرة بخصوصية تامة.',
    b2_tag: 'خزانة رقمية في 10 ثوانٍ',
    b2_title: 'رفع جماعي أو لصق رابط المتجر',
    b2_desc:
      'اختاري أكثر من 10 صور دفعة واحدة أو الصقي رابط المنتج؛ يتعرف Closoria على اللون الأساسي ويزيل الخلفية تلقائياً على جهازك.',
    b3_tag: 'سفر وحقيبة ذكية',
    b3_title: 'من فرشاة الأسنان إلى تنسيقات كل يوم',
    b3_desc:
      'يجلب طقس وجهتك تلقائياً وينشئ قائمة العناية الشخصية والإلكترونيات وخطة تنسيقات يومية كاملة.',
    b4_tag: 'الوضع المحتشم وتحليل الألوان',
    b4_title: 'قواعدك الخاصة وتحليل موسم الألوان',
    b4_desc:
      'فعّلي الوضع المحتشم بلمسة واحدة، حددي موسم ألوانك، واختبري عدد التنسيقات الجديدة قبل شراء أي قطعة.',
    b5_tag: 'خصوصية 100% على جهازك',
    b5_title: 'صورك لا تغادر هاتفك أبداً',
    b5_desc:
      'جميع صور ملابسك وسجل الغسيل والارتداء محفوظة على جهازك فقط مع نسخ احتياطي كامل بلمسة واحدة.',
    diff_eyebrow: 'ما يميزنا عن المنافسين',
    diff_title: 'كل ما ينقص تطبيقات الخزانة الأخرى — في تطبيق واحد هادئ.',
    diff_sub:
      'لا تقييد لبياناتك، لا اقتراح لملابس في الغسيل، لا إعلانات مزعجة، ولا واجهات معقدة.',
    d1_pill: 'حصرياً في Closoria',
    d1_title: 'اختبري قبل الشراء',
    d1_desc:
      'اعرفي كم تنسيقاً جديداً ستفتحينه مع خزانتك الحالية قبل شراء أي قطعة جديدة.',
    d2_pill: 'ذكي للحياة اليومية',
    d2_title: 'تتبع الغسيل وتنبيه فرق الحرارة',
    d2_desc:
      'لا يقترح أبداً القطع الموجودة في سلة الغسيل، وينبهك لإضافة طبقة عند تغير الحرارة بين الصباح والمساء بمقدار 7°C+.',
    d3_pill: 'حقيبة متكاملة',
    d3_title: 'من فرشاة الأسنان إلى خطة كل يوم',
    d3_desc:
      'ليس ملابس فقط — بل مستلزمات العناية، الإلكترونيات، الأساسيات وخطة تنسيقات يومية حسب طقس وجهتك.',
    d4_pill: 'بدون مخاطر سحابية',
    d4_title: 'صورتك الشخصية + 100% على جهازك',
    d4_desc:
      'استخدمي صورتك على هاتفك فقط. لا يتم رفع أي صور لأي خادم خارجي.',
    d5_pill: 'تحليلات ذكية',
    d5_title: 'التكلفة لكل ارتداء وفجوات الخزانة',
    d5_desc:
      'اكتشفي أي القطع استحقّت سعرها وأي قطعة ناقصة ستمنحك أكبر عدد من التنسيقات.',
    d6_pill: 'ملكية كاملة',
    d6_title: 'نسخ احتياطي بلمسة واحدة وتجربة بلا إعلانات',
    d6_desc:
      'بياناتك ملكك دائماً — انسخي واستعيدي خزانتك بضغطة واحدة في تطبيق سريع وهادئ.',
    cmp_col_feat: 'الميزة',
    cmp_col_other: 'التطبيقات الأخرى',
    cmp_1: 'عرض الملابس على مانيكان بنسب حقيقية',
    cmp_1_o: 'ضعيف • شبكة مسطحة غالباً',
    cmp_2: 'التنسيق على صورتك الشخصية (على جهازك فقط)',
    cmp_2_o: 'محدود • برصيد مدفوع أو غير متوفر',
    cmp_3: 'محاكاة الاختبار قبل الشراء (عدد التنسيقات الجديدة)',
    cmp_3_o: 'غير متوفر',
    cmp_4: 'حقيبة ذكية: عناية شخصية، إلكترونيات وأساسيات (الأيام+1)',
    cmp_4_o: 'غير كافٍ • ملابس فقط',
    cmp_5: 'خطة تنسيقات يومية للسفر حسب طقس الوجهة',
    cmp_5_o: 'غير متوفر',
    cmp_6: 'تنبيه فرق الحرارة بين الصباح والمساء (7°C+)',
    cmp_6_o: 'غير متوفر',
    cmp_7: 'تتبع سلة الغسيل (لا يقترح القطع المتسخة)',
    cmp_7_o: 'غير متوفر',
    cmp_8: 'الوضع المحتشم (تصفية بلمسة واحدة)',
    cmp_8_o: 'غير متوفر',
    cmp_9: 'ملف موسم الألوان الشخصي (ربيع / صيف / خريف / شتاء)',
    cmp_9_o: 'نادر / ضعيف',
    cmp_10: 'رفع صور جماعي واستيراد من رابط المتجر',
    cmp_10_o: 'بطيء • قطعة بقطعة',
    cmp_11: 'تحليل فجوات الخزانة والتكلفة لكل ارتداء',
    cmp_11_o: 'محدود • عداد بسيط',
    cmp_12: 'تحدي كبسولة 30 يوماً وتقويم أسبوعي',
    cmp_12_o: 'محدود',
    cmp_13: 'خصوصية 100% على الجهاز (لا تُرفع صورك للسحابة)',
    cmp_13_o: 'حساب سحابي إجباري',
    cmp_14: 'نسخ احتياطي كامل بلمسة واحدة وبدون إعلانات',
    cmp_14_o: 'تقييد البيانات وإعلانات',
    cta_eyebrow: 'ابدئي الآن',
    cta_title: 'هل أنتِ مستعدة لإعادة اكتشاف خزانتك؟',
    cta_sub:
      'حمّلي Closoria — شاهدي ماذا ترتدين كل صباح في ثوانٍ وخططي لحقيبة سفرك بلمسة واحدة.',
    footer_copy: '© 2026 Closoria (closoria.com). جميع الحقوق محفوظة.',
  },
  es: {
    nav_features: 'Funciones',
    nav_difference: '¿Por qué Closoria?',
    nav_privacy: 'Privacidad',
    nav_terms: 'Términos de uso',
    nav_download: 'Descargar',
    eyebrow: 'Armario Digital y Asistente de Estilo',
    hero_h1_a: 'Más Looks.',
    hero_h1_b: 'Más Tú.',
    footer_tagline: 'Tu Armario, Tu Estilo, Tus Combinaciones.',
    hero_lead:
      'Redescubre tu armario en lugar de comprar más. Visualiza tus looks diarios según el clima en un maniquí o tu propia foto y prepara tu maleta en minutos.',
    store_ios_sub: 'Descárgalo en el',
    store_android_sub: 'DISPONIBLE EN',
    trust_1: '✓ Privacidad 100% en tu dispositivo',
    trust_2: '✓ Descarga gratuita',
    trust_3: '✓ Sin anuncios y diseño sereno',
    demo_shuffle: 'Cambiar look ↻',
    demo_add_coat: '+ Abrigo',
    demo_remove_coat: 'Quitar abrigo',
    demo_match: '★ Armonía ',
    feat_eyebrow: 'Funciones Lookbook',
    feat_title: 'Más que un catálogo: tu asistente de estilo cada mañana.',
    feat_sub:
      'Sin redes sociales ruidosas ni anuncios — solo tu armario y tu estilo personal.',
    b1_tag: 'Maniquí Real y Tu Propia Foto',
    b1_title: 'Ve tus prendas puestas y cámbialas con un toque',
    b1_desc:
      'Elige silueta femenina, masculina o unisex — o usa tu propia foto de forma privada en tu teléfono.',
    b2_tag: 'Armario Digital en 10 Segundos',
    b2_title: 'Carga múltiple o pega el enlace de la tienda',
    b2_desc:
      'Selecciona 10+ fotos a la vez o pega la URL del producto; Closoria detecta el color y limpia el fondo en tu dispositivo.',
    b3_tag: 'Viajes y Maleta Inteligente',
    b3_title: 'Desde el cepillo de dientes hasta looks día a día',
    b3_desc:
      'Consulta el clima de tu destino y genera tu lista de higiene, electrónica y plan diario de outfits.',
    b4_tag: 'Modo Modesto y Colorimetría',
    b4_title: 'Tus reglas y tu estación de color personal',
    b4_desc:
      'Activa el Modo Modesto en un toque, define tu paleta estacional y prueba cuántos looks abre una prenda antes de comprarla.',
    b5_tag: 'Privacidad 100% Local',
    b5_title: 'Tus fotos nunca salen de tu teléfono',
    b5_desc:
      'Todas tus prendas, lavandería e historial se guardan solo en tu dispositivo con respaldo completo en un toque.',
    diff_eyebrow: 'Lo que otros no tienen',
    diff_title: 'Todo lo que falta en otras apps de armario, en un solo lugar.',
    diff_sub:
      'Sin datos bloqueados, sin sugerir ropa sucia, sin anuncios y sin interfaces recargadas.',
    d1_pill: 'Exclusivo de Closoria',
    d1_title: 'Prueba Antes de Comprar',
    d1_desc:
      'Simula cuántos nuevos conjuntos desbloquea una prenda con tu armario actual antes de pagar.',
    d2_pill: 'Vida Real',
    d2_title: 'Control de Lavandería y Cambio Térmico',
    d2_desc:
      'Nunca sugiere prendas en el cesto de ropa sucia y avisa si hay más de 7°C de diferencia entre mañana y noche.',
    d3_pill: 'Maleta Completa',
    d3_title: 'Higiene, Electrónica y Looks Diarios',
    d3_desc:
      'No solo ropa: artículos personales, cargadores, básicos (días+1) y outfits día por día según el clima.',
    d4_pill: 'Cero Riesgo en la Nube',
    d4_title: 'Tu Propia Foto + 100% en tu Teléfono',
    d4_desc:
      'Usa tu foto únicamente en tu dispositivo. Cero subidas a servidores externos.',
    d5_pill: 'Análisis Inteligente',
    d5_title: 'Coste por Uso y Huecos del Armario',
    d5_desc:
      'Descubre qué prendas amortizas más y qué pieza clave multiplicará tus combinaciones.',
    d6_pill: 'Libertad Total',
    d6_title: 'Respaldo en Un Toque y Cero Anuncios',
    d6_desc:
      'Exporta o restaura todo tu armario cuando quieras con un toque. Rápido, tranquilo y sin anuncios.',
    cmp_col_feat: 'Función',
    cmp_col_other: 'Otras Apps',
    cmp_1: 'Vista vestida en maniquí con proporciones reales',
    cmp_1_o: 'Débil • Solo cuadrícula plana',
    cmp_2: 'Prueba en tu propia foto (100% en el dispositivo)',
    cmp_2_o: 'Limitado • Créditos de pago o no',
    cmp_3: 'Simulador Prueba Antes de Comprar',
    cmp_3_o: 'No disponible',
    cmp_4: 'Maleta inteligente: higiene, electrónica y básicos (días+1)',
    cmp_4_o: 'Insuficiente • Solo ropa básica',
    cmp_5: 'Plan diario de looks según el clima del destino',
    cmp_5_o: 'No disponible',
    cmp_6: 'Alerta de cambio térmico mañana/noche (7°C+)',
    cmp_6_o: 'No disponible',
    cmp_7: 'Control de cesto de lavandería',
    cmp_7_o: 'No disponible',
    cmp_8: 'Modo Modesto (filtro en un toque)',
    cmp_8_o: 'No disponible',
    cmp_9: 'Estación de Color Personal (Primavera/Verano/Otoño/Invierno)',
    cmp_9_o: 'Escaso / Débil',
    cmp_10: 'Carga masiva de fotos e importación por URL de tienda',
    cmp_10_o: 'Lento • Uno por uno',
    cmp_11: 'Análisis de huecos del armario y Coste por Uso',
    cmp_11_o: 'Insuficiente • Contador básico',
    cmp_12: 'Cápsula de 30 días y Calendario Semanal',
    cmp_12_o: 'Limitado',
    cmp_13: 'Privacidad 100% local (tus fotos no suben a servidores)',
    cmp_13_o: 'Cuenta en la nube obligatoria',
    cmp_14: 'Respaldo completo en un toque y cero anuncios',
    cmp_14_o: 'Bloqueo de datos y anuncios',
    cta_eyebrow: 'Empieza Ahora',
    cta_title: '¿Lista para redescubrir tu armario?',
    cta_sub:
      'Descarga Closoria: decide qué ponerte en segundos cada mañana y haz tu maleta sin estrés.',
    footer_copy: '© 2026 Closoria (closoria.com). Todos los derechos reservados.',
  },
  de: {
    nav_features: 'Funktionen',
    nav_difference: 'Warum Closoria?',
    nav_privacy: 'Datenschutz',
    nav_terms: 'Nutzungsbedingungen',
    nav_download: 'Laden',
    eyebrow: 'Digitaler Kleiderschrank & Stil-Assistent',
    hero_h1_a: 'Mehr Outfits.',
    hero_h1_b: 'Mehr Du.',
    footer_tagline: 'Dein Schrank, Dein Stil, Deine Kombinationen.',
    hero_lead:
      'Entdecke deinen Kleiderschrank neu statt ständig neu zu kaufen. Sieh tägliche Wetter-Outfits direkt an einer Figur oder deinem eigenen Foto und packe Koffer in Minuten.',
    store_ios_sub: 'Laden im',
    store_android_sub: 'JETZT BEI',
    trust_1: '✓ 100% lokal auf deinem Gerät',
    trust_2: '✓ Kostenlos starten',
    trust_3: '✓ Werbefrei & ruhig',
    demo_shuffle: 'Outfit wechseln ↻',
    demo_add_coat: '+ Mantel',
    demo_remove_coat: 'Mantel aus',
    demo_match: '★ Match ',
    feat_eyebrow: 'Lookbook-Funktionen',
    feat_title: 'Mehr als ein Katalog — dein ruhiger Stil-Assistent am Morgen.',
    feat_sub:
      'Ohne laute Social-Feeds und ohne Werbung — nur dein Kleiderschrank und dein Stil.',
    b1_tag: 'Proportionale Figur & Eigenes Foto',
    b1_title: 'Kleidung angezogen sehen und per Tipp tauschen',
    b1_desc:
      'Wähle weibliche, männliche oder Unisex-Silhouette — oder nutze dein eigenes Foto streng privat auf deinem Gerät.',
    b2_tag: 'Kleiderschrank in 10 Sekunden',
    b2_title: 'Mehrfach-Upload oder Shop-Link einfügen',
    b2_desc:
      'Wähle 10+ Fotos auf einmal oder füge eine Produkt-URL ein; Closoria erkennt Farbe und entfernt helle Hintergründe lokal.',
    b3_tag: 'Reise & Koffer-Planer',
    b3_title: 'Von der Zahnbürste bis zum Tages-Outfit',
    b3_desc:
      'Ruft das Zielwetter ab und erstellt Pflege-, Technik- und Tages-Outfit-Listen automatisch.',
    b4_tag: 'Modest-Modus & Farbtyp',
    b4_title: 'Deine Regeln und dein persönlicher Farbtyp',
    b4_desc:
      'Aktiviere den Modest-Modus mit einem Tipp, lege deinen Farbtyp fest und teste neue Teile vor dem Kauf.',
    b5_tag: '100% Geräteschutz',
    b5_title: 'Deine Fotos verlassen nie dein Handy',
    b5_desc:
      'Alle Bilder, Wäschestatus und Tragehistorie bleiben auf deinem Gerät — inkl. 1-Klick-Vollbackup.',
    diff_eyebrow: 'Was andere nicht bieten',
    diff_title: 'Alles, was anderen Schrank-Apps fehlt — in einer App.',
    diff_sub:
      'Kein Daten-Lock-in, keine schmutzige Wäsche im Vorschlag, keine Werbung.',
    d1_pill: 'Nur bei Closoria',
    d1_title: 'Vor dem Kauf testen',
    d1_desc:
      'Simuliere vor dem Kauf, wie viele neue Outfits ein Teil mit deinem Schrank freischaltet.',
    d2_pill: 'Alltagstauglich',
    d2_title: 'Wäschekorb & Temperatur-Warnung',
    d2_desc:
      'Schlägt nie Teile in der Wäsche vor und warnt bei 7°C+ Unterschied zwischen Morgen und Abend.',
    d3_pill: 'Kompletter Koffer',
    d3_title: 'Pflege, Technik & Tages-Outfits',
    d3_desc:
      'Nicht nur Kleidung — auch Hygiene, Elektronik, Basics (Tage+1) und tägliche Outfits nach Zielwetter.',
    d4_pill: 'Kein Cloud-Risiko',
    d4_title: 'Eigenes Foto + 100% Lokal',
    d4_desc:
      'Nutze dein eigenes Foto ausschließlich auf deinem Smartphone. Null Server-Uploads.',
    d5_pill: 'Smarte Analyse',
    d5_title: 'Kosten pro Tragen & Schrank-Lücken',
    d5_desc:
      'Sieh, welche Teile sich auszahlen und welches fehlende Stück die meisten Outfits ermöglicht.',
    d6_pill: 'Volle Kontrolle',
    d6_title: '1-Klick-Backup & Werbefrei',
    d6_desc:
      'Sichere oder stelle deinen gesamten Schrank jederzeit wieder her. Schnell, ruhig und werbefrei.',
    cmp_col_feat: 'Funktion',
    cmp_col_other: 'Andere Apps',
    cmp_1: 'Proportionale Figur mit angezogener Kleidung',
    cmp_1_o: 'Schwach • Meist flaches Raster',
    cmp_2: 'Anprobe auf eigenem Foto (100% lokal)',
    cmp_2_o: 'Begrenzt • Bezahl-Credits oder nein',
    cmp_3: 'Vor-dem-Kauf-Outfit-Simulator',
    cmp_3_o: 'Nicht verfügbar',
    cmp_4: 'Smarter Koffer: Pflege, Technik & Basics (Tage+1)',
    cmp_4_o: 'Unzureichend • Nur Kleidung',
    cmp_5: 'Tages-Outfit-Plan nach Zielwetter',
    cmp_5_o: 'Nicht verfügbar',
    cmp_6: 'Temperaturwechsel-Warnung (7°C+)',
    cmp_6_o: 'Nicht verfügbar',
    cmp_7: 'Wäschekorb-Tracking (keine Schmutzwäsche)',
    cmp_7_o: 'Nicht verfügbar',
    cmp_8: 'Modest-Modus (1-Tipp-Filter)',
    cmp_8_o: 'Nicht verfügbar',
    cmp_9: 'Persönlicher Farbtyp (Frühling/Sommer/Herbst/Winter)',
    cmp_9_o: 'Selten / Schwach',
    cmp_10: 'Mehrfach-Upload & Shop-URL-Import',
    cmp_10_o: 'Langsam • Meist einzeln',
    cmp_11: 'Schrank-Lücken-Analyse & Kosten pro Tragen',
    cmp_11_o: 'Unzureichend • Einfacher Zähler',
    cmp_12: '30-Tage-Kapsel & Wochen-Outfit-Kalender',
    cmp_12_o: 'Begrenzt',
    cmp_13: '100% lokal auf dem Gerät (kein Cloud-Upload)',
    cmp_13_o: 'Cloud-Zwang',
    cmp_14: '1-Klick-Vollbackup & werbefreie UI',
    cmp_14_o: 'Daten-Lock-in & Werbung',
    cta_eyebrow: 'Jetzt starten',
    cta_title: 'Bereit, deinen Kleiderschrank neu zu entdecken?',
    cta_sub:
      'Lade Closoria herunter — sieh jeden Morgen in Sekunden, was du trägst, und packe smarter.',
    footer_copy: '© 2026 Closoria (closoria.com). Alle Rechte vorbehalten.',
  },
  fr: {
    nav_features: 'Fonctionnalités',
    nav_difference: 'Pourquoi Closoria ?',
    nav_privacy: 'Confidentialité',
    nav_terms: "Conditions d'utilisation",
    nav_download: 'Télécharger',
    eyebrow: 'Garde-Robe Digitale & Assistant Style',
    hero_h1_a: 'Plus de Tenues.',
    hero_h1_b: 'Plus de Vous.',
    footer_tagline: 'Votre Dressing, Votre Style, Vos Combinaisons.',
    hero_lead:
      'Redécouvrez votre dressing au lieu d’acheter plus. Visualisez vos tenues du jour selon la météo sur mannequin ou votre propre photo, et préparez votre valise en quelques minutes.',
    store_ios_sub: 'Télécharger dans',
    store_android_sub: 'DISPONIBLE SUR',
    trust_1: '✓ 100% privé sur votre appareil',
    trust_2: '✓ Téléchargement gratuit',
    trust_3: '✓ Sans pub & interface apaisante',
    demo_shuffle: 'Changer de tenue ↻',
    demo_add_coat: '+ Manteau',
    demo_remove_coat: 'Retirer manteau',
    demo_match: '★ Accord ',
    feat_eyebrow: 'Fonctions Lookbook',
    feat_title: 'Bien plus qu’un catalogue : votre assistant style chaque matin.',
    feat_sub:
      'Sans flux social bruyant ni publicité — uniquement votre garde-robe et votre style.',
    b1_tag: 'Mannequin Proportionné & Votre Photo',
    b1_title: 'Voyez vos vêtements portés et changez-les en un geste',
    b1_desc:
      'Choisissez une silhouette femme, homme ou unisexe — ou utilisez votre propre photo uniquement sur votre téléphone.',
    b2_tag: 'Dressing en 10 Secondes',
    b2_title: 'Import multiple ou lien boutique',
    b2_desc:
      'Importez 10+ photos d’un coup ou collez l’URL d’un article ; Closoria détecte la couleur et nettoie le fond localement.',
    b3_tag: 'Voyage & Valise Intelligente',
    b3_title: 'De la brosse à dents aux tenues jour par jour',
    b3_desc:
      'Récupère la météo de destination et génère trousse de toilette, électronique et tenues quotidiennes.',
    b4_tag: 'Mode Modeste & Colorimétrie',
    b4_title: 'Vos règles et votre saison de couleurs',
    b4_desc:
      'Activez le Mode Modeste en un clic, définissez votre palette et testez combien de tenues un futur achat débloque.',
    b5_tag: 'Confidentialité 100% Locale',
    b5_title: 'Vos photos ne quittent jamais votre téléphone',
    b5_desc:
      'Images, panier à linge et historique restent sur votre appareil, avec sauvegarde complète en un clic.',
    diff_eyebrow: 'Ce que les autres n’ont pas',
    diff_title: 'Tout ce qui manque aux autres apps dressing, réuni ici.',
    diff_sub:
      'Pas de données captives, pas de linge sale suggéré, pas de publicités.',
    d1_pill: 'Exclusif Closoria',
    d1_title: 'Tester Avant d’Acheter',
    d1_desc:
      'Simulez combien de nouvelles tenues une pièce crée avec votre dressing actuel avant de l’acheter.',
    d2_pill: 'Vraie Vie',
    d2_title: 'Suivi Linge & Alerte Écart Thermique',
    d2_desc:
      'Ne propose jamais vos pièces au lavage et vous avertit si l’écart matin/soir dépasse 7°C.',
    d3_pill: 'Valise Complète',
    d3_title: 'Toilette, Électronique & Tenues du Jour',
    d3_desc:
      'Bien plus que des vêtements : essentiels (jours+1), soins, chargeurs et plan de tenues selon la météo.',
    d4_pill: 'Zéro Risque Cloud',
    d4_title: 'Votre Photo + 100% Sur Appareil',
    d4_desc:
      'Utilisez votre photo uniquement sur votre téléphone. Aucun envoi sur serveur.',
    d5_pill: 'Analyses Intelligentes',
    d5_title: 'Coût par Port & Pièces Manquantes',
    d5_desc:
      'Identifiez vos pièces les plus rentables et l’article manquant qui multiplie vos tenues.',
    d6_pill: 'Liberté Totale',
    d6_title: 'Sauvegarde en Un Clic & Zéro Publicité',
    d6_desc:
      'Exportez ou restaurez tout votre dressing à tout moment. Rapide, calme et sans pub.',
    cmp_col_feat: 'Fonctionnalité',
    cmp_col_other: 'Autres Apps',
    cmp_1: 'Mannequin proportionné habillé',
    cmp_1_o: 'Faible • Surtout grille à plat',
    cmp_2: 'Essayage sur votre propre photo (100% local)',
    cmp_2_o: 'Limité • Crédits payants ou absent',
    cmp_3: 'Simulateur Tester Avant d’Acheter',
    cmp_3_o: 'Absent',
    cmp_4: 'Valise complète : toilette, électronique et essentiels (j+1)',
    cmp_4_o: 'Insuffisant • Vêtements seuls',
    cmp_5: 'Plan de tenues jour par jour selon météo locale',
    cmp_5_o: 'Absent',
    cmp_6: 'Alerte écart thermique matin/soir (7°C+)',
    cmp_6_o: 'Absent',
    cmp_7: 'Suivi panier à linge (exclut le linge sale)',
    cmp_7_o: 'Absent',
    cmp_8: 'Mode Modeste (filtre en un geste)',
    cmp_8_o: 'Absent',
    cmp_9: 'Saison de couleurs personnelle',
    cmp_9_o: 'Rare / Faible',
    cmp_10: 'Import multiple & lien produit boutique (URL)',
    cmp_10_o: 'Lent • Un par un',
    cmp_11: 'Analyse des pièces manquantes & Coût par Port',
    cmp_11_o: 'Insuffisant • Compteur basique',
    cmp_12: 'Capsule 30 jours & Calendrier Hebdomadaire',
    cmp_12_o: 'Limité',
    cmp_13: 'Confidentialité 100% locale (zéro cloud)',
    cmp_13_o: 'Compte cloud imposé',
    cmp_14: 'Sauvegarde complète en un clic & sans publicité',
    cmp_14_o: 'Verrouillage & pubs',
    cta_eyebrow: 'Commencer',
    cta_title: 'Prête à redécouvrir votre garde-robe ?',
    cta_sub:
      'Téléchargez Closoria — trouvez votre tenue en quelques secondes chaque matin et préparez vos valises sans effort.',
    footer_copy: '© 2026 Closoria (closoria.com). Tous droits réservés.',
  },
  id: {
    nav_features: 'Fitur',
    nav_difference: 'Mengapa Closoria?',
    nav_privacy: 'Privasi',
    nav_terms: 'Ketentuan',
    nav_download: 'Unduh',
    eyebrow: 'Lemari Digital & Asisten Gaya Pribadi',
    hero_h1_a: 'Lebih Banyak Outfit.',
    hero_h1_b: 'Lebih Jadi Dirimu.',
    footer_tagline: 'Lemarimu, Gayamu, Padu Padanmu.',
    hero_lead:
      'Temukan kembali isi lemarimu tanpa harus terus membeli baru. Lihat padu padan harian sesuai cuaca di manekin atau fotomu sendiri, dan siapkan koper dalam hitungan menit.',
    store_ios_sub: 'Unduh di',
    store_android_sub: 'TEMUKAN DI',
    trust_1: '✓ Privasi 100% di Perangkat',
    trust_2: '✓ Unduh Gratis',
    trust_3: '✓ Bebas Iklan & Nyaman',
    demo_shuffle: 'Ganti Outfit ↻',
    demo_add_coat: '+ Outer',
    demo_remove_coat: 'Lepas Outer',
    demo_match: '★ Cocok ',
    feat_eyebrow: 'Fitur Lookbook',
    feat_title: 'Bukan sekadar katalog lemari — asisten gayamu setiap pagi.',
    feat_sub:
      'Tanpa feed sosial yang ramai dan tanpa iklan — hanya lemarimu dan gayamu.',
    b1_tag: 'Manekin Proporsional & Fotomu Sendiri',
    b1_title: 'Lihat pakaian terpasang, ketuk untuk mengganti',
    b1_desc:
      'Pilih siluet Wanita, Pria, atau Unisex — atau gunakan foto pribadimu secara lokal di ponsel.',
    b2_tag: 'Lemari Digital dalam 10 Detik',
    b2_title: 'Unggah massal atau tempel tautan toko',
    b2_desc:
      'Pilih 10+ foto sekaligus atau tempel URL produk; Closoria mendeteksi warna dan membersihkan latar secara lokal.',
    b3_tag: 'Koper & Perjalanan Pintar',
    b3_title: 'Dari sikat gigi hingga outfit harian',
    b3_desc:
      'Mengambil cuaca kota tujuan dan membuat daftar perlengkapan pribadi, elektronik, serta outfit hari demi hari.',
    b4_tag: 'Mode Modest & Analisis Warna',
    b4_title: 'Aturan pribadimu dan musim warna',
    b4_desc:
      'Aktifkan Mode Modest/Hijab dalam satu ketukan, atur profil warna, dan uji outfit baru sebelum membeli.',
    b5_tag: 'Privasi 100% di Perangkat',
    b5_title: 'Fotomu tidak pernah keluar dari ponsel',
    b5_desc:
      'Semua foto, status cucian, dan riwayat pakai tersimpan di perangkatmu dengan cadangan penuh sekali ketuk.',
    diff_eyebrow: 'Keunggulan Unik',
    diff_title: 'Semua yang tidak dimiliki aplikasi lemari lain — dalam satu tempat.',
    diff_sub:
      'Tanpa data terkunci, tanpa rekomendasi baju kotor, dan tanpa iklan.',
    d1_pill: 'Eksklusif Closoria',
    d1_title: 'Uji Sebelum Membeli',
    d1_desc:
      'Lihat berapa banyak outfit baru yang tercipta dengan lemarimu sebelum membeli pakaian baru.',
    d2_pill: 'Pintar Sehari-hari',
    d2_title: 'Pelacak Cucian & Peringatan Suhu',
    d2_desc:
      'Tidak pernah menyarankan baju kotor dan mengingatkan jaket bila suhu pagi-malam berbeda 7°C+.',
    d3_pill: 'Koper Lengkap',
    d3_title: 'Dari Sikat Gigi hingga Outfit Harian',
    d3_desc:
      'Bukan hanya baju — perlengkapan mandi, elektronik, kebutuhan dasar, dan rencana outfit harian.',
    d4_pill: 'Tanpa Risiko Cloud',
    d4_title: 'Fotomu Sendiri + 100% Lokal',
    d4_desc:
      'Gunakan fotomu hanya di ponselmu. Nol unggahan ke server luar.',
    d5_pill: 'Analitik Cerdas',
    d5_title: 'Biaya per Pakai & Analisis Kekurangan',
    d5_desc:
      'Ketahui pakaian paling bernilai dan item apa yang paling banyak membuka kombinasi baru.',
    d6_pill: 'Kebebasan Penuh',
    d6_title: 'Cadangan Sekali Ketuk & Bebas Iklan',
    d6_desc:
      'Ekspor atau pulihkan seluruh lemarimu kapan saja. Cepat, tenang, dan tanpa iklan.',
    cmp_col_feat: 'Fitur',
    cmp_col_other: 'Aplikasi Lain',
    cmp_1: 'Tampilan pakaian di manekin proporsional',
    cmp_1_o: 'Lemah • Umumnya grid datar',
    cmp_2: 'Coba di foto pribadimu sendiri (100% lokal)',
    cmp_2_o: 'Terbatas • Kredit berbayar / tidak ada',
    cmp_3: 'Simulasi Uji Sebelum Membeli',
    cmp_3_o: 'Tidak ada',
    cmp_4: 'Koper pintar: perawatan diri, elektronik & kebutuhan dasar',
    cmp_4_o: 'Kurang • Hanya daftar baju',
    cmp_5: 'Rencana outfit harian sesuai cuaca kota tujuan',
    cmp_5_o: 'Tidak ada',
    cmp_6: 'Peringatan selisih suhu pagi-malam (7°C+)',
    cmp_6_o: 'Tidak ada',
    cmp_7: 'Pelacak keranjang cucian',
    cmp_7_o: 'Tidak ada',
    cmp_8: 'Mode Modest / Hijab (filter sekali ketuk)',
    cmp_8_o: 'Tidak ada',
    cmp_9: 'Profil Musim Warna Pribadi',
    cmp_9_o: 'Jarang / Lemah',
    cmp_10: 'Unggah massal & impor dari URL toko',
    cmp_10_o: 'Lambat • Satu per satu',
    cmp_11: 'Analisis Kekurangan Lemari & Biaya per Pakai',
    cmp_11_o: 'Kurang • Penghitung dasar',
    cmp_12: 'Kapsul 30 Hari & Kalender Outfit Mingguan',
    cmp_12_o: 'Terbatas',
    cmp_13: 'Privasi 100% di perangkat (tanpa unggah server)',
    cmp_13_o: 'Wajib akun cloud',
    cmp_14: 'Cadangan penuh sekali ketuk & bebas iklan',
    cmp_14_o: 'Data terkunci & iklan',
    cta_eyebrow: 'Mulai Sekarang',
    cta_title: 'Siap menemukan kembali isi lemarimu?',
    cta_sub:
      'Unduh Closoria — tentukan outfit pagimu dalam hitungan detik dan kemas koper lebih cerdas.',
    footer_copy: '© 2026 Closoria (closoria.com). Hak cipta dilindungi.',
  },
  pt: {
    nav_features: 'Recursos',
    nav_difference: 'Por que Closoria?',
    nav_privacy: 'Privacidade',
    nav_terms: 'Termos de Uso',
    nav_download: 'Baixar',
    eyebrow: 'Guarda-Roupa Digital e Assistente de Estilo',
    hero_h1_a: 'Mais Looks.',
    hero_h1_b: 'Mais Você.',
    footer_tagline: 'Seu Closet, Seu Estilo, Suas Combinações.',
    hero_lead:
      'Redescubra seu guarda-roupa em vez de comprar mais. Veja looks diários conforme o clima no manequim ou na sua própria foto e monte sua mala em minutos.',
    store_ios_sub: 'Baixar na',
    store_android_sub: 'DISPONÍVEL NO',
    trust_1: '✓ 100% Privado no Dispositivo',
    trust_2: '✓ Download Gratuito',
    trust_3: '✓ Sem Anúncios e Visual Leve',
    demo_shuffle: 'Trocar Look ↻',
    demo_add_coat: '+ Casaco',
    demo_remove_coat: 'Tirar Casaco',
    demo_match: '★ Harmonia ',
    feat_eyebrow: 'Recursos Lookbook',
    feat_title: 'Mais que um catálogo: seu assistente de estilo toda manhã.',
    feat_sub:
      'Sem redes sociais barulhentas nem anúncios — apenas o seu guarda-roupa e o seu estilo.',
    b1_tag: 'Manequim Real e Sua Foto',
    b1_title: 'Veja as roupas vestidas e troque com um toque',
    b1_desc:
      'Escolha silhueta feminina, masculina ou unissex — ou use sua própria foto com privacidade total no celular.',
    b2_tag: 'Closet Digital em 10 Segundos',
    b2_title: 'Envio em lote ou cole o link da loja',
    b2_desc:
      'Selecione 10+ fotos de uma vez ou cole a URL do produto; o Closoria detecta a cor e limpa o fundo localmente.',
    b3_tag: 'Viagem e Mala Inteligente',
    b3_title: 'Da escova de dentes aos looks dia a dia',
    b3_desc:
      'Consulta o clima do destino e gera itens de higiene, eletrônicos e looks diários automaticamente.',
    b4_tag: 'Modo Modesto e Colorimetria',
    b4_title: 'Suas regras e sua estação de cores',
    b4_desc:
      'Ative o Modo Modesto em um toque, defina sua paleta pessoal e teste quantos looks uma peça nova libera antes de comprar.',
    b5_tag: 'Privacidade 100% Local',
    b5_title: 'Suas fotos nunca saem do celular',
    b5_desc:
      'Todas as fotos, lavanderia e histórico ficam no seu aparelho com backup completo em um toque.',
    diff_eyebrow: 'Diferenciais Exclusivos',
    diff_title: 'Tudo o que falta nos outros apps de closet, em um só lugar.',
    diff_sub:
      'Sem dados presos, sem sugerir roupa suja e sem anúncios.',
    d1_pill: 'Exclusivo Closoria',
    d1_title: 'Teste Antes de Comprar',
    d1_desc:
      'Simule quantos novos looks uma peça cria com seu closet atual antes de gastar.',
    d2_pill: 'Vida Real',
    d2_title: 'Cesto de Lavanderia e Alerta Térmico',
    d2_desc:
      'Nunca sugere peças sujas e avisa se houver diferença de 7°C+ entre manhã e noite.',
    d3_pill: 'Mala Completa',
    d3_title: 'Higiene, Eletrônicos e Looks Diários',
    d3_desc:
      'Não só roupas: itens pessoais, carregadores, essenciais (dias+1) e plano diário segundo o clima.',
    d4_pill: 'Zero Risco na Nuvem',
    d4_title: 'Sua Própria Foto + 100% Local',
    d4_desc:
      'Use sua foto apenas no seu telefone. Zero uploads para servidores.',
    d5_pill: 'Análise Inteligente',
    d5_title: 'Custo por Uso e Peças Faltantes',
    d5_desc:
      'Veja quais peças mais compensam e qual item faltante desbloqueia mais combinações.',
    d6_pill: 'Liberdade Total',
    d6_title: 'Backup em Um Toque e Experiência Sem Anúncios',
    d6_desc:
      'Exporte ou restaure seu closet inteiro quando quiser. Rápido, calmo e sem anúncios.',
    cmp_col_feat: 'Recurso',
    cmp_col_other: 'Outros Apps',
    cmp_1: 'Visualização vestida em manequim proporcional',
    cmp_1_o: 'Fraco • Quase sempre grade plana',
    cmp_2: 'Prove na sua própria foto (100% no aparelho)',
    cmp_2_o: 'Limitado • Créditos pagos ou não há',
    cmp_3: 'Simulador Teste Antes de Comprar',
    cmp_3_o: 'Indisponível',
    cmp_4: 'Mala completa: higiene, eletrônicos e essenciais (dias+1)',
    cmp_4_o: 'Insuficiente • Só lista de roupas',
    cmp_5: 'Plano diário de looks conforme o clima do destino',
    cmp_5_o: 'Indisponível',
    cmp_6: 'Alerta de variação térmica manhã/noite (7°C+)',
    cmp_6_o: 'Indisponível',
    cmp_7: 'Controle de cesto de lavanderia',
    cmp_7_o: 'Indisponível',
    cmp_8: 'Modo Modesto (filtro em um toque)',
    cmp_8_o: 'Indisponível',
    cmp_9: 'Estação de Cores Pessoal',
    cmp_9_o: 'Raro / Fraco',
    cmp_10: 'Envio em lote e importação por URL da loja',
    cmp_10_o: 'Lento • Um por um',
    cmp_11: 'Análise de peças faltantes e Custo por Uso',
    cmp_11_o: 'Insuficiente • Contador básico',
    cmp_12: 'Cápsula de 30 dias e Calendário Semanal',
    cmp_12_o: 'Limitado',
    cmp_13: 'Privacidade 100% local (sem envio à nuvem)',
    cmp_13_o: 'Conta na nuvem obrigatória',
    cmp_14: 'Backup completo em um toque e sem anúncios',
    cmp_14_o: 'Dados presos e anúncios',
    cta_eyebrow: 'Comece Agora',
    cta_title: 'Pronta para redescobrir seu guarda-roupa?',
    cta_sub:
      'Baixe o Closoria — veja o que vestir em segundos toda manhã e faça malas sem estresse.',
    footer_copy: '© 2026 Closoria (closoria.com). Todos os direitos reservados.',
  },
  ko: {
    nav_features: '기능',
    nav_difference: '왜 Closoria인가?',
    nav_privacy: '개인정보',
    nav_terms: '이용약관',
    nav_download: '다운로드',
    eyebrow: '디지털 옷장 & 퍼스널 스타일 어시스턴트',
    hero_h1_a: '더 많은 코디.',
    hero_h1_b: '더 나다운 스타일.',
    footer_tagline: '내 옷장, 내 스타일, 내 조합.',
    hero_lead:
      '새 옷을 사기 전에 지금 가진 옷장을 다시 발견하세요. 날씨에 맞는 데일리 코디를 마네킹이나 내 사진 위에서 확인하고 여행 짐도 몇 분 만에 완성하세요.',
    store_ios_sub: '다운로드하기',
    store_android_sub: '다운로드하기',
    trust_1: '✓ 100% 기기 내 프라이버시',
    trust_2: '✓ 무료 다운로드 시작',
    trust_3: '✓ 광고 없는 깔끔한 UI',
    demo_shuffle: '코디 변경 ↻',
    demo_add_coat: '+ 아우터',
    demo_remove_coat: '아우터 벗기',
    demo_match: '★ 조화 ',
    feat_eyebrow: '룩북 주요 기능',
    feat_title: '단순한 옷장 정리가 아닌, 매일 아침의 스타일 어시스턴트.',
    feat_sub:
      '복잡한 소셜 피드와 광고 없이 — 오직 당신의 옷장과 스타일에만 집중합니다.',
    b1_tag: '실제 비율 마네킹 & 내 사진',
    b1_title: '입혀진 모습 그대로 보고 탭해서 교체',
    b1_desc:
      '여성·남성·유니섹스 실루엣을 선택하거나 내 전신·얼굴 사진을 기기 안에서만 안전하게 적용해 보세요.',
    b2_tag: '10초 디지털 옷장',
    b2_title: '일괄 업로드 또는 쇼핑몰 링크 붙여넣기',
    b2_desc:
      '갤러리에서 10장 이상 한 번에 선택하거나 상품 URL을 붙여넣으면 색상 추출과 배경 정리를 기기에서 자동 처리합니다.',
    b3_tag: '스마트 여행 & 캐리어',
    b3_title: '칫솔부터 날짜별 코디까지 한 번에',
    b3_desc:
      '여행지 날씨를 불러와 세면도구·전자기기 체크리스트와 일자별 코디 계획을 자동으로 만들어 줍니다.',
    b4_tag: '모데스트 모드 & 퍼스널 컬러',
    b4_title: '나만의 스타일 규칙과 컬러 시즌',
    b4_desc:
      '원탭으로 모데스트 모드를 켜고 봄/여름/가을/겨울 컬러 시즌을 설정하며, 구매 전 새 옷의 코디 확장성을 미리 테스트하세요.',
    b5_tag: '100% 기기 내 보관',
    b5_title: '사진이 휴대폰 밖으로 나가지 않습니다',
    b5_desc:
      '모든 의류 사진, 세탁 상태, 착용 기록이 기기에만 저장되며 원탭 전체 백업을 지원합니다.',
    diff_eyebrow: '경쟁 앱에 없는 차별점',
    diff_title: '다른 옷장 앱이 놓친 모든 것을 하나로.',
    diff_sub:
      '데이터 잠금, 세탁물 추천, 광고, 복잡한 화면이 Closoria에는 없습니다.',
    d1_pill: 'Closoria 전용',
    d1_title: '구매 전 코디 테스트',
    d1_desc:
      '새 옷을 사기 전에 기존 옷들과 몇 개의 새 코디가 생기는지 시뮬레이션해 후회 없는 쇼핑을 돕습니다.',
    d2_pill: '실생활 맞춤',
    d2_title: '세탁 바구니 & 일교차 알림',
    d2_desc:
      '세탁 중인 옷은 추천에서 제외하고 아침·저녁 기온 차가 7°C 이상이면 아우터 레이어링을 알려줍니다.',
    d3_pill: '완벽한 캐리어',
    d3_title: '칫솔부터 일자별 코디까지',
    d3_desc:
      '옷뿐만 아니라 개인 위생용품, 충전기, 기본 필수품(일수+1), 현지 날씨 기반 일자별 코디를 제공합니다.',
    d4_pill: '클라우드 위험 제로',
    d4_title: '내 사진 적용 + 100% 온디바이스',
    d4_desc:
      '내 전신·얼굴 사진은 서버로 전송되지 않고 오직 내 휴대폰에서만 처리됩니다.',
    d5_pill: '스마트 분석',
    d5_title: '착용당 비용 & 옷장 빈틈 분석',
    d5_desc:
      '가장 본전을 뽑은 아이템과, 하나만 채우면 코디가 가장 많이 늘어나는 핵심 아이템을 알려줍니다.',
    d6_pill: '완전한 자유',
    d6_title: '원탭 전체 백업 & 무광고 경험',
    d6_desc:
      '언제든 내 옷장 데이터를 백업하고 복원하세요. 빠르고 차분하며 광고가 전혀 없습니다.',
    cmp_col_feat: '기능',
    cmp_col_other: '타사 옷장 앱',
    cmp_1: '실제 비율 마네킹 착용 미리보기',
    cmp_1_o: '약함 • 대부분 평면 그리드',
    cmp_2: '내 전신·얼굴 사진에 직접 입히기 (기기 내 처리)',
    cmp_2_o: '제한적 • 유료 크레딧 또는 없음',
    cmp_3: '구매 전 코디 확장 시뮬레이터',
    cmp_3_o: '없음',
    cmp_4: '스마트 캐리어: 세면도구·전자기기·기본 필수품',
    cmp_4_o: '부족 • 기본 의류 목록만',
    cmp_5: '여행지 날씨 기반 일자별 코디 플랜',
    cmp_5_o: '없음',
    cmp_6: '아침·저녁 일교차(7°C+) 레이어링 알림',
    cmp_6_o: '없음',
    cmp_7: '세탁 바구니 추적 (세탁물 추천 제외)',
    cmp_7_o: '없음',
    cmp_8: '모데스트 모드 (원탭 필터)',
    cmp_8_o: '없음',
    cmp_9: '퍼스널 컬러 시즌 프로필',
    cmp_9_o: '드묾 / 약함',
    cmp_10: '다중 사진 일괄 등록 & 쇼핑몰 URL 가져오기',
    cmp_10_o: '느림 • 대부분 하나씩 등록',
    cmp_11: '옷장 빈틈 분석 & 착용당 비용 (CPW)',
    cmp_11_o: '부족 • 단순 카운터',
    cmp_12: '30일 캡슐 옷장 & 주간 코디 캘린더',
    cmp_12_o: '제한적',
    cmp_13: '100% 기기 내 프라이버시 (서버 업로드 없음)',
    cmp_13_o: '강제 클라우드 계정',
    cmp_14: '원탭 전체 백업 & 광고 없는 UI',
    cmp_14_o: '데이터 잠금 및 광고',
    cta_eyebrow: '지금 시작하기',
    cta_title: '당신의 옷장을 다시 발견할 준비가 되셨나요?',
    cta_sub:
      'Closoria를 다운로드하고 매일 아침 몇 초 만에 코디를 결정하고 여행 짐도 가볍게 챙기세요.',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
  },
  ja: {
    nav_features: '機能',
    nav_difference: '選ばれる理由',
    nav_privacy: 'プライバシー',
    nav_terms: '利用規約',
    nav_download: 'ダウンロード',
    eyebrow: 'デジタルクローゼット＆パーソナルスタイル',
    hero_h1_a: 'もっとコーデを。',
    hero_h1_b: 'もっと私らしく。',
    footer_tagline: 'あなたのクローゼット、あなたのスタイル。',
    hero_lead:
      '新しく買い足す前に、手持ちの服を再発見。天気に合わせた毎日のコーデをマネキンや自分の写真で確認し、旅行のパッキングも数分で完了します。',
    store_ios_sub: 'からダウンロード',
    store_android_sub: 'で手に入れよう',
    trust_1: '✓ 100%端末内プライバシー',
    trust_2: '✓ 無料ダウンロード',
    trust_3: '✓ 広告なし＆落ち着いたUI',
    demo_shuffle: 'コーデを変更 ↻',
    demo_add_coat: '+ アウター',
    demo_remove_coat: 'アウターを外す',
    demo_match: '★ 相性 ',
    feat_eyebrow: 'ルックブック機能',
    feat_title: 'ただの服管理アプリではない、毎朝のスタイルアシスタント。',
    feat_sub:
      '騒がしいSNSや広告は一切なし。あなたのクローゼットとスタイルだけに集中できます。',
    b1_tag: 'リアル比率マネキン＆自分の写真',
    b1_title: '着せた姿を見て、タップで入れ替え',
    b1_desc:
      '女性・男性・ユニセックスのシルエットを選べるほか、自分の全身や顔写真も端末内だけで安全に使えます。',
    b2_tag: '10秒でデジタル化',
    b2_title: '一括登録やショップURL貼り付け',
    b2_desc:
      'ギャラリーから10枚以上まとめて選択、または商品URLを貼るだけ。色判定と背景除去を端末内で自動処理します。',
    b3_tag: 'スマート旅行＆パッキング',
    b3_title: '歯ブラシから日別コーデまで一括作成',
    b3_desc:
      '旅行先の天気を取得し、アメニティ・ガジェット・日数＋1の基本持ち物と日別コーデを自動生成します。',
    b4_tag: 'モデストモード＆パーソナルカラー',
    b4_title: '自分のルールとパーソナルカラー診断',
    b4_desc:
      'ワンタップでモデストモードをオン。春夏秋冬のカラータイプ設定や、購入前の着回しテストにも対応。',
    b5_tag: '100% 端末内保存',
    b5_title: '写真はスマホの外に出ません',
    b5_desc:
      'すべての服写真、洗濯ステータス、着用履歴は端末内のみに保存。ワンタップで完全バックアップが可能です。',
    diff_eyebrow: '他社アプリとの違い',
    diff_title: '他のクローゼットアプリに足りなかったすべてを、ひとつに。',
    diff_sub:
      'データの囲い込み、洗濯中の服の提案、広告、複雑な操作は一切ありません。',
    d1_pill: 'Closoria限定',
    d1_title: '買う前に着回しテスト',
    d1_desc:
      '新しい服を買う前に、手持ちの服と何通りの新コーデが増えるかシミュレーション。衝動買いを防ぎます。',
    d2_pill: '毎日にフィット',
    d2_title: '洗濯管理＆寒暖差アラート',
    d2_desc:
      '洗濯カゴの服は提案しません。朝晩の気温差が7°C以上ある日は羽織りものを自動で提案します。',
    d3_pill: '完璧なスーツケース',
    d3_title: '歯ブラシから日別コーデまで',
    d3_desc:
      '服だけでなく、ケア用品・充電器・基本アイテム・現地の天気に合わせた日別コーデまで網羅。',
    d4_pill: 'クラウド不要で安心',
    d4_title: '自分の写真＋100%端末内処理',
    d4_desc:
      '自分の写真は外部サーバーに送信されず、スマホの中だけで完結します。',
    d5_pill: 'スマート分析',
    d5_title: '1回あたりコスト＆不足アイテム分析',
    d5_desc:
      'コスパの高い服や、あと1点足すだけで最も着回しが増えるアイテムを一目で把握できます。',
    d6_pill: '完全な自由',
    d6_title: 'ワンタップ完全バックアップ＆広告ゼロ',
    d6_desc:
      'いつでもデータを書き出し・復元可能。速く、静かで、広告はありません。',
    cmp_col_feat: '機能',
    cmp_col_other: '他のアプリ',
    cmp_1: 'リアル比率マネキン着せ替え表示',
    cmp_1_o: '弱い • 平面グリッド中心',
    cmp_2: '自分の全身・顔写真での着せ替え（端末内処理）',
    cmp_2_o: '限定的 • 有料クレジットまたは無し',
    cmp_3: '買う前の着回しシミュレーター',
    cmp_3_o: 'なし',
    cmp_4: 'スマート旅行リスト：ケア用品・ガジェット・日数+1必需品',
    cmp_4_o: '不十分 • 服リストのみ',
    cmp_5: '現地の天気に合わせた日別旅行コーデ計画',
    cmp_5_o: 'なし',
    cmp_6: '朝晩の寒暖差（7°C+）重ね着アラート',
    cmp_6_o: 'なし',
    cmp_7: '洗濯カゴ管理（洗濯中の服を除外）',
    cmp_7_o: 'なし',
    cmp_8: 'モデストモード（ワンタップ切替）',
    cmp_8_o: 'なし',
    cmp_9: 'パーソナルカラー診断プロフィール',
    cmp_9_o: '少ない / 弱い',
    cmp_10: '一括写真登録＆ショップURLインポート',
    cmp_10_o: '遅い • 1点ずつ登録',
    cmp_11: '不足アイテム分析＆1回あたりコスト（CPW）',
    cmp_11_o: '不十分 • 簡易カウントのみ',
    cmp_12: '30日カプセル＆週間コーデカレンダー',
    cmp_12_o: '限定的',
    cmp_13: '100%端末内プライバシー（外部送信なし）',
    cmp_13_o: 'クラウド登録必須',
    cmp_14: 'ワンタップ完全バックアップ＆広告ゼロUI',
    cmp_14_o: 'データ囲い込み＆広告',
    cta_eyebrow: '今すぐ始める',
    cta_title: 'あなたのクローゼットを再発見しませんか？',
    cta_sub:
      'Closoriaをダウンロードして、毎朝の服選びを数秒で、旅行準備もスマートに。',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
  },
};

function detectBrowserLang() {
  try {
    const saved = localStorage.getItem('closoria_web_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (_) {}

  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];

  for (const raw of candidates) {
    const code = String(raw || '').toLowerCase().split(/[-_]/)[0];
    if (SUPPORTED_LANGS.includes(code)) return code;
  }
  return 'en';
}

let currentLang = detectBrowserLang();
let currentIdx = 0;
let showCoat = false;
let autoSwapTimer = null;

function applyGenderBadge(el, gender) {
  if (!el) return;
  const labels = GENDER_LABELS[currentLang] || GENDER_LABELS.en;
  el.textContent = labels[gender];
  el.classList.toggle('pill-gender', gender === 'f');
  el.classList.toggle('pill-gender-alt', gender === 'm');
}

function renderOutfit() {
  const tabletOutfit = outfits[currentIdx];
  const phoneOutfit = tabletOutfit;
  const dict = i18n[currentLang] || i18n.en;
  const faceSrc =
    tabletOutfit.gender === 'f'
      ? 'assets/samples/face_woman.png?v=4'
      : 'assets/samples/face_man.png?v=4';

  // Tablet device (per-outfit calibrated face size & collar offset)
  const fh = tabletOutfit.faceH || 41;
  const fy = tabletOutfit.faceY || 16;
  const fw = Math.round(fh * 0.82);
  const bOff = tabletOutfit.bottomOffsetY || 0;

  const tFace = document.getElementById('tabletFace');
  if (tFace) {
    tFace.src = faceSrc;
    tFace.style.top = `${fy}px`;
    tFace.style.height = `${fh}px`;
    tFace.style.width = `${fw}px`;
  }
  const tTop = document.getElementById('imgTop');
  tTop.src = tabletOutfit.top;
  tTop.classList.toggle('is-dress', Boolean(tabletOutfit.isDress));
  const tBottom = document.getElementById('imgBottom');
  tBottom.classList.toggle('layer-hidden', Boolean(tabletOutfit.isDress));
  tBottom.style.top = `${120 + bOff}px`;
  if (!tabletOutfit.isDress) tBottom.src = tabletOutfit.bottom;
  document.getElementById('imgShoes').src = tabletOutfit.shoes;
  document.getElementById('imgOuter').src = tabletOutfit.outer;
  document.getElementById('imgOuter').classList.toggle('layer-hidden', !showCoat);
  document.getElementById('tabletSilhouetteF')?.classList.toggle('layer-hidden', tabletOutfit.gender !== 'f');
  document.getElementById('tabletSilhouetteM')?.classList.toggle('layer-hidden', tabletOutfit.gender !== 'm');

  document.getElementById('outfitTitle').textContent =
    tabletOutfit.titles[currentLang] || tabletOutfit.titles.en;
  document.getElementById('outfitWeather').textContent =
    tabletOutfit.weathers[currentLang] || tabletOutfit.weathers.en;

  const matchPrefix = dict.demo_match || '★ Match ';
  document.getElementById('matchBadge').textContent =
    currentLang === 'tr' || currentLang === 'ar'
      ? `${matchPrefix}${tabletOutfit.match}`
      : `${matchPrefix}${tabletOutfit.match}%`;
  document.getElementById('toggleCoatBtn').textContent = showCoat
    ? dict.demo_remove_coat
    : dict.demo_add_coat;

  const piecesWrap = document.getElementById('tabletPieces');
  if (piecesWrap) {
    const names = tabletOutfit.pieces[currentLang] || tabletOutfit.pieces.en;
    const imgs = tabletOutfit.isDress
      ? [tabletOutfit.top, tabletOutfit.outer, tabletOutfit.shoes]
      : [tabletOutfit.top, tabletOutfit.bottom, tabletOutfit.shoes];
    piecesWrap.innerHTML = names
      .map(
        (name, idx) =>
          `<div class="mini-piece-item"><img src="${imgs[idx]}" alt="" /><span>${name}</span></div>`
      )
      .join('');
  }

  // Phone device (synced same outfit & gender, scaled 224/294 = 0.762)
  const pScale = 224 / 294;
  const pFace = document.getElementById('phoneFace');
  if (pFace) {
    pFace.src = faceSrc;
    pFace.style.top = `${Math.round(fy * pScale)}px`;
    pFace.style.height = `${Math.round(fh * pScale)}px`;
    pFace.style.width = `${Math.round(fw * pScale)}px`;
  }
  const pTop = document.getElementById('phoneTop');
  pTop.src = phoneOutfit.top;
  pTop.classList.toggle('is-dress', Boolean(phoneOutfit.isDress));
  const pBottom = document.getElementById('phoneBottom');
  pBottom.classList.toggle('layer-hidden', Boolean(phoneOutfit.isDress));
  pBottom.style.top = `${Math.round((120 + bOff) * pScale)}px`;
  if (!phoneOutfit.isDress) pBottom.src = phoneOutfit.bottom;
  document.getElementById('phoneShoes').src = phoneOutfit.shoes;
  document.getElementById('phoneOuter').src = phoneOutfit.outer;
  document.getElementById('phoneOuter').classList.toggle('layer-hidden', !showCoat);
  document.getElementById('phoneSilhouetteF')?.classList.toggle('layer-hidden', phoneOutfit.gender !== 'f');
  document.getElementById('phoneSilhouetteM')?.classList.toggle('layer-hidden', phoneOutfit.gender !== 'm');

  const phoneMatchEl = document.getElementById('phoneMatchBadge');
  if (phoneMatchEl) {
    phoneMatchEl.textContent =
      currentLang === 'tr' || currentLang === 'ar'
        ? `★ %${phoneOutfit.match}`
        : `★ ${phoneOutfit.match}%`;
  }
  const phoneTitleEl = document.getElementById('phoneOutfitTitle');
  if (phoneTitleEl) {
    phoneTitleEl.textContent = phoneOutfit.titles[currentLang] || phoneOutfit.titles.en;
  }
  const phoneWeatherEl = document.getElementById('phoneOutfitWeather');
  if (phoneWeatherEl) {
    const fullW = phoneOutfit.weathers[currentLang] || phoneOutfit.weathers.en;
    const parts = fullW.split('•');
    phoneWeatherEl.textContent =
      parts.length >= 3 ? `${parts[0].trim()} • ${parts[2].trim()}` : fullW;
  }
}

function swapOutfitsSmooth() {
  const tBox = document.getElementById('tabletMannequinBox');
  const pBox = document.getElementById('phoneMannequinBox');
  tBox?.classList.add('swapping');
  pBox?.classList.add('swapping');
  setTimeout(() => {
    currentIdx = (currentIdx + 1) % outfits.length;
    renderOutfit();
    tBox?.classList.remove('swapping');
    pBox?.classList.remove('swapping');
  }, 240);
}

function resetAutoSwap() {
  if (autoSwapTimer) clearInterval(autoSwapTimer);
  autoSwapTimer = setInterval(swapOutfitsSmooth, 3800);
}

function applyLang() {
  const dict = i18n[currentLang] || i18n.en;
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = `Closoria — ${dict.hero_h1_a} ${dict.hero_h1_b}`;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const select = document.getElementById('langSelect');
  if (select) select.value = currentLang;
  renderOutfit();
}

document.getElementById('shuffleOutfitBtn')?.addEventListener('click', () => {
  swapOutfitsSmooth();
  resetAutoSwap();
});

document.getElementById('phoneFrameFloat')?.addEventListener('click', () => {
  swapOutfitsSmooth();
  resetAutoSwap();
});

document.getElementById('toggleCoatBtn')?.addEventListener('click', () => {
  showCoat = !showCoat;
  renderOutfit();
});

document.getElementById('langSelect')?.addEventListener('change', (e) => {
  const next = e.target.value;
  if (SUPPORTED_LANGS.includes(next)) {
    currentLang = next;
    try {
      localStorage.setItem('closoria_web_lang', currentLang);
    } catch (_) {}
    applyLang();
  }
});

applyLang();
resetAutoSwap();
