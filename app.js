/* ==========================================================================
   الأمانة لتجارة وتوزيع الأدوات المنزلية | المنطق والتفاعل الكامل
   ========================================================================== */

(() => {
  const FREE_SHIPPING_THRESHOLD = 1500;
  const SHIPPING_FEE = 85;
  const WHATSAPP_NUMBER = '201000000000';
  const PROMO_CODES = new Map([
    ['AMANA10', { percent: 10, label: 'خصم 10%' }],
    ['WELCOME5', { percent: 5, label: 'خصم ترحيبي 5%' }],
  ]);

  const CATEGORIES = [
    {
      id: 'cookware',
      name: 'أطقم الطهي',
      count: 'جرانيت وستانلس صحي',
      image: 'assets/cookware-set.jpg',
    },
    {
      id: 'dinnerware',
      name: 'السفرة والتقديم',
      count: 'بورسلين ومعالق مطفية',
      image: 'assets/dinnerware-set.jpg',
    },
    {
      id: 'coffee',
      name: 'القهوة والشاي',
      count: 'دلال وأكواب ضيافة',
      image: 'assets/coffee-set.jpg',
    },
    {
      id: 'organizers',
      name: 'التنظيم والتخزين',
      count: 'زجاج بوروسيليكات وخيزران',
      image: 'assets/organizers-set.jpg',
    },
    {
      id: 'appliances',
      name: 'الأجهزة الصغيرة',
      count: 'غلايات وإسبريسو وتوستر',
      image: 'assets/appliances-set.jpg',
    },
    {
      id: 'decor',
      name: 'الديكور والإضاءة',
      count: 'أباجورات وفازات فخارية',
      image: 'assets/decor-overview.jpg',
    },
  ];

  const CATEGORY_NAMES = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));

  const PRODUCTS = [
    {
      id: 'cook-1',
      title: 'طقم طهي جرانيت مطفي 8 قطع — كريمي × طيني',
      category: 'cookware',
      price: 4650,
      oldPrice: 5400,
      rating: 4.9,
      reviews: 64,
      badge: 'خصم 14%',
      badgeType: 'sale',
      image: 'assets/cookware-set.jpg',
      variants: ['كريمي × طيني', 'رملي هادئ', 'أخضر زيتوني'],
      desc: 'طقم حلل وطاسات بطلاء جرانيت آمن وخالٍ من PFOA، يوزّع الحرارة بالتساوي مع مقابض خشب زان عازلة للحرارة وأغطية زجاجية محكمة.',
      specs: [
        ['عدد القطع', '8 قطع (3 حلل + طاسة + غطاء)'],
        ['الخامة', 'ألومنيوم مصبوب بطلاء جرانيت'],
        ['مناسب للحث', 'نعم — يعمل على جميع المواقد'],
        ['الضمان', '3 سنوات ضد عيوب الصناعة'],
      ],
    },
    {
      id: 'cook-2',
      title: 'حلة طهي عميقة داتش أوفن 26 سم بغطاء زجاجي',
      category: 'cookware',
      price: 1490,
      oldPrice: null,
      rating: 4.8,
      reviews: 41,
      badge: 'جديد',
      badgeType: 'new',
      image: 'assets/product-dutch-oven.jpg',
      variants: ['كريمي × طيني', 'فحمي مطفي'],
      desc: 'مثالية للمحاشي والطواجن واليخنات اليومية، بقاعدة سميكة تمنع الالتصاق وتسهل التنظيف مع مقابض جانبية مريحة وآمنة.',
      specs: [
        ['المقاس', '26 سم / سعة 5 لتر'],
        ['الخامة', 'جرانيت مضاعف الطبقات'],
        ['غسالة الأطباق', 'يُفضّل الغسيل اليدوي للحفاظ على الخشب'],
        ['الوزن', '1.8 كجم'],
      ],
    },
    {
      id: 'cook-3',
      title: 'ثنائي المقلاة والكسرولة بمقابض خشبية طبيعية',
      category: 'cookware',
      price: 1850,
      oldPrice: 2150,
      rating: 4.7,
      reviews: 28,
      badge: 'خصم 14%',
      badgeType: 'sale',
      image: 'assets/product-pan-set.jpg',
      variants: ['كريمي × طيني'],
      desc: 'ثنائي عملي لتحضير الفطور والصلصات اليومية بكمية زيت أقل، بسطح مقاوم للخدش وحافة صب مريحة.',
      specs: [
        ['المقاسات', 'مقلاة 26 سم + كسرولة 18 سم'],
        ['الغطاء', 'زجاج حراري مقوى مع فتحة بخار'],
        ['بلد الصنع', 'تركيا'],
        ['الضمان', 'سنتان'],
      ],
    },
    {
      id: 'din-1',
      title: 'طقم سفرة بورسلين منقّط 24 قطعة (6 أفراد)',
      category: 'dinnerware',
      price: 3890,
      oldPrice: 4450,
      rating: 4.9,
      reviews: 92,
      badge: 'الأكثر مبيعًا',
      badgeType: 'new',
      image: 'assets/dinnerware-set.jpg',
      variants: ['عاجي منقّط', 'رملي دافئ'],
      desc: 'طقم مائدة بتصميم يدوي هادئ يجمع بين متانة الحجريات وأناقة البورسلين، مناسب للعزائم اليومية والمناسبات الخاصة.',
      specs: [
        ['محتوى الطقم', '6 أطباق كبيرة، 6 جانبية، 6 بولات، 6 مجات'],
        ['الميكروويف', 'آمن للاستخدام'],
        ['غسالة الأطباق', 'آمن بالكامل'],
        ['التغليف', 'صندوق حماية مزدوج'],
      ],
    },
    {
      id: 'din-2',
      title: 'طقم معالق وشوك ستانلس ذهبي مطفي 24 قطعة',
      category: 'dinnerware',
      price: 1620,
      oldPrice: 1890,
      rating: 4.8,
      reviews: 53,
      badge: 'خصم 14%',
      badgeType: 'sale',
      image: 'assets/product-cutlery.jpg',
      variants: ['ذهبي مطفي', 'فضي ساتان'],
      desc: 'مصنوع من ستانلس ستيل 18/10 مقاوم للصدأ بطلاء PVD مطفي لا يتقشر ولا يتأثر مع الاستخدام المتكرر.',
      specs: [
        ['الخامة', 'ستانلس ستيل 304 غذائي'],
        ['المحتوى', '6 معالق كبيرة، 6 صغيرة، 6 شوك، 6 سكاكين'],
        ['التشطيب', 'مطفي حريري مقاوم للبصمات'],
        ['الضمان', '5 سنوات على اللون'],
      ],
    },
    {
      id: 'din-3',
      title: 'طقم مجات خزفية منقّطة 4 قطع سعة 320 مل',
      category: 'dinnerware',
      price: 680,
      oldPrice: null,
      rating: 4.9,
      reviews: 37,
      badge: null,
      badgeType: null,
      image: 'assets/product-mugs.jpg',
      variants: ['عاجي منقّط'],
      desc: 'مجات ثقيلة تحفظ دفء القهوة والشاي لفترة أطول، بمقبض مريح وحافة دائرية ناعمة تمنح تجربة شرب مميزة.',
      specs: [
        ['العدد', '4 مجات متطابقة'],
        ['السعة', '320 مل للقطعة'],
        ['الخامة', 'ستون وير عالي الحرق'],
        ['الميكروويف', 'آمن للاستخدام'],
      ],
    },
    {
      id: 'cof-1',
      title: 'طقم ضيافة قهوة وشاي فاخر مع صينية خشب جوز',
      category: 'coffee',
      price: 2290,
      oldPrice: 2650,
      rating: 4.9,
      reviews: 46,
      badge: 'خصم 14%',
      badgeType: 'sale',
      image: 'assets/coffee-set.jpg',
      variants: ['نحاسي × جوز'],
      desc: 'توليفة دافئة لركن الضيافة تضم دلة نحاسية مطروقة يدويًا وأكواب زجاجية مضلعة بقواعد خشبية وسكرية خزفية بغطاء محكم.',
      specs: [
        ['المكونات', 'دلة + كوبان + سكرية + صينية دائرية'],
        ['خامة الصينية', 'خشب جوز طبيعي معالج'],
        ['الزجاج', 'بوروسيليكات مقاوم للحرارة'],
        ['الاستخدام', 'ضيافة القهوة العربية والشاي'],
      ],
    },
    {
      id: 'cof-2',
      title: 'دلة ضيافة نحاسية مطروقة يدويًا سعة 800 مل',
      category: 'coffee',
      price: 1180,
      oldPrice: null,
      rating: 4.7,
      reviews: 19,
      badge: 'جديد',
      badgeType: 'new',
      image: 'assets/product-dallah.jpg',
      variants: ['نحاسي معتّق', 'ذهبي لامع'],
      desc: 'حرفية عالية في الطرق اليدوي مع غطاء بمفصلة متينة وفوهة انسيابية تمنع التنقيط أثناء التقديم.',
      specs: [
        ['السعة', '800 مل'],
        ['الارتفاع', '24 سم'],
        ['العناية', 'تُغسل بقطعة إسفنج ناعمة وتُجفف فورًا'],
        ['التغليف', 'علبة هدايا فاخرة'],
      ],
    },
    {
      id: 'org-1',
      title: 'طقم برطمانات تخزين زجاج بأغطية خيزران (6 قطع)',
      category: 'organizers',
      price: 990,
      oldPrice: 1200,
      rating: 4.9,
      reviews: 118,
      badge: 'خصم 18%',
      badgeType: 'sale',
      image: 'assets/organizers-set.jpg',
      variants: ['أحجام متدرجة (6 قطع)'],
      desc: 'برطمانات شفافة من زجاج البوروسيليكات مع حلقة سيليكون محكمة الإغلاق تحفظ المكرونة والحبوب والبن والتوابل طازجة.',
      specs: [
        ['الأحجام', '2 كبير + 2 متوسط + 2 صغير'],
        ['الغلق', 'سيليكون غذائي مانع للرطوبة'],
        ['الخامة', 'زجاج نقي + خيزران طبيعي'],
        ['غسالة الأطباق', 'الزجاج فقط (يُمسح الغطاء يدويًا)'],
      ],
    },
    {
      id: 'app-1',
      title: 'غلاية كهربائية ستانلس مطفي بعنق طويل 1 لتر',
      category: 'appliances',
      price: 2150,
      oldPrice: 2490,
      rating: 4.8,
      reviews: 34,
      badge: 'خصم 14%',
      badgeType: 'sale',
      image: 'assets/product-kettle.jpg',
      variants: ['كريمي مطفي'],
      desc: 'مثالية لعشاق القهوة المقطّرة والشاي، بصب دقيق وتحكم في درجة الحرارة وخاصية الحفاظ على السخونة والإغلاق التلقائي.',
      specs: [
        ['القدرة', '1200 وات'],
        ['السعة', '1.0 لتر'],
        ['الخامة الداخلية', 'ستانلس ستيل 304 بالكامل'],
        ['الضمان', 'سنتان ضمان استبدال'],
      ],
    },
    {
      id: 'app-2',
      title: 'ماكينة إسبريسو مدمجة 15 بار + عصا تبخير',
      category: 'appliances',
      price: 6850,
      oldPrice: null,
      rating: 4.9,
      reviews: 27,
      badge: 'الأكثر طلبًا',
      badgeType: 'new',
      image: 'assets/product-espresso.jpg',
      variants: ['كريمي × ستانلس'],
      desc: 'تحضير إسبريسو وكابتشينو منزلي برغوة غنية خلال دقائق، بتصميم مدمج يزين ركن القهوة بدون شغل مساحة كبيرة.',
      specs: [
        ['الضغط', '15 بار احترافي'],
        ['خزان المياه', '1.2 لتر قابل للفك'],
        ['الملحقات', 'بورتافلتر مزدوج + معلقة كبس'],
        ['الضمان', 'سنتان شامل الصيانة'],
      ],
    },
    {
      id: 'dec-1',
      title: 'أباجورة كتان مطوية بقاعدة مخددة دافئة',
      category: 'decor',
      price: 1340,
      oldPrice: 1580,
      rating: 4.8,
      reviews: 31,
      badge: 'خصم 15%',
      badgeType: 'sale',
      image: 'assets/product-lamp.jpg',
      variants: ['كتان عاجي'],
      desc: 'تضيف توهجًا دافئًا وهادئًا لغرف المعيشة والنوم والكونسول، بغطاء قماشي من الكتان الطبيعي وقاعدة منحوتة.',
      specs: [
        ['الارتفاع', '44 سم'],
        ['نوع اللمبة', 'E27 LED دافئة (مرفقة)'],
        ['طول السلك', '1.8 متر بمفتاح تشغيل'],
        ['الخامة', 'كتان طبيعي + راتنج حجري'],
      ],
    },
    {
      id: 'dec-2',
      title: 'دورق زجاج عنبري مضلع مع كوب متناسق',
      category: 'decor',
      price: 540,
      oldPrice: null,
      rating: 4.7,
      reviews: 22,
      badge: null,
      badgeType: null,
      image: 'assets/product-carafe.jpg',
      variants: ['عنبري دافئ'],
      desc: 'قطعة أنيقة لمائدة الطعام أو بجانب السرير، مصنوعة من زجاج مضلّع بلون عنبري دافئ يعكس الضوء بشكل ساحر.',
      specs: [
        ['السعة', '1.1 لتر للدورق / 280 مل للكوب'],
        ['الخامة', 'زجاج سميك خالٍ من الرصاص'],
        ['غسالة الأطباق', 'آمن على الرف العلوي'],
        ['العناية', 'يصلح للمشروبات الباردة والماء'],
      ],
    },
    {
      id: 'org-2',
      title: 'مجموعة علب توابل وحبوب مدمجة بأغطية محكمة (4 قطع)',
      category: 'organizers',
      price: 620,
      oldPrice: null,
      rating: 4.8,
      reviews: 45,
      badge: null,
      badgeType: null,
      image: 'assets/product-spice-jars.jpg',
      variants: ['مجموعة 4 قطع'],
      desc: 'تصميم أنيق يتيح رؤية المحتوى بسهولة ويوفر مساحة على أرفف المطبخ أو داخل الأدراج مع إغلاق يحافظ على النكهة.',
      specs: [
        ['السعة', '400 مل – 900 مل'],
        ['الغلق', 'غطاء خيزران + حلقة سيليكون'],
        ['الخامة', 'زجاج بوروسيليكات'],
        ['مقاومة الروائح', 'نعم'],
      ],
    },
    {
      id: 'cof-3',
      title: 'طقم أكواب شاي مضلعة بقواعد خشب جوز (قطعتان)',
      category: 'coffee',
      price: 490,
      oldPrice: null,
      rating: 4.9,
      reviews: 29,
      badge: null,
      badgeType: null,
      image: 'assets/product-teacups.jpg',
      variants: ['شفاف × خشب جوز'],
      desc: 'أكواب خفيفة ومتينة مصممة لإبراز لون الشاي والمشروبات الدافئة مع صحون خشب جوز تضفي لمسة دفء طبيعية.',
      specs: [
        ['العدد', 'كوبان + صحنان خشبيان'],
        ['السعة', '220 مل للكوب'],
        ['الخامة', 'زجاج حراري + خشب جوز'],
        ['الاستخدام', 'شاي، أعشاب، كابتشينو'],
      ],
    },
    {
      id: 'app-3',
      title: 'توستر خبز كريمي مطفي فتحتان — 6 درجات تحميص',
      category: 'appliances',
      price: 1690,
      oldPrice: 1950,
      rating: 4.7,
      reviews: 18,
      badge: 'خصم 13%',
      badgeType: 'sale',
      image: 'assets/product-toaster.jpg',
      variants: ['كريمي مطفي'],
      desc: 'يتناغم تمامًا مع الغلاية وماكينة الإسبريسو في ركن الفطور، بوظائف فك التجميد وإعادة التسخين وصينية فتات قابلة للإزالة.',
      specs: [
        ['القدرة', '850 وات'],
        ['المستويات', '6 درجات تحميص دقيقة'],
        ['الهيكل', 'معدن مطلي حراريًا بلمسة مطفية'],
        ['الضمان', 'سنتان'],
      ],
    },
  ];

  const BRIDAL_BUNDLE = {
    id: 'bundle-bridal',
    title: 'باقة تجهيز العرائس الأساسية (مجموعة كاملة)',
    category: 'cookware',
    price: 12450,
    image: 'assets/bridal-editorial.jpg',
    variant: 'كريمي × خشبي دافئ',
  };

  // الحالة المحفوظة محليًا
  const state = {
    category: 'all',
    search: '',
    saleOnly: false,
    sort: 'featured',
    cart: sanitizeCart(loadStorage('alamana_cart', [])),
    wishlist: sanitizeWishlist(loadStorage('alamana_wishlist', [])),
    promo: null,
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // تجاهل أخطاء التخزين في الوضع الخاص
    }
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return ch;
      }
    });
  }

  function findCatalogProduct(id) {
    if (id === BRIDAL_BUNDLE.id) return BRIDAL_BUNDLE;
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function sanitizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Map();
    for (const entry of raw) {
      if (!entry || typeof entry !== 'object') continue;
      const product = findCatalogProduct(entry.id);
      if (!product) continue;
      const allowedVariants = Array.isArray(product.variants)
        ? product.variants
        : [product.variant || ''];
      const variant = allowedVariants.includes(entry.variant) ? entry.variant : allowedVariants[0];
      const qtyNum = Number.parseInt(entry.qty, 10);
      if (!Number.isFinite(qtyNum) || qtyNum <= 0) continue;
      const key = `${product.id}__${variant}`;
      const existing = seen.get(key);
      if (existing) {
        existing.qty = Math.min(99, existing.qty + qtyNum);
      } else {
        seen.set(key, {
          key,
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          variant,
          qty: Math.min(99, qtyNum),
        });
      }
    }
    return Array.from(seen.values());
  }

  function sanitizeWishlist(raw) {
    if (!Array.isArray(raw)) return [];
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    return Array.from(new Set(raw.filter((id) => typeof id === 'string' && validIds.has(id))));
  }

  function isValidPhone(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    return digits.length >= 8 && digits.length <= 15;
  }

  function formatPrice(value) {
    const safe = Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;
    return `${Math.round(safe).toLocaleString('en-US')} ج.م`;
  }

  // مراجع العناصر
  const $ = (sel) => document.querySelector(sel);
  const categoriesGrid = $('#categoriesGrid');
  const productsGrid = $('#productsGrid');
  const resultsCount = $('#resultsCount');
  const filterTabs = $('#filterTabs');
  const sortSelect = $('#sortSelect');
  const saleOnlyToggle = $('#saleOnlyToggle');
  const searchPanel = $('#searchPanel');
  const searchInput = $('#searchInput');
  const activeSearchNote = $('#activeSearchNote');
  const activeSearchText = $('#activeSearchText');
  const backdrop = $('#backdrop');
  const cartDrawer = $('#cartDrawer');
  const wishlistDrawer = $('#wishlistDrawer');
  const mobileNav = $('#mobileNav');
  const quickViewModal = $('#quickViewModal');
  const checkoutModal = $('#checkoutModal');
  const toastEl = $('#toast');
  const toastText = $('#toastText');

  let toastTimer = null;
  function showToast(message) {
    toastText.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  // رسم بطاقات الأقسام
  function renderCategories() {
    categoriesGrid.innerHTML = CATEGORIES.map(
      (cat) => `
      <button class="category-card" data-category-card="${cat.id}" aria-label="تصفح قسم ${cat.name}">
        <img src="${cat.image}" alt="${cat.name}" />
        <div class="category-meta">
          <div>
            <h3>${cat.name}</h3>
            <span>${cat.count}</span>
          </div>
          <span class="category-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg>
          </span>
        </div>
      </button>
    `
    ).join('');
  }

  // تصفية وترتيب المنتجات
  function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (state.category !== 'all') {
      list = list.filter((p) => p.category === state.category);
    }
    if (state.saleOnly) {
      list = list.filter((p) => p.oldPrice !== null);
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          CATEGORY_NAMES[p.category].toLowerCase().includes(q)
      );
    }
    switch (state.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      default:
        break;
    }
    return list;
  }

  // رسم شبكة المنتجات
  function renderProducts() {
    const items = getFilteredProducts();
    let countLabel = '';
    if (items.length === 0) {
      countLabel = 'لم يتم العثور على منتجات مطابقة.';
    } else if (items.length === 1) {
      countLabel = 'عرض منتج واحد متوفر للشحن الفوري أو الاستلام من الفروع.';
    } else if (items.length === 2) {
      countLabel = 'عرض منتجين متوفرين للشحن الفوري أو الاستلام من الفروع.';
    } else if (items.length <= 10) {
      countLabel = `عرض ${items.length} منتجات متوفرة للشحن الفوري أو الاستلام من الفروع.`;
    } else {
      countLabel = `عرض ${items.length} منتجًا متوفرًا للشحن الفوري أو الاستلام من الفروع.`;
    }
    resultsCount.textContent = countLabel;

    if (state.search.trim()) {
      activeSearchNote.classList.add('show');
      activeSearchText.textContent = `نتائج البحث عن: "${state.search.trim()}" (${items.length})`;
    } else {
      activeSearchNote.classList.remove('show');
    }

    if (items.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state">
          <h3>لا توجد نتائج مطابقة حاليًا</h3>
          <p>جرّب تعديل كلمات البحث أو إظهار جميع الأقسام لمشاهدة تشكيلة المعرض كاملة.</p>
          <button class="btn btn-dark" id="resetFiltersBtn">عرض جميع المنتجات</button>
        </div>
      `;
      const resetBtn = $('#resetFiltersBtn');
      if (resetBtn) resetBtn.addEventListener('click', resetFilters);
      return;
    }

    productsGrid.innerHTML = items
      .map((p) => {
        const wished = state.wishlist.includes(p.id);
        return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-thumb">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" data-quickview="${escapeHtml(p.id)}" style="cursor:pointer;" />
            ${
              p.badge
                ? `<span class="product-badge ${p.badgeType === 'new' ? 'new' : ''}">${p.badge}</span>`
                : ''
            }
            <button class="wishlist-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="${wished ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">
              <svg viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.7-9.4-9.2C1.2 7.8 3.6 4.5 7.2 4.5c2 0 3.7 1 4.8 2.6 1.1-1.6 2.8-2.6 4.8-2.6 3.6 0 6 3.3 4.6 6.8-1.9 4.5-9.4 9.2-9.4 9.2Z"/></svg>
            </button>
            <button class="quick-view-btn" data-quickview="${p.id}">معاينة سريعة</button>
          </div>
          <div class="product-body">
            <span class="product-cat-label">${CATEGORY_NAMES[p.category]}</span>
            <h3 class="product-title" data-quickview="${p.id}">${p.title}</h3>
            <div class="product-rating" aria-label="تقييم ${p.rating} من 5">
              <span class="stars" aria-hidden="true">★★★★★</span>
              <span>${p.rating} (${p.reviews})</span>
            </div>
            <div class="product-footer">
              <div class="price-wrap">
                <span class="price-current">${formatPrice(p.price)}</span>
                ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
              </div>
              <button class="add-to-cart-btn" data-add="${p.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                أضف للسلة
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function setCategory(cat, scroll = false) {
    state.category = cat;
    filterTabs.querySelectorAll('.filter-tab').forEach((btn) => {
      const active = btn.dataset.category === cat;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.main-nav .nav-link[data-filter-link]').forEach((a) => {
      a.classList.toggle('active', a.dataset.filterLink === cat);
    });
    renderProducts();
    if (scroll) {
      $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function resetFilters() {
    state.search = '';
    state.saleOnly = false;
    searchInput.value = '';
    saleOnlyToggle.checked = false;
    setCategory('all');
  }

  // إدارة السلة
  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const promoEntry = state.promo ? PROMO_CODES.get(state.promo) : null;
    const discountAmount = promoEntry
      ? Math.round((subtotal * promoEntry.percent) / 100)
      : 0;
    const afterDiscount = subtotal - discountAmount;
    const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;
    return { subtotal, count, discountAmount, shipping, total };
  }

  function addToCart(productObj, variant = '', qty = 1) {
    const chosenVariant = variant || (productObj.variants ? productObj.variants[0] : productObj.variant || '');
    const key = `${productObj.id}__${chosenVariant}`;
    const existing = state.cart.find((item) => item.key === key);
    const safeQty = Math.max(1, Math.min(99, Number.parseInt(qty, 10) || 1));
    if (existing) {
      existing.qty = Math.min(99, existing.qty + safeQty);
    } else {
      state.cart.push({
        key,
        id: productObj.id,
        title: productObj.title,
        price: productObj.price,
        image: productObj.image,
        variant: chosenVariant,
        qty: safeQty,
      });
    }
    saveStorage('alamana_cart', state.cart);
    renderCart();
    showToast(`تمت إضافة "${productObj.title.split('—')[0].trim()}" إلى السلة`);
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty = Math.min(99, item.qty + delta);
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    if (state.cart.length === 0) state.promo = null;
    saveStorage('alamana_cart', state.cart);
    renderCart();
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    if (state.cart.length === 0) state.promo = null;
    saveStorage('alamana_cart', state.cart);
    renderCart();
  }

  function renderCart() {
    const { subtotal, count, discountAmount, shipping, total } = getCartTotals();
    const badge = $('#cartBadge');
    badge.textContent = count;
    badge.dataset.count = String(count);
    $('#cartHeaderCount').textContent = count;

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discountAmount));
    const progress = Math.min(100, ((subtotal - discountAmount) / FREE_SHIPPING_THRESHOLD) * 100);
    $('#shippingFill').style.width = `${progress}%`;
    $('#shippingText').textContent =
      subtotal === 0
        ? `أضف منتجات بقيمة ${formatPrice(FREE_SHIPPING_THRESHOLD)} للحصول على شحن مجاني.`
        : remaining === 0
        ? 'مبروك! طلبك مؤهّل للشحن المجاني داخل كفر الشيخ ومحافظات الدلتا.'
        : `تبقّى ${formatPrice(remaining)} فقط للحصول على الشحن المجاني.`;

    const itemsWrap = $('#cartItems');
    const footer = $('#cartFooter');

    if (state.cart.length === 0) {
      itemsWrap.innerHTML = `
        <div class="drawer-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
          <p>سلة التسوق فارغة حاليًا.</p>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    itemsWrap.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
          <div class="cart-item-info">
            <h4>${escapeHtml(item.title)}</h4>
            ${item.variant ? `<div class="cart-item-variant">اللون / النسخة: ${escapeHtml(item.variant)}</div>` : ''}
            <div class="cart-item-row">
              <div class="qty-control" aria-label="الكمية">
                <button data-qty-minus="${escapeHtml(item.key)}" aria-label="تقليل الكمية">−</button>
                <span>${item.qty}</span>
                <button data-qty-plus="${escapeHtml(item.key)}" aria-label="زيادة الكمية">+</button>
              </div>
              <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
            </div>
            <button class="remove-btn" data-remove="${escapeHtml(item.key)}">إزالة</button>
          </div>
        </div>
      `
      )
      .join('');

    $('#cartSubtotal').textContent = formatPrice(subtotal);
    const discountRow = $('#discountRow');
    if (state.promo && discountAmount > 0) {
      discountRow.style.display = 'flex';
      $('#discountCodeLabel').textContent = state.promo;
      $('#cartDiscount').textContent = `-${formatPrice(discountAmount)}`;
    } else {
      discountRow.style.display = 'none';
    }
    $('#cartShipping').textContent = shipping === 0 ? 'مجاني' : formatPrice(shipping);
    $('#cartTotal').textContent = formatPrice(total);
    $('#checkoutTotalLabel').textContent = formatPrice(total);
  }

  // إدارة المفضلة
  function toggleWishlist(id) {
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((x) => x !== id);
      showToast('تمت إزالة المنتج من المفضلة');
    } else {
      state.wishlist.push(id);
      showToast('تم حفظ المنتج في المفضلة');
    }
    saveStorage('alamana_wishlist', state.wishlist);
    renderWishlist();
    renderProducts();
  }

  function renderWishlist() {
    const badge = $('#wishlistBadge');
    badge.textContent = state.wishlist.length;
    badge.dataset.count = String(state.wishlist.length);
    $('#wishlistHeaderCount').textContent = state.wishlist.length;

    const wrap = $('#wishlistItems');
    const saved = PRODUCTS.filter((p) => state.wishlist.includes(p.id));
    if (saved.length === 0) {
      wrap.innerHTML = `
        <div class="drawer-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.7-9.4-9.2C1.2 7.8 3.6 4.5 7.2 4.5c2 0 3.7 1 4.8 2.6 1.1-1.6 2.8-2.6 4.8-2.6 3.6 0 6 3.3 4.6 6.8-1.9 4.5-9.4 9.2-9.4 9.2Z"/></svg>
          <p>لم تقم بحفظ أي منتجات في المفضلة بعد.</p>
        </div>
      `;
      return;
    }

    wrap.innerHTML = saved
      .map(
        (p) => `
        <div class="cart-item">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" data-quickview="${escapeHtml(p.id)}" style="cursor:pointer;" />
          <div class="cart-item-info">
            <h4>${escapeHtml(p.title)}</h4>
            <div class="cart-item-variant">${formatPrice(p.price)}</div>
            <div class="cart-item-row" style="margin-top:0.45rem;">
              <button class="btn btn-dark btn-sm" data-wish-add="${p.id}">أضف للسلة</button>
              <button class="remove-btn" data-wish-remove="${p.id}" style="margin:0;">إزالة</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  // فتح وإغلاق الألواح والنوافذ
  function closeAllOverlays() {
    [cartDrawer, wishlistDrawer, mobileNav, quickViewModal, checkoutModal].forEach((el) => {
      el.classList.remove('open');
      if (el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'true');
    });
    backdrop.classList.remove('open');
    document.body.classList.remove('no-scroll');
    $('#mobileMenuOpen').setAttribute('aria-expanded', 'false');
  }

  function openOverlay(el) {
    closeAllOverlays();
    el.classList.add('open');
    if (el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  // نافذة المعاينة السريعة
  function openQuickView(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    let selectedVariant = p.variants[0];
    let qty = 1;

    const waText = encodeURIComponent(`مرحبًا الأمانة لتجارة وتوزيع الأدوات المنزلية، أرغب في الاستفسار عن: ${p.title} (${formatPrice(p.price)})`);

    $('#qvContent').innerHTML = `
      <div class="quickview-image">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" data-quickview="${escapeHtml(p.id)}" style="cursor:pointer;" />
      </div>
      <div class="quickview-info">
        <span class="product-cat-label">${CATEGORY_NAMES[p.category]}</span>
        <h3 id="qvTitle">${escapeHtml(p.title)}</h3>
        <div class="product-rating" style="margin-bottom:0.2rem;">
          <span class="stars">★★★★★</span>
          <span>${p.rating} (${p.reviews} تقييم)</span>
        </div>
        <div class="quickview-price">
          <strong>${formatPrice(p.price)}</strong>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
        <p class="quickview-desc">${escapeHtml(p.desc)}</p>

        <div class="swatches-wrap">
          <div class="swatches-label">اختر اللون / النسخة:</div>
          <div class="swatches" id="qvSwatches">
            ${p.variants
              .map(
                (v, i) =>
                  `<button type="button" class="swatch-btn ${i === 0 ? 'active' : ''}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="specs-table">
          ${p.specs
            .map(([k, v]) => `<div class="spec-row"><span>${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></div>`)
            .join('')}
        </div>

        <div class="quickview-actions">
          <div class="quickview-buy-row">
            <div class="qty-control">
              <button type="button" id="qvQtyMinus" aria-label="تقليل الكمية">−</button>
              <span id="qvQtyVal">1</span>
              <button type="button" id="qvQtyPlus" aria-label="زيادة الكمية">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="qvAddBtn">أضف للسلة</button>
          </div>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-block">استفسر عبر واتساب</a>
        </div>
      </div>
    `;

    $('#qvSwatches').addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      selectedVariant = btn.dataset.variant;
      $('#qvSwatches')
        .querySelectorAll('.swatch-btn')
        .forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('#qvQtyMinus').addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        $('#qvQtyVal').textContent = qty;
      }
    });

    $('#qvQtyPlus').addEventListener('click', () => {
      if (qty < 99) qty += 1;
      $('#qvQtyVal').textContent = qty;
    });

    $('#qvAddBtn').addEventListener('click', () => {
      addToCart(p, selectedVariant, qty);
      closeAllOverlays();
      openOverlay(cartDrawer);
    });

    openOverlay(quickViewModal);
  }

  // بناء رسالة طلب واتساب
  function openWhatsAppOrder() {
    if (state.cart.length === 0) return;
    const { subtotal, discountAmount, shipping, total } = getCartTotals();
    const lines = [
      'مرحبًا الأمانة لتجارة وتوزيع الأدوات المنزلية، أرغب في تأكيد الطلب التالي:',
      '',
      ...state.cart.map(
        (i, idx) =>
          `${idx + 1}. ${i.title}${i.variant ? ` (${i.variant})` : ''} × ${i.qty} = ${formatPrice(
            i.price * i.qty
          )}`
      ),
      '',
      `المجموع الفرعي: ${formatPrice(subtotal)}`,
    ];
    if (discountAmount > 0) lines.push(`الخصم (${state.promo}): -${formatPrice(discountAmount)}`);
    lines.push(`الشحن: ${shipping === 0 ? 'مجاني' : formatPrice(shipping)}`);
    lines.push(`الإجمالي: ${formatPrice(total)}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  // ربط الأحداث
  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  categoriesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-category-card]');
    if (!card) return;
    setCategory(card.dataset.categoryCard, true);
  });

  filterTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    setCategory(btn.dataset.category, false);
  });

  document.querySelectorAll('[data-filter-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeAllOverlays();
      setCategory(link.dataset.filterLink, true);
    });
  });

  $('#footerSaleLink').addEventListener('click', (e) => {
    e.preventDefault();
    state.saleOnly = true;
    saleOnlyToggle.checked = true;
    setCategory('all', true);
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProducts();
  });

  saleOnlyToggle.addEventListener('change', () => {
    state.saleOnly = saleOnlyToggle.checked;
    renderProducts();
  });

  productsGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const p = PRODUCTS.find((item) => item.id === addBtn.dataset.add);
      if (p) addToCart(p);
      return;
    }
    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }
    const qvBtn = e.target.closest('[data-quickview]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickview);
    }
  });

  $('#cartItems').addEventListener('click', (e) => {
    const minus = e.target.closest('[data-qty-minus]');
    if (minus) return updateCartQty(minus.dataset.qtyMinus, -1);
    const plus = e.target.closest('[data-qty-plus]');
    if (plus) return updateCartQty(plus.dataset.qtyPlus, 1);
    const rem = e.target.closest('[data-remove]');
    if (rem) return removeFromCart(rem.dataset.remove);
  });

  $('#wishlistItems').addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-wish-add]');
    if (addBtn) {
      const p = PRODUCTS.find((item) => item.id === addBtn.dataset.wishAdd);
      if (p) {
        addToCart(p);
        openOverlay(cartDrawer);
      }
      return;
    }
    const remBtn = e.target.closest('[data-wish-remove]');
    if (remBtn) toggleWishlist(remBtn.dataset.wishRemove);
  });

  $('#addBridalBundleBtn').addEventListener('click', () => {
    addToCart(BRIDAL_BUNDLE, BRIDAL_BUNDLE.variant, 1);
    openOverlay(cartDrawer);
  });

  // البحث
  const toggleSearch = (open) => {
    searchPanel.classList.toggle('open', open);
    searchPanel.setAttribute('aria-hidden', String(!open));
    $('#searchToggleBtn').setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => searchInput.focus(), 120);
  };

  $('#searchToggleBtn').addEventListener('click', () => {
    toggleSearch(!searchPanel.classList.contains('open'));
  });
  $('#searchCloseBtn').addEventListener('click', () => toggleSearch(false));

  const runSearch = () => {
    state.search = searchInput.value;
    renderProducts();
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $('#searchSubmitBtn').addEventListener('click', runSearch);
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    renderProducts();
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runSearch();
    }
  });
  $('#clearSearchBtn').addEventListener('click', () => {
    state.search = '';
    searchInput.value = '';
    renderProducts();
  });

  // الأدراج والنوافذ
  $('#cartOpenBtn').addEventListener('click', () => openOverlay(cartDrawer));
  $('#cartCloseBtn').addEventListener('click', closeAllOverlays);
  $('#wishlistOpenBtn').addEventListener('click', () => openOverlay(wishlistDrawer));
  $('#wishlistCloseBtn').addEventListener('click', closeAllOverlays);
  $('#mobileMenuOpen').addEventListener('click', () => {
    $('#mobileMenuOpen').setAttribute('aria-expanded', 'true');
    openOverlay(mobileNav);
  });
  $('#mobileMenuClose').addEventListener('click', closeAllOverlays);
  $('#qvCloseBtn').addEventListener('click', closeAllOverlays);
  $('#checkoutCloseBtn').addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // كود الخصم وإتمام الطلب
  $('#promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = $('#promoInput').value.trim().toUpperCase();
    if (!code) return;
    const promoData = PROMO_CODES.get(code);
    if (promoData) {
      state.promo = code;
      renderCart();
      showToast(`تم تطبيق الكود ${code} (${promoData.label})`);
    } else {
      showToast('كود الخصم غير صالح. جرّب: AMANA10');
    }
  });

  $('#openCheckoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('سلة التسوق فارغة، أضف منتجًا أولًا.');
      return;
    }
    openOverlay(checkoutModal);
  });
  $('#whatsappOrderBtn').addEventListener('click', openWhatsAppOrder);

  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast('سلة التسوق فارغة، أضف منتجًا أولًا.');
      closeAllOverlays();
      return;
    }
    const name = $('#orderName').value.trim();
    const phone = $('#orderPhone').value.trim();
    const address = $('#orderAddress').value.trim();
    if (name.length < 3) {
      showToast('يرجى كتابة الاسم الثلاثي بشكل صحيح.');
      $('#orderName').focus();
      return;
    }
    if (!isValidPhone(phone)) {
      showToast('يرجى إدخال رقم هاتف صحيح (8 إلى 15 رقمًا).');
      $('#orderPhone').focus();
      return;
    }
    if (address.length < 8) {
      showToast('يرجى كتابة العنوان بالتفصيل لتسهيل التوصيل.');
      $('#orderAddress').focus();
      return;
    }
    const orderNum = `AM-${Math.floor(10000 + Math.random() * 89999)}`;
    state.cart = [];
    state.promo = null;
    saveStorage('alamana_cart', state.cart);
    renderCart();
    e.target.reset();
    closeAllOverlays();
    showToast(`شكرًا لك يا ${name}! تم تسجيل طلبك رقم ${orderNum}`);
  });

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#contactName').value.trim();
    const phone = $('#contactPhone').value.trim();
    const msg = $('#contactMessage').value.trim();
    if (name.length < 2) {
      showToast('يرجى إدخال الاسم بشكل صحيح.');
      $('#contactName').focus();
      return;
    }
    if (!isValidPhone(phone)) {
      showToast('يرجى إدخال رقم هاتف / واتساب صحيح.');
      $('#contactPhone').focus();
      return;
    }
    if (msg.length < 5) {
      showToast('يرجى كتابة تفاصيل استفسارك.');
      $('#contactMessage').focus();
      return;
    }
    e.target.reset();
    showToast('تم استلام رسالتك بنجاح وسنتواصل معك قريبًا.');
  });

  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('شكرًا لاشتراكك في نشرة الأمانة!');
  });

  // التهيئة الأولى
  renderCategories();
  renderProducts();
  renderCart();
  renderWishlist();
})();
