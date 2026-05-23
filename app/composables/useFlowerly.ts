import { flowerSvg } from '~/utils/flowerSvg'

export type Product = {
  id: number
  name: string
  nameAr: string
  category: string
  categoryAr: string
  price: number
  rating: number
  reviews: number
  gradient: string
  svg: string
  badge?: string
  description: string
  descriptionAr: string
  includes: string[]
  includesAr: string[]
}

export type Category = {
  name: string
  nameAr: string
  emoji: string
}

export type Lang = 'en' | 'ar'
export type Theme = 'light' | 'dark'

export type ToastState = {
  show: boolean
  message: string
  icon: string
  type: 'success' | 'warning' | 'error'
}

export const PHONE = '201558611547'
export const PHONE_DISPLAY = '01558611547'
export const FORMATTED_PHONE = '+20 128 093 0758'

const navLinks = [
  { to: '/', labelKey: 'nav.home', routeName: 'home', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l9-9 9 9v9a2 2 0 0 1-2 2h-3v-7H8v7H5a2 2 0 0 1-2-2v-9z"/></svg>' },
  { to: '/shop', labelKey: 'nav.shop', routeName: 'shop', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16l-1.5 13h-13L4 7zM8 7V5a4 4 0 0 1 8 0v2"/></svg>' },
  { to: '/about', labelKey: 'nav.about', routeName: 'about', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/></svg>' },
  { to: '/contact', labelKey: 'nav.contact', routeName: 'contact', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3.5-7L21 3v6h-6"/></svg>' },
  { to: '/cart', labelKey: 'nav.cart', routeName: 'cart', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h14l-1.5 11a2 2 0 0 1-2 1.7H9.5a2 2 0 0 1-2-1.7L6 7zM6 7L5 4H2"/></svg>' }
] as const

const categories: Category[] = [
  { name: 'Roses', nameAr: 'ورود', emoji: '🌹' },
  { name: 'Tulips', nameAr: 'توليب', emoji: '🌷' },
  { name: 'Lilies', nameAr: 'زنابق', emoji: '🌸' },
  { name: 'Mixed', nameAr: 'مشكل', emoji: '💐' },
  { name: 'Wedding', nameAr: 'زفاف', emoji: '💍' },
  { name: 'Birthday', nameAr: 'عيد ميلاد', emoji: '🎂' }
]

const products: Product[] = [
  {
    id: 1,
    name: 'Velvet Sunrise',
    nameAr: 'شروق مخملي',
    category: 'Roses',
    categoryAr: 'ورود',
    price: 520,
    rating: 4.9,
    reviews: 124,
    gradient: 'linear-gradient(135deg, #FFB5C5 0%, #FF6B8B 100%)',
    svg: flowerSvg(1),
    badge: 'Bestseller',
    description: 'A dramatic bouquet of velvety red and pink roses, hand-tied with eucalyptus and wrapped in soft pink paper.',
    descriptionAr: 'بوكيه أنيق من الورود الحمراء والوردية المخملية، مربوط يدويا مع الأوكالبتوس ومغلف بورق وردي ناعم.',
    includes: ['12 Red roses', '6 Pink roses', 'Eucalyptus sprigs', 'Pink wrap & ribbon'],
    includesAr: ['12 وردة حمراء', '6 ورود وردية', 'أغصان أوكالبتوس', 'تغليف وردي وشريط']
  },
  {
    id: 2,
    name: 'Wild Meadow',
    nameAr: 'مرج بري',
    category: 'Mixed',
    categoryAr: 'مشكل',
    price: 380,
    rating: 4.8,
    reviews: 89,
    gradient: 'linear-gradient(135deg, #FFE8A3 0%, #FFB347 100%)',
    svg: flowerSvg(3),
    badge: 'New',
    description: 'Sunshine in a bouquet — wildflowers, daisies, and yellow blooms straight from the meadow.',
    descriptionAr: 'دفء الشمس في بوكيه واحد من أزهار برية وديزي وزهور صفراء مبهجة.',
    includes: ['Sunflowers', 'Daisies', 'Yellow tulips', 'Baby\'s breath'],
    includesAr: ['دوار الشمس', 'ديزي', 'توليب أصفر', 'زهور بيبي بريث']
  },
  {
    id: 3,
    name: 'Pearl Whisper',
    nameAr: 'همسة لؤلؤية',
    category: 'Lilies',
    categoryAr: 'زنابق',
    price: 650,
    rating: 5.0,
    reviews: 67,
    gradient: 'linear-gradient(135deg, #F5E8FF 0%, #C7A8FF 100%)',
    svg: flowerSvg(2),
    description: 'Elegant white lilies and pale lavender, perfect for weddings, anniversaries, or just because.',
    descriptionAr: 'زنابق بيضاء أنيقة مع لمسة لافندر هادئة، مناسبة للزفاف والذكرى وكل لحظة لطيفة.',
    includes: ['8 White lilies', '6 Lavender stems', 'Silver dollar eucalyptus', 'Lavender wrap'],
    includesAr: ['8 زنابق بيضاء', '6 سيقان لافندر', 'أوكالبتوس فضي', 'تغليف لافندر']
  },
  {
    id: 4,
    name: 'Garden Letter',
    nameAr: 'رسالة الحديقة',
    category: 'Tulips',
    categoryAr: 'توليب',
    price: 290,
    rating: 4.7,
    reviews: 156,
    gradient: 'linear-gradient(135deg, #FFD6E8 0%, #FF8FB1 100%)',
    svg: flowerSvg(4),
    description: 'A cheerful mix of pink and white tulips — simple, sweet, and always loved.',
    descriptionAr: 'مزيج مبهج من التوليب الوردي والأبيض، بسيط وناعم ومحبوب دائما.',
    includes: ['12 Pink tulips', '6 White tulips', 'Greenery', 'Kraft paper wrap'],
    includesAr: ['12 توليب وردي', '6 توليب أبيض', 'خضرة طبيعية', 'تغليف كرافت']
  },
  {
    id: 5,
    name: 'Amber Glow',
    nameAr: 'توهج عنبري',
    category: 'Mixed',
    categoryAr: 'مشكل',
    price: 440,
    rating: 4.8,
    reviews: 92,
    gradient: 'linear-gradient(135deg, #FFD9B3 0%, #FF8C42 100%)',
    svg: flowerSvg(5),
    badge: 'Hot',
    description: 'Warm peach and amber roses with autumn-toned accents — golden hour in floral form.',
    descriptionAr: 'ورود خوخية وعنبرية دافئة بلمسات خريفية، كأنها ساعة ذهبية على شكل زهور.',
    includes: ['Peach roses', 'Amber dahlias', 'Eucalyptus', 'Twine bow'],
    includesAr: ['ورود خوخية', 'داليا عنبرية', 'أوكالبتوس', 'ربطة خيط طبيعية']
  },
  {
    id: 6,
    name: 'Morning Mist',
    nameAr: 'ضباب الصباح',
    category: 'Lilies',
    categoryAr: 'زنابق',
    price: 580,
    rating: 4.9,
    reviews: 78,
    gradient: 'linear-gradient(135deg, #C8E4FF 0%, #6FA8DC 100%)',
    svg: flowerSvg(6),
    description: 'Cool blues and soft whites — like fresh morning air after rain.',
    descriptionAr: 'درجات زرقاء باردة وبياض ناعم، مثل هواء الصباح بعد المطر.',
    includes: ['Blue hydrangeas', 'White lilies', 'Eucalyptus', 'Linen wrap'],
    includesAr: ['هدرانج أزرق', 'زنابق بيضاء', 'أوكالبتوس', 'تغليف كتان']
  },
  {
    id: 7,
    name: 'Rose Sonnet',
    nameAr: 'سونيت الورد',
    category: 'Wedding',
    categoryAr: 'زفاف',
    price: 720,
    rating: 5.0,
    reviews: 45,
    gradient: 'linear-gradient(135deg, #FFE5EC 0%, #E091B3 100%)',
    svg: flowerSvg(1),
    badge: 'Premium',
    description: 'A romantic wedding bouquet of blush garden roses, peonies, and trailing ivy.',
    descriptionAr: 'بوكيه زفاف رومانسي من ورود الحدائق الهادئة والبيوني واللبلاب المتدلي.',
    includes: ['Garden roses', 'Peonies', 'Trailing ivy', 'Silk ribbon'],
    includesAr: ['ورود حدائق', 'بيوني', 'لبلاب متدلي', 'شريط حرير']
  },
  {
    id: 8,
    name: 'Forest Hush',
    nameAr: 'هدوء الغابة',
    category: 'Mixed',
    categoryAr: 'مشكل',
    price: 410,
    rating: 4.7,
    reviews: 103,
    gradient: 'linear-gradient(135deg, #D4E8C5 0%, #7CA85A 100%)',
    svg: flowerSvg(3),
    description: 'A woodland-inspired arrangement of green and white blooms with ferns and moss.',
    descriptionAr: 'تنسيق مستوحى من الغابة بزهور خضراء وبيضاء مع سرخس ولمسة طحالب.',
    includes: ['White roses', 'Green chrysanthemums', 'Ferns', 'Moss accent'],
    includesAr: ['ورود بيضاء', 'أقحوان أخضر', 'سرخس', 'لمسة طحالب']
  },
  {
    id: 9,
    name: 'Cherry Blossom',
    nameAr: 'زهر الكرز',
    category: 'Birthday',
    categoryAr: 'عيد ميلاد',
    price: 490,
    rating: 4.8,
    reviews: 88,
    gradient: 'linear-gradient(135deg, #FFCFD9 0%, #FF6B8B 100%)',
    svg: flowerSvg(2),
    badge: 'Loved',
    description: 'Pink cherry blossom branches with delicate white spray roses — fleeting and beautiful.',
    descriptionAr: 'أغصان زهر الكرز الوردي مع ورود بيضاء صغيرة وناعمة، رقيقة وجميلة.',
    includes: ['Cherry blossom branches', 'Spray roses', 'Light pink wrap'],
    includesAr: ['أغصان زهر الكرز', 'ورود صغيرة', 'تغليف وردي فاتح']
  },
  {
    id: 10,
    name: 'Lavender Dream',
    nameAr: 'حلم اللافندر',
    category: 'Mixed',
    categoryAr: 'مشكل',
    price: 360,
    rating: 4.6,
    reviews: 71,
    gradient: 'linear-gradient(135deg, #E0D0FF 0%, #9D7BC9 100%)',
    svg: flowerSvg(4),
    description: 'Fresh lavender stems with white roses and silver eucalyptus — calming and fragrant.',
    descriptionAr: 'سيقان لافندر طازجة مع ورود بيضاء وأوكالبتوس فضي، هادئة وعطرة.',
    includes: ['Fresh lavender', 'White roses', 'Silver eucalyptus', 'Burlap wrap'],
    includesAr: ['لافندر طازج', 'ورود بيضاء', 'أوكالبتوس فضي', 'تغليف خيش']
  },
  {
    id: 11,
    name: 'Sunset Boulevard',
    nameAr: 'شارع الغروب',
    category: 'Roses',
    categoryAr: 'ورود',
    price: 540,
    rating: 4.9,
    reviews: 110,
    gradient: 'linear-gradient(135deg, #FFB3A3 0%, #E84A5F 100%)',
    svg: flowerSvg(1),
    description: 'Coral and red roses with golden accents — like a sunset on the boulevard.',
    descriptionAr: 'ورود مرجانية وحمراء بلمسات ذهبية، مثل غروب دافئ في نهاية اليوم.',
    includes: ['Coral roses', 'Red roses', 'Golden craspedia', 'Coral wrap'],
    includesAr: ['ورود مرجانية', 'ورود حمراء', 'كراسبيديا ذهبية', 'تغليف مرجاني']
  },
  {
    id: 12,
    name: 'Snow Petal',
    nameAr: 'بتلة الثلج',
    category: 'Wedding',
    categoryAr: 'زفاف',
    price: 680,
    rating: 5.0,
    reviews: 53,
    gradient: 'linear-gradient(135deg, #FAFAFA 0%, #D9D9D9 100%)',
    svg: flowerSvg(5),
    badge: 'Premium',
    description: 'All-white wedding bouquet of roses, lilies, and ranunculus with greenery.',
    descriptionAr: 'بوكيه زفاف أبيض بالكامل من الورود والزنابق والراننكولس مع خضرة أنيقة.',
    includes: ['White roses', 'White lilies', 'Ranunculus', 'Italian ruscus'],
    includesAr: ['ورود بيضاء', 'زنابق بيضاء', 'راننكولس', 'روسكس إيطالي']
  }
]

const values = [
  { emoji: '🌱', title: 'Local, always', titleAr: 'محلي دائما', desc: 'We source from farms within 50km of Cairo. Fresher flowers, lower footprint.', descAr: 'نختار زهورنا من مزارع قريبة من القاهرة لتصل طازجة وبأثر أقل.' },
  { emoji: '✋', title: 'Hand-tied with love', titleAr: 'مربوط باليد', desc: 'No machines. Every bouquet is arranged by hand, the morning of delivery.', descAr: 'كل بوكيه يتم تنسيقه يدويا صباح يوم التوصيل بعناية حقيقية.' },
  { emoji: '🌍', title: 'Gentle on earth', titleAr: 'لطيف على البيئة', desc: 'Compostable wrap, no floral foam. Beauty without waste.', descAr: 'تغليف قابل للتحلل وبدون إسفنج زهور، جمال بدون هدر.' },
  { emoji: '💝', title: 'Made to deliver joy', titleAr: 'مصنوع للفرحة', desc: 'Every bouquet leaves the studio with a note from our florist team.', descAr: 'كل بوكيه يخرج من الاستوديو بلمسة شخصية من فريقنا.' }
]

const copy = {
  en: {
    'nav.home': 'Home', 'nav.shop': 'Shop', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.cart': 'Cart',
    'route.shop': 'Shop', 'route.about': 'Our Story', 'route.contact': 'Contact', 'route.cart': 'Your Cart',
    'brand.tagline': 'Deliver happiness, daily', 'header.hello': 'Hello, lovely', 'header.homeTitle': 'What blooms today?',
    'controls.language': 'العربية', 'controls.themeLight': 'Light', 'controls.themeDark': 'Dark',
    'home.eyebrow': 'Fresh flowers in Cairo', 'home.title': 'Beautiful bouquets for every moment.',
    'home.subtitle': 'Hand-tied flowers, quick WhatsApp ordering, and same-day delivery for gifts, weddings, birthdays, and everyday joy.',
    'home.shop': 'Shop collection', 'home.chat': 'Chat with florist', 'home.rating': '4.9★ average rating',
    'home.customers': '12k+ happy customers', 'home.delivery': 'Same-day delivery', 'home.freshTitle': 'Fresh today',
    'home.freshText': 'Prepared after your order', 'home.deliveryTitle': 'Same-day delivery', 'home.deliveryText': 'Fast Cairo drop-off',
    'home.helpTitle': 'Easy WhatsApp help', 'home.helpText': 'Ask before you buy', 'home.searchPlaceholder': 'Search bouquets, roses, lilies...',
    'home.categoriesKicker': 'Shop by mood', 'home.categoriesTitle': 'Categories', 'home.popularKicker': 'Customer favorites',
    'home.popularTitle': 'Popular bouquets', 'home.seeAll': 'See all', 'home.guidanceKicker': 'Florist guidance',
    'home.guidanceTitle': 'Not sure what to pick?', 'home.guidanceText': 'Tell us the occasion, budget, and delivery time. We will suggest a bouquet that feels personal without making checkout complicated.',
    'home.guidanceCta': 'Get a suggestion', 'home.waTitle': 'Need help choosing?', 'home.waText': 'Chat with us on WhatsApp',
    'shop.eyebrow': 'Fresh collection', 'shop.title': 'Shop bouquets', 'shop.subtitle': 'Find the right flowers by category, mood, or occasion.',
    'shop.searchPlaceholder': 'Search bouquets...', 'shop.all': 'All', 'shop.results': 'bouquets found', 'shop.clear': 'Clear filters',
    'shop.emptyTitle': 'No bouquets match your search', 'shop.emptyText': 'Try a different keyword or category.',
    'product.add': 'Add to cart', 'product.included': "What's included", 'product.order': 'Order on WhatsApp', 'product.reviews': 'reviews',
    'about.eyebrow': 'Our story', 'about.title': 'Made with love, tied with care.',
    'about.subtitle': "Flowerly started in 2018 with one florist, one bicycle, and a love for fresh blooms. Today we're a small team still hand-tying every bouquet with the same care.",
    'about.years': 'years blooming', 'about.customers': 'happy customers', 'about.rating': 'avg. rating', 'about.valuesKicker': 'Our values',
    'about.valuesTitle': 'What we believe', 'about.quote': "The most beautiful bouquet I've ever received. The petals were so fresh, and the wrap was gorgeous. Will order again.",
    'about.author': 'Repeat customer', 'contact.eyebrow': 'Contact us', 'contact.title': "Let's talk flowers", 'contact.subtitle': 'We reply within an hour - usually faster.',
    'contact.whatsappTitle': 'Chat on WhatsApp', 'contact.whatsappText': 'Tap to message us instantly', 'contact.call': 'Call', 'contact.email': 'Email',
    'contact.name': 'Name', 'contact.namePlaceholder': 'Your name', 'contact.phone': 'Phone', 'contact.phonePlaceholder': 'Your phone number',
    'contact.message': 'Message', 'contact.messagePlaceholder': 'Tell us what bouquet you need...', 'contact.submit': 'Send message on WhatsApp',
    'cart.eyebrow': 'Your order', 'cart.title': 'Your Cart', 'cart.addMore': 'Add more', 'cart.subtotal': 'Subtotal', 'cart.delivery': 'Delivery',
    'cart.total': 'Total', 'cart.checkout': 'Checkout on WhatsApp', 'cart.emptyTitle': 'Your cart is empty',
    'cart.emptyText': 'Add your favorite bouquets and checkout through WhatsApp.', 'cart.start': 'Start shopping',
    'menu.offer': 'SPECIAL OFFER', 'menu.discount': '20% OFF', 'menu.firstOrder': 'on your first order'
  },
  ar: {
    'nav.home': 'الرئيسية', 'nav.shop': 'المتجر', 'nav.about': 'قصتنا', 'nav.contact': 'تواصل', 'nav.cart': 'السلة',
    'route.shop': 'المتجر', 'route.about': 'قصتنا', 'route.contact': 'تواصل معنا', 'route.cart': 'سلتك',
    'brand.tagline': 'نوصّل السعادة كل يوم', 'header.hello': 'أهلا بك', 'header.homeTitle': 'ماذا يزهر اليوم؟',
    'controls.language': 'English', 'controls.themeLight': 'فاتح', 'controls.themeDark': 'داكن',
    'home.eyebrow': 'زهور طازجة في القاهرة', 'home.title': 'بوكيهات جميلة لكل لحظة.',
    'home.subtitle': 'زهور مربوطة يدويا، طلب سريع عبر واتساب، وتوصيل في نفس اليوم للهدايا والزفاف وأعياد الميلاد.',
    'home.shop': 'تسوق المجموعة', 'home.chat': 'تحدث مع منسق الزهور', 'home.rating': 'تقييم 4.9★',
    'home.customers': '+12 ألف عميل سعيد', 'home.delivery': 'توصيل في نفس اليوم', 'home.freshTitle': 'طازج اليوم',
    'home.freshText': 'يجهز بعد طلبك', 'home.deliveryTitle': 'توصيل نفس اليوم', 'home.deliveryText': 'توصيل سريع داخل القاهرة',
    'home.helpTitle': 'مساعدة عبر واتساب', 'home.helpText': 'اسأل قبل الشراء', 'home.searchPlaceholder': 'ابحث عن بوكيه، ورود، زنابق...',
    'home.categoriesKicker': 'تسوق حسب المناسبة', 'home.categoriesTitle': 'الأقسام', 'home.popularKicker': 'مفضلات العملاء',
    'home.popularTitle': 'بوكيهات رائجة', 'home.seeAll': 'عرض الكل', 'home.guidanceKicker': 'مساعدة منسق الزهور',
    'home.guidanceTitle': 'غير متأكد ماذا تختار؟', 'home.guidanceText': 'أخبرنا بالمناسبة والميزانية ووقت التوصيل، وسنقترح بوكيها مناسبا بدون تعقيد.',
    'home.guidanceCta': 'احصل على اقتراح', 'home.waTitle': 'تحتاج مساعدة في الاختيار؟', 'home.waText': 'تحدث معنا على واتساب',
    'shop.eyebrow': 'مجموعة طازجة', 'shop.title': 'تسوق البوكيهات', 'shop.subtitle': 'اختر الزهور المناسبة حسب القسم أو المزاج أو المناسبة.',
    'shop.searchPlaceholder': 'ابحث عن بوكيهات...', 'shop.all': 'الكل', 'shop.results': 'بوكيه متاح', 'shop.clear': 'مسح الفلاتر',
    'shop.emptyTitle': 'لا توجد بوكيهات تطابق بحثك', 'shop.emptyText': 'جرب كلمة أو قسما مختلفا.',
    'product.add': 'أضف للسلة', 'product.included': 'المحتويات', 'product.order': 'اطلب عبر واتساب', 'product.reviews': 'تقييم',
    'about.eyebrow': 'قصتنا', 'about.title': 'مصنوع بحب ومربوط بعناية.',
    'about.subtitle': 'بدأت Flowerly في 2018 بمنسق زهور واحد ودراجة واحدة وحب كبير للزهور الطازجة. واليوم ما زلنا نربط كل بوكيه يدويا بنفس العناية.',
    'about.years': 'سنوات من الزهور', 'about.customers': 'عميل سعيد', 'about.rating': 'متوسط التقييم', 'about.valuesKicker': 'قيمنا',
    'about.valuesTitle': 'ما نؤمن به', 'about.quote': 'أجمل بوكيه وصلني. الزهور كانت طازجة جدا والتغليف رائع. سأطلب مرة أخرى.',
    'about.author': 'عميلة دائمة', 'contact.eyebrow': 'تواصل معنا', 'contact.title': 'لنتحدث عن الزهور', 'contact.subtitle': 'نرد خلال ساعة، وغالبا أسرع.',
    'contact.whatsappTitle': 'تحدث على واتساب', 'contact.whatsappText': 'اضغط لمراسلتنا فورا', 'contact.call': 'اتصال', 'contact.email': 'البريد الإلكتروني',
    'contact.name': 'الاسم', 'contact.namePlaceholder': 'اسمك', 'contact.phone': 'الهاتف', 'contact.phonePlaceholder': 'رقم هاتفك',
    'contact.message': 'الرسالة', 'contact.messagePlaceholder': 'أخبرنا ما البوكيه الذي تحتاجه...', 'contact.submit': 'إرسال الرسالة عبر واتساب',
    'cart.eyebrow': 'طلبك', 'cart.title': 'سلتك', 'cart.addMore': 'أضف المزيد', 'cart.subtotal': 'المجموع الفرعي', 'cart.delivery': 'التوصيل',
    'cart.total': 'الإجمالي', 'cart.checkout': 'إتمام الطلب عبر واتساب', 'cart.emptyTitle': 'سلتك فارغة',
    'cart.emptyText': 'أضف بوكيهاتك المفضلة وأكمل الطلب عبر واتساب.', 'cart.start': 'ابدأ التسوق',
    'menu.offer': 'عرض خاص', 'menu.discount': 'خصم 20%', 'menu.firstOrder': 'على أول طلب'
  }
} as const

export function useFlowerly() {
  const lang = useState<Lang>('flowerly:lang', () => 'en')
  const theme = useState<Theme>('flowerly:theme', () => 'light')
  const favorites = useState<number[]>('flowerly:favorites', () => [])
  const cart = useState<Product[]>('flowerly:cart', () => [])
  const selectedProduct = useState<Product | null>('flowerly:selected-product', () => null)
  const activeCategory = useState<string>('flowerly:active-category', () => 'All')
  const search = useState<string>('flowerly:search', () => '')
  const toast = useState<ToastState>('flowerly:toast', () => ({
    show: false,
    message: '',
    icon: '✓',
    type: 'success'
  }))
  const contactForm = useState('flowerly:contact-form', () => ({
    name: '',
    phone: '',
    message: ''
  }))

  const cartTotal = computed(() => cart.value.reduce((sum, item) => sum + item.price, 0))
  const homeProducts = computed(() => products.slice(0, 4))
  const isArabic = computed(() => lang.value === 'ar')

  function t(key: keyof typeof copy.en) {
    return copy[lang.value][key] || copy.en[key]
  }

  function navLabel(link: { labelKey: keyof typeof copy.en }) {
    return t(link.labelKey)
  }

  function categoryLabel(category: Pick<Category, 'name' | 'nameAr'> | { name: 'All'; nameAr?: string }) {
    if (category.name === 'All') return t('shop.all')
    return isArabic.value && category.nameAr ? category.nameAr : category.name
  }

  function productName(product: Product) {
    return isArabic.value ? product.nameAr : product.name
  }

  function productCategory(product: Product) {
    return isArabic.value ? product.categoryAr : product.category
  }

  function productDescription(product: Product) {
    return isArabic.value ? product.descriptionAr : product.description
  }

  function productIncludes(product: Product) {
    return isArabic.value ? product.includesAr : product.includes
  }

  function productBadge(product: Product) {
    if (!product.badge || !isArabic.value) return product.badge

    const badges: Record<string, string> = {
      Bestseller: 'الأكثر مبيعا',
      New: 'جديد',
      Hot: 'رائج',
      Premium: 'فاخر',
      Loved: 'محبوب'
    }

    return badges[product.badge] || product.badge
  }

  function valueTitle(value: typeof values[number]) {
    return isArabic.value ? value.titleAr : value.title
  }

  function valueDesc(value: typeof values[number]) {
    return isArabic.value ? value.descAr : value.desc
  }

  function applyPreferences() {
    if (!import.meta.client) return

    document.documentElement.lang = lang.value
    document.documentElement.dir = isArabic.value ? 'rtl' : 'ltr'
    document.documentElement.dataset.theme = theme.value
    localStorage.setItem('flowerly:lang', lang.value)
    localStorage.setItem('flowerly:theme', theme.value)
  }

  function initPreferences() {
    if (!import.meta.client) return

    const storedLang = localStorage.getItem('flowerly:lang')
    const storedTheme = localStorage.getItem('flowerly:theme')

    if (storedLang === 'en' || storedLang === 'ar') lang.value = storedLang
    if (storedTheme === 'light' || storedTheme === 'dark') theme.value = storedTheme

    applyPreferences()
  }

  function toggleLanguage() {
    lang.value = isArabic.value ? 'en' : 'ar'
    applyPreferences()
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    applyPreferences()
  }

  function showToast(message: string, icon = '✓', type: ToastState['type'] = 'success') {
    toast.value = { show: true, message, icon, type }

    if (import.meta.client) {
      window.setTimeout(() => {
        toast.value = { ...toast.value, show: false }
      }, 2200)
    }
  }

  function toggleFav(id: number) {
    const index = favorites.value.indexOf(id)

    if (index > -1) {
      favorites.value.splice(index, 1)
      showToast(isArabic.value ? 'تمت الإزالة من المفضلة' : 'Removed from favorites', '💔')
      return
    }

    favorites.value.push(id)
    showToast(isArabic.value ? 'تمت الإضافة للمفضلة' : 'Added to favorites', '💖')
  }

  function openProduct(product: Product) {
    selectedProduct.value = product
  }

  function closeProduct() {
    selectedProduct.value = null
  }

  function addToCart(product: Product) {
    cart.value.push(product)
    selectedProduct.value = null
    showToast(isArabic.value ? `تمت إضافة ${productName(product)} للسلة` : `${productName(product)} added to cart!`, '🛍️')
  }

  function removeFromCart(index: number) {
    cart.value.splice(index, 1)
    showToast(isArabic.value ? 'تمت الإزالة من السلة' : 'Removed from cart', '🗑️')
  }

  function openWhatsApp(message = '') {
    if (!import.meta.client) return

    const defaultMessage = isArabic.value
      ? 'أهلا Flowerly! أريد معرفة المزيد عن البوكيهات.'
      : `Hi Flowerly! 🌸 I'd like to know more about your bouquets.`
    const text = encodeURIComponent(message || defaultMessage)

    window.open(`https://wa.me/${PHONE}?text=${text}`, '_blank')
  }

  function orderWhatsApp(product: Product) {
    const message = `Hi Flowerly! 🌸

I'd like to order this bouquet:

🌹 *${productName(product)}*
📁 Category: ${productCategory(product)}
💰 Price: ${product.price} EGP
⭐ Rating: ${product.rating}/5

📝 What's included:
${productIncludes(product).map(item => `• ${item}`).join('\n')}

Could you confirm availability and delivery details? Thank you! 💐`

    openWhatsApp(message)
    showToast(isArabic.value ? 'جاري فتح واتساب...' : 'Opening WhatsApp...', '💬')
  }

  function checkoutWhatsApp() {
    if (cart.value.length === 0) return

    const items = cart.value
      .map((item, index) => `${index + 1}. *${productName(item)}* — ${item.price} EGP`)
      .join('\n')

    const message = `Hi Flowerly! 🌸 I'd like to place an order:

${items}

━━━━━━━━━━━━━━━
Subtotal: ${cartTotal.value} EGP
Delivery: 50 EGP
*Total: ${cartTotal.value + 50} EGP*
━━━━━━━━━━━━━━━

Please confirm and let me know delivery details. Thank you! 💐`

    openWhatsApp(message)
    showToast(isArabic.value ? 'جاري فتح واتساب...' : 'Opening WhatsApp...', '💬')
  }

  function submitForm() {
    if (!contactForm.value.name || !contactForm.value.message) {
      showToast(isArabic.value ? 'من فضلك اكتب الاسم والرسالة' : 'Please fill in name and message', '⚠️', 'warning')
      return
    }

    const message = `Hi Flowerly! 🌸

*New message from website*

👤 Name: ${contactForm.value.name}
📞 Phone: ${contactForm.value.phone || 'Not provided'}

💬 Message:
${contactForm.value.message}`

    openWhatsApp(message)
    showToast(isArabic.value ? 'جاري فتح واتساب...' : 'Opening WhatsApp...', '💬')
    contactForm.value = { name: '', phone: '', message: '' }
  }

  return {
    navLinks,
    categories,
    products,
    values,
    favorites,
    cart,
    selectedProduct,
    activeCategory,
    search,
    toast,
    contactForm,
    cartTotal,
    homeProducts,
    phoneDisplay: PHONE_DISPLAY,
    formattedPhone: FORMATTED_PHONE,
    lang,
    theme,
    isArabic,
    t,
    navLabel,
    categoryLabel,
    productName,
    productCategory,
    productDescription,
    productIncludes,
    productBadge,
    valueTitle,
    valueDesc,
    initPreferences,
    applyPreferences,
    toggleLanguage,
    toggleTheme,
    showToast,
    toggleFav,
    openProduct,
    closeProduct,
    addToCart,
    removeFromCart,
    openWhatsApp,
    orderWhatsApp,
    checkoutWhatsApp,
    submitForm
  }
}
