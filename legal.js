const SUPPORTED_LANGS = ['tr', 'en', 'ar', 'es', 'de', 'fr', 'id', 'pt', 'ko', 'ja'];

const legalI18n = {
  tr: {
    nav_features: 'Özellikler',
    nav_difference: 'Neden Closoria?',
    nav_privacy: 'Gizlilik',
    nav_terms: 'Kullanım Koşulları',
    nav_download: 'İndir',
    footer_tagline: 'Senin Dolabın, Senin Tarzın, Senin Kombinlerin.',
    footer_copy: '© 2026 Closoria (closoria.com). Tüm hakları saklıdır.',
    updated_label: 'Son güncelleme: 25 Aralık 2026 • closoria.com',
    privacy_page_title: 'Gizlilik Politikası — Closoria',
    privacy_h1: 'Gizlilik Politikası',
    privacy_sections: [
      {
        h: '1. Cihaz İçi Veri Saklama',
        p: 'Closoria, gizlilik odaklı bir dijital gardırop uygulamasıdır. Uygulamaya eklediğiniz tüm kıyafet fotoğrafları, kişisel boy/yüz fotoğrafları, kombinler, takvim kayıtları, valiz listeleri ve stil tercihleri yalnızca kendi cihazınızda (yerel depolama) saklanır.',
        bullets: [
          'Fotoğraflarınız harici sunucularımıza yüklenmez.',
          'Fotoğraflarınız hiçbir üçüncü parti yapay zekâ modelinin eğitimi için kullanılmaz.',
          'Uygulama içinde üçüncü parti reklam takip yazılımları bulunmaz.',
        ],
      },
      {
        h: '2. Konum ve Hava Durumu',
        p: 'Konum erişimi varsayılan olarak kapalıdır. İsterseniz konum izni vererek bulunduğunuz yere göre güncel hava durumunu çekebilirsiniz. Bu durumda yalnızca anonim enlem/boylam bilgisi (veya seçtiğiniz şehir adı) ücretsiz Open-Meteo hava durumu servisine iletilir ve sunucularımızda saklanmaz.',
      },
      {
        h: '3. Veri Kontrolü ve Silme (KVKK & GDPR)',
        p: 'İstediğiniz zaman Profil → Gardırobu Yedekle seçeneğiyle tüm verilerinizi tek dokunuşla dışa aktarabilir veya uygulama verilerini cihazınızdan tamamen silebilirsiniz.',
      },
      {
        h: '4. İletişim',
        p: 'Gizlilikle ilgili her türlü sorunuz için bize ulaşabilirsiniz:',
        email: true,
      },
    ],
    terms_page_title: 'Kullanım Koşulları — Closoria',
    terms_h1: 'Kullanım Koşulları',
    terms_sections: [
      {
        h: '1. Hizmet Kapsamı',
        p: 'Closoria; dijital gardırop yönetimi, akıllı kombin önerileri, manken üzerinde önizleme, haftalık kombin planlama ve seyahat valiz listesi hazırlama araçları sunar.',
      },
      {
        h: '2. Uygulama İçi Özellikler ve Abonelikler',
        p: 'Closoria ücretsiz olarak indirilebilir ve kullanılabilir. İsteğe bağlı Premium abonelik veya tek seferlik paket seçenekleri Apple App Store veya Google Play hesabınız üzerinden yönetilir.',
        bullets: [
          'Abonelik ödemeleri Apple App Store veya Google Play hesabınız üzerinden tahsil edilir.',
          'Abonelikler dönem bitiminden en az 24 saat önce iptal edilmediği sürece otomatik yenilenir.',
          'Aboneliğiniz sona erse dahi cihazınızda kayıtlı mevcut kıyafetlerinize ve tam yedekleme özelliğine erişiminiz kesilmez.',
        ],
      },
      {
        h: '3. İçerik Sorumluluğu',
        p: 'Uygulamaya eklediğiniz fotoğraf ve mağaza bağlantılarının kişisel kullanım kapsamındaki sorumluluğu kullanıcıya aittir.',
      },
      {
        h: '4. İletişim',
        p: 'Destek ve yasal bildirimler için bize ulaşabilirsiniz:',
        email: true,
      },
    ],
  },
  en: {
    nav_features: 'Features',
    nav_difference: 'Why Closoria?',
    nav_privacy: 'Privacy',
    nav_terms: 'Terms of Use',
    nav_download: 'Download',
    footer_tagline: 'Your Closet, Your Style, Your Combinations.',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
    updated_label: 'Last updated: December 25, 2026 • closoria.com',
    privacy_page_title: 'Privacy Policy — Closoria',
    privacy_h1: 'Privacy Policy',
    privacy_sections: [
      {
        h: '1. On-Device Data Storage',
        p: 'Closoria is a privacy-first digital wardrobe app. All clothing photos, personal full-body/face avatar photos, outfits, calendar logs, packing checklists, and style preferences are stored strictly locally on your device.',
        bullets: [
          'Your photos are never uploaded to our external servers.',
          'Your photos are never used to train third-party AI models.',
          'Closoria contains zero third-party ad tracking SDKs.',
        ],
      },
      {
        h: '2. Location & Weather',
        p: 'Location access is disabled by default. Only if you explicitly enable it will anonymous coordinates (or your manually chosen city) be sent to the free Open-Meteo weather service to fetch local weather conditions. We do not store your location.',
      },
      {
        h: '3. Data Control & Deletion (GDPR & CCPA)',
        p: 'You may export your complete local wardrobe backup at any time via Profile → Backup Wardrobe, or permanently delete all local data from your device.',
      },
      {
        h: '4. Contact',
        p: 'For any privacy-related questions, please contact us at:',
        email: true,
      },
    ],
    terms_page_title: 'Terms of Use — Closoria',
    terms_h1: 'Terms of Use',
    terms_sections: [
      {
        h: '1. Scope of Service',
        p: 'Closoria provides digital wardrobe management, smart outfit recommendations, mannequin outfit previews, weekly outfit planning, and travel packing list tools.',
      },
      {
        h: '2. Optional Purchases & Subscriptions',
        p: 'Closoria is free to download and start. Optional Premium subscriptions or one-time upgrades are billed and managed directly through your Apple App Store or Google Play account.',
        bullets: [
          'Payments are charged to your Apple App Store or Google Play account upon confirmation.',
          'Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period.',
          'Even if a subscription ends, your existing local wardrobe data and full backup export remain accessible.',
        ],
      },
      {
        h: '3. User Content Responsibility',
        p: 'You are responsible for the personal-use photos and store links you choose to save inside your local wardrobe.',
      },
      {
        h: '4. Contact',
        p: 'For support or legal inquiries, please reach out to:',
        email: true,
      },
    ],
  },
  ar: {
    nav_features: 'المميزات',
    nav_difference: 'لماذا Closoria؟',
    nav_privacy: 'الخصوصية',
    nav_terms: 'شروط الاستخدام',
    nav_download: 'تحميل',
    footer_tagline: 'خزانتك، أسلوبك، تنسيقاتك اليومية.',
    footer_copy: '© 2026 Closoria (closoria.com). جميع الحقوق محفوظة.',
    updated_label: 'آخر تحديث: 25 ديسمبر 2026 • closoria.com',
    privacy_page_title: 'سياسة الخصوصية — Closoria',
    privacy_h1: 'سياسة الخصوصية',
    privacy_sections: [
      {
        h: '1. حفظ البيانات على جهازك فقط',
        p: 'Closoria تطبيق خزانة رقمية يضع خصوصيتك أولاً. جميع صور ملابسك وصورك الشخصية وتنسيقاتك وتقويمك وقوائم سفرك محفوظة محلياً على جهازك فقط.',
        bullets: [
          'لا يتم رفع صورك أبداً إلى خوادم خارجية.',
          'لا تُستخدم صورك لتدريب أي نماذج ذكاء اصطناعي خارجية.',
          'لا يحتوي التطبيق على أدوات تتبع إعلانية.',
        ],
      },
      {
        h: '2. الموقع والطقس',
        p: 'إذن الموقع مغلق افتراضياً. عند تفعيله باختيارك، تُرسل إحداثيات مجهولة الهوية (أو اسم المدينة) فقط إلى خدمة Open-Meteo لجلب حالة الطقس ولا يتم حفظ موقعك.',
      },
      {
        h: '3. التحكم في البيانات والحذف',
        p: 'يمكنك في أي وقت تصدير نسخة احتياطية كاملة لخزانتك من الملف الشخصي أو حذف جميع بياناتك المحلية نهائياً.',
      },
      {
        h: '4. التواصل',
        p: 'لأي استفسارات حول الخصوصية، تواصلي معنا عبر:',
        email: true,
      },
    ],
    terms_page_title: 'شروط الاستخدام — Closoria',
    terms_h1: 'شروط الاستخدام',
    terms_sections: [
      {
        h: '1. نطاق الخدمة',
        p: 'يوفر Closoria أدوات لإدارة الخزانة الرقمية واقتراح التنسيقات ومعاينتها على المانيكان وتخطيط حقائب السفر.',
      },
      {
        h: '2. المشتريات والاشتراكات الاختيارية',
        p: 'التطبيق مجاني للتحميل والبدء. تُدار الاشتراكات الاختيارية عبر حساب Apple App Store أو Google Play الخاص بك.',
        bullets: [
          'يتم تحصيل المدفوعات عبر Apple App Store أو Google Play.',
          'تتجدد الاشتراكات تلقائياً ما لم يتم إلغاؤها قبل 24 ساعة من نهاية الفترة.',
          'تظل بيانات خزانتك المحلية والنسخ الاحتياطي متاحة لك دائماً.',
        ],
      },
      {
        h: '3. التواصل',
        p: 'للدعم والاستفسارات القانونية:',
        email: true,
      },
    ],
  },
  es: {
    nav_features: 'Funciones',
    nav_difference: '¿Por qué Closoria?',
    nav_privacy: 'Privacidad',
    nav_terms: 'Términos de uso',
    nav_download: 'Descargar',
    footer_tagline: 'Tu Armario, Tu Estilo, Tus Combinaciones.',
    footer_copy: '© 2026 Closoria (closoria.com). Todos los derechos reservados.',
    updated_label: 'Última actualización: 25 de diciembre de 2026 • closoria.com',
    privacy_page_title: 'Política de Privacidad — Closoria',
    privacy_h1: 'Política de Privacidad',
    privacy_sections: [
      {
        h: '1. Almacenamiento Local en tu Dispositivo',
        p: 'Closoria guarda todas tus fotos de prendas, fotos personales, outfits, calendario y listas de viaje únicamente en tu propio dispositivo.',
        bullets: [
          'Tus fotos nunca se suben a servidores externos.',
          'Tus fotos no se usan para entrenar modelos de IA.',
          'Sin SDKs de seguimiento publicitario.',
        ],
      },
      {
        h: '2. Ubicación y Clima',
        p: 'El acceso a la ubicación está desactivado por defecto. Si lo activas, solo se consultan datos anónimos del clima mediante Open-Meteo sin almacenar tu ubicación.',
      },
      {
        h: '3. Control y Eliminación de Datos',
        p: 'Puedes exportar tu respaldo completo en cualquier momento o eliminar todos tus datos locales del dispositivo.',
      },
      {
        h: '4. Contacto',
        p: 'Para consultas de privacidad, escríbenos a:',
        email: true,
      },
    ],
    terms_page_title: 'Términos de Uso — Closoria',
    terms_h1: 'Términos de Uso',
    terms_sections: [
      {
        h: '1. Alcance del Servicio',
        p: 'Closoria ofrece gestión de armario digital, sugerencias de looks, vista en maniquí y planificación inteligente de maletas.',
      },
      {
        h: '2. Suscripciones Opcionales',
        p: 'La descarga es gratuita. Las compras y suscripciones opcionales se gestionan directamente a través de Apple App Store o Google Play.',
      },
      {
        h: '3. Contacto',
        p: 'Soporte y consultas legales:',
        email: true,
      },
    ],
  },
  de: {
    nav_features: 'Funktionen',
    nav_difference: 'Warum Closoria?',
    nav_privacy: 'Datenschutz',
    nav_terms: 'Nutzungsbedingungen',
    nav_download: 'Laden',
    footer_tagline: 'Dein Schrank, Dein Stil, Deine Kombinationen.',
    footer_copy: '© 2026 Closoria (closoria.com). Alle Rechte vorbehalten.',
    updated_label: 'Stand: 25. Dezember 2026 • closoria.com',
    privacy_page_title: 'Datenschutzerklärung — Closoria',
    privacy_h1: 'Datenschutzerklärung',
    privacy_sections: [
      {
        h: '1. Lokale Speicherung auf deinem Gerät',
        p: 'Alle Kleidungsfotos, persönlichen Fotos, Outfits, Kalenderdaten und Packlisten werden ausschließlich lokal auf deinem Gerät gespeichert.',
        bullets: [
          'Deine Fotos werden niemals auf externe Server hochgeladen.',
          'Keine Nutzung deiner Fotos für KI-Training.',
          'Keine Werbe-Tracker oder Ad-SDKs.',
        ],
      },
      {
        h: '2. Standort & Wetter',
        p: 'Der Standortzugriff ist standardmäßig deaktiviert. Nur bei deiner Zustimmung werden anonyme Wetterdaten über Open-Meteo abgerufen.',
      },
      {
        h: '3. Datenkontrolle & Löschung (DSGVO)',
        p: 'Du kannst jederzeit ein vollständiges Backup exportieren oder alle lokalen Daten vollständig löschen.',
      },
      {
        h: '4. Kontakt',
        p: 'Bei Fragen zum Datenschutz erreichst du uns unter:',
        email: true,
      },
    ],
    terms_page_title: 'Nutzungsbedingungen — Closoria',
    terms_h1: 'Nutzungsbedingungen',
    terms_sections: [
      {
        h: '1. Leistungsumfang',
        p: 'Closoria bietet einen digitalen Kleiderschrank, Outfit-Vorschläge, Figuren-Vorschau und Reise-Packlisten.',
      },
      {
        h: '2. Optionale Abonnements',
        p: 'Der Download ist kostenlos. Optionale Premium-Käufe werden direkt über den Apple App Store oder Google Play abgewickelt.',
      },
      {
        h: '3. Kontakt',
        p: 'Support und rechtliche Hinweise:',
        email: true,
      },
    ],
  },
  fr: {
    nav_features: 'Fonctionnalités',
    nav_difference: 'Pourquoi Closoria ?',
    nav_privacy: 'Confidentialité',
    nav_terms: "Conditions d'utilisation",
    nav_download: 'Télécharger',
    footer_tagline: 'Votre Dressing, Votre Style, Vos Combinaisons.',
    footer_copy: '© 2026 Closoria (closoria.com). Tous droits réservés.',
    updated_label: 'Dernière mise à jour : 25 décembre 2026 • closoria.com',
    privacy_page_title: 'Politique de Confidentialité — Closoria',
    privacy_h1: 'Politique de Confidentialité',
    privacy_sections: [
      {
        h: '1. Stockage Local sur Votre Appareil',
        p: 'Toutes vos photos de vêtements, photos personnelles, tenues et listes de voyage restent exclusivement stockées sur votre appareil.',
        bullets: [
          'Aucune photo n’est envoyée sur nos serveurs.',
          'Aucune utilisation de vos photos pour entraîner des IA.',
          'Aucun traceur publicitaire tiers.',
        ],
      },
      {
        h: '2. Localisation & Météo',
        p: 'La localisation est désactivée par défaut. Si vous l’activez, seules des coordonnées anonymes sont envoyées à Open-Meteo pour afficher la météo.',
      },
      {
        h: '3. Contrôle et Suppression (RGPD)',
        p: 'Vous pouvez exporter votre sauvegarde complète ou supprimer toutes vos données locales à tout moment.',
      },
      {
        h: '4. Contact',
        p: 'Pour toute question relative à la confidentialité :',
        email: true,
      },
    ],
    terms_page_title: "Conditions d'utilisation — Closoria",
    terms_h1: "Conditions d'utilisation",
    terms_sections: [
      {
        h: '1. Service',
        p: 'Closoria propose la gestion de garde-robe digitale, des tenues adaptées à la météo et des listes de voyage.',
      },
      {
        h: '2. Achats & Abonnements Optionnels',
        p: 'Le téléchargement est gratuit. Les options Premium sont gérées via Apple App Store ou Google Play.',
      },
      {
        h: '3. Contact',
        p: 'Support et mentions légales :',
        email: true,
      },
    ],
  },
  id: {
    nav_features: 'Fitur',
    nav_difference: 'Mengapa Closoria?',
    nav_privacy: 'Privasi',
    nav_terms: 'Ketentuan',
    nav_download: 'Unduh',
    footer_tagline: 'Lemarimu, Gayamu, Padu Padanmu.',
    footer_copy: '© 2026 Closoria (closoria.com). Hak cipta dilindungi.',
    updated_label: 'Diperbarui: 25 Desember 2026 • closoria.com',
    privacy_page_title: 'Kebijakan Privasi — Closoria',
    privacy_h1: 'Kebijakan Privasi',
    privacy_sections: [
      {
        h: '1. Penyimpanan Lokal di Perangkat',
        p: 'Semua foto pakaian, foto pribadi, outfit, dan daftar perjalanan disimpan hanya di perangkat Anda sendiri.',
        bullets: [
          'Foto Anda tidak pernah diunggah ke server eksternal.',
          'Foto tidak digunakan untuk melatih model AI.',
          'Bebas pelacak iklan pihak ketiga.',
        ],
      },
      {
        h: '2. Lokasi & Cuaca',
        p: 'Izin lokasi nonaktif secara default dan hanya digunakan untuk mengambil cuaca melalui Open-Meteo bila Anda mengaktifkannya.',
      },
      {
        h: '3. Kontak',
        p: 'Untuk pertanyaan privasi, hubungi kami di:',
        email: true,
      },
    ],
    terms_page_title: 'Ketentuan Penggunaan — Closoria',
    terms_h1: 'Ketentuan Penggunaan',
    terms_sections: [
      {
        h: '1. Cakupan Layanan',
        p: 'Closoria menyediakan pengelolaan lemari digital, rekomendasi outfit, dan perencanaan koper perjalanan.',
      },
      {
        h: '2. Langganan Opsional',
        p: 'Aplikasi dapat diunduh gratis. Pembelian opsional dikelola melalui Apple App Store atau Google Play.',
      },
      {
        h: '3. Kontak',
        p: 'Dukungan dan pertanyaan hukum:',
        email: true,
      },
    ],
  },
  pt: {
    nav_features: 'Recursos',
    nav_difference: 'Por que Closoria?',
    nav_privacy: 'Privacidade',
    nav_terms: 'Termos de Uso',
    nav_download: 'Baixar',
    footer_tagline: 'Seu Closet, Seu Estilo, Suas Combinações.',
    footer_copy: '© 2026 Closoria (closoria.com). Todos os direitos reservados.',
    updated_label: 'Última atualização: 25 de dezembro de 2026 • closoria.com',
    privacy_page_title: 'Política de Privacidade — Closoria',
    privacy_h1: 'Política de Privacidade',
    privacy_sections: [
      {
        h: '1. Armazenamento Local no Dispositivo',
        p: 'Todas as fotos de roupas, fotos pessoais, looks e listas de viagem ficam armazenadas exclusivamente no seu aparelho.',
        bullets: [
          'Suas fotos nunca são enviadas para servidores externos.',
          'Não usamos suas fotos para treinar modelos de IA.',
          'Zero rastreadores de anúncios.',
        ],
      },
      {
        h: '2. Localização e Clima',
        p: 'A localização vem desativada por padrão e só é consultada via Open-Meteo se você ativá-la.',
      },
      {
        h: '3. Contato',
        p: 'Dúvidas sobre privacidade:',
        email: true,
      },
    ],
    terms_page_title: 'Termos de Uso — Closoria',
    terms_h1: 'Termos de Uso',
    terms_sections: [
      {
        h: '1. Escopo do Serviço',
        p: 'O Closoria oferece guarda-roupa digital, recomendações de looks, visualização em manequim e listas de viagem.',
      },
      {
        h: '2. Assinaturas Opcionais',
        p: 'O download é gratuito. Compras opcionais são gerenciadas via Apple App Store ou Google Play.',
      },
      {
        h: '3. Contato',
        p: 'Suporte e avisos legais:',
        email: true,
      },
    ],
  },
  ko: {
    nav_features: '기능',
    nav_difference: '왜 Closoria인가?',
    nav_privacy: '개인정보',
    nav_terms: '이용약관',
    nav_download: '다운로드',
    footer_tagline: '내 옷장, 내 스타일, 내 조합.',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
    updated_label: '최종 업데이트: 2026년 12월 25일 • closoria.com',
    privacy_page_title: '개인정보 처리방침 — Closoria',
    privacy_h1: '개인정보 처리방침',
    privacy_sections: [
      {
        h: '1. 기기 내 로컬 저장',
        p: 'Closoria에 등록한 모든 의류 사진, 개인 사진, 코디, 캘린더 및 여행 체크리스트는 오직 사용자의 기기에만 저장됩니다.',
        bullets: [
          '사진은 외부 서버로 업로드되지 않습니다.',
          '사진은 제3자 AI 모델 학습에 사용되지 않습니다.',
          '제3자 광고 추적 SDK가 포함되어 있지 않습니다.',
        ],
      },
      {
        h: '2. 위치 및 날씨',
        p: '위치 권한은 기본적으로 꺼져 있으며, 사용자가 직접 켠 경우에만 익명 날씨 조회(Open-Meteo)에 사용됩니다.',
      },
      {
        h: '3. 문의',
        p: '개인정보 관련 문의는 아래 이메일로 연락해 주세요:',
        email: true,
      },
    ],
    terms_page_title: '이용약관 — Closoria',
    terms_h1: '이용약관',
    terms_sections: [
      {
        h: '1. 서비스 범위',
        p: 'Closoria는 디지털 옷장 관리, 코디 추천, 마네킹 미리보기 및 스마트 여행 패킹 도구를 제공합니다.',
      },
      {
        h: '2. 선택적 인앱 결제',
        p: '앱은 무료로 다운로드할 수 있으며, 선택적 프리미엄 플랜은 Apple App Store 또는 Google Play를 통해 관리됩니다.',
      },
      {
        h: '3. 문의',
        p: '지원 및 법적 문의:',
        email: true,
      },
    ],
  },
  ja: {
    nav_features: '機能',
    nav_difference: '選ばれる理由',
    nav_privacy: 'プライバシー',
    nav_terms: '利用規約',
    nav_download: 'ダウンロード',
    footer_tagline: 'あなたのクローゼット、あなたのスタイル。',
    footer_copy: '© 2026 Closoria (closoria.com). All rights reserved.',
    updated_label: '最終更新日：2026年12月25日 • closoria.com',
    privacy_page_title: 'プライバシーポリシー — Closoria',
    privacy_h1: 'プライバシーポリシー',
    privacy_sections: [
      {
        h: '1. 端末内でのデータ保存',
        p: 'Closoriaに登録されたすべての服写真、個人写真、コーデ、カレンダー、旅行リストはお使いの端末内にのみ保存されます。',
        bullets: [
          '写真が外部サーバーへ送信されることはありません。',
          '写真が第三者のAI学習に使用されることはありません。',
          '第三者の広告トラッキングSDKは含まれていません。',
        ],
      },
      {
        h: '2. 位置情報と天気',
        p: '位置情報アクセスは初期設定でオフです。有効にした場合のみOpen-Meteoで天気取得に使用され、保存されません。',
      },
      {
        h: '3. お問い合わせ',
        p: 'プライバシーに関するお問い合わせ先：',
        email: true,
      },
    ],
    terms_page_title: '利用規約 — Closoria',
    terms_h1: '利用規約',
    terms_sections: [
      {
        h: '1. サービス内容',
        p: 'Closoriaはデジタルクローゼット管理、コーデ提案、マネキン試着表示、旅行パッキング支援機能を提供します。',
      },
      {
        h: '2. オプションのアプリ内課金',
        p: 'ダウンロードは無料です。任意のプレミアムプランはApple App StoreまたはGoogle Playを通じて管理されます。',
      },
      {
        h: '3. お問い合わせ',
        p: 'サポートおよび法務窓口：',
        email: true,
      },
    ],
  },
};

function detectLegalLang() {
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

let currentLegalLang = detectLegalLang();

function renderLegalPage() {
  const pageType = document.body.getAttribute('data-legal-page') || 'privacy';
  const dict = legalI18n[currentLegalLang] || legalI18n.en;

  document.documentElement.lang = currentLegalLang;
  document.documentElement.dir = currentLegalLang === 'ar' ? 'rtl' : 'ltr';
  document.title =
    pageType === 'terms' ? dict.terms_page_title : dict.privacy_page_title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const select = document.getElementById('langSelect');
  if (select) select.value = currentLegalLang;

  const h1 = document.getElementById('legalTitle');
  const updated = document.getElementById('legalUpdated');
  const body = document.getElementById('legalBody');
  if (h1) h1.textContent = pageType === 'terms' ? dict.terms_h1 : dict.privacy_h1;
  if (updated) updated.textContent = dict.updated_label;

  const sections =
    pageType === 'terms' ? dict.terms_sections : dict.privacy_sections;
  if (body && Array.isArray(sections)) {
    body.innerHTML = sections
      .map((s) => {
        const bullets = s.bullets
          ? `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
          : '';
        const mail = s.email
          ? ` <a href="mailto:info@iliksoft.com">info@iliksoft.com</a>`
          : '';
        return `<h2>${s.h}</h2><p>${s.p}${mail}</p>${bullets}`;
      })
      .join('');
  }
}

document.getElementById('langSelect')?.addEventListener('change', (e) => {
  const next = e.target.value;
  if (SUPPORTED_LANGS.includes(next)) {
    currentLegalLang = next;
    try {
      localStorage.setItem('closoria_web_lang', currentLegalLang);
    } catch (_) {}
    renderLegalPage();
  }
});

renderLegalPage();
