export const CAFE_INFO = {
  name: "MB's Cafe",
  marathiSub: 'कॅफे • Chakan',
  tagline: 'Good Food. Great Moments.',
  phoneDisplay: '+91 9322623620',
  phoneTel: 'tel:+919322623620',
  whatsappBase: 'https://wa.me/919322623620',
  instagramHandle: '@cafe_in_chakan__mbs',
  instagramUrl: 'https://www.instagram.com/cafe_in_chakan__mbs/',
  mapsUrl: 'https://maps.app.goo.gl/DSBD45Z9ybSNRDu87?g_st=aw',
  address:
    'Shop No. 06, Aditya Vardhan Heights, Manik Chowk, Chakan, Maharashtra 410501, India.',
};

export const CAFE_IMAGES = {
  logo: '/assets/cafe/logo_badge.jpg',
  heroInterior: '/assets/cafe/interior_wide_glass.jpg',
  realInterior: '/assets/cafe/interior_arch_seating.jpg',
  interiorArchesRow: '/assets/cafe/interior_arches_row.jpg',
  interiorCorner: '/assets/cafe/interior_corner.jpg',
  brandWall: '/assets/cafe/brand_wall.jpg',
  exteriorSign: '/assets/cafe/exterior_sign_arch.jpg',
  storefrontFoodWall: '/assets/cafe/storefront_food_wall.jpg',
  coldCoffee: '/assets/cafe/cold_coffee_glasses.jpg',
  pizzaPaddles: '/assets/cafe/pizza_paddles.jpg',
  pizzaBox: '/assets/cafe/pizza_box_half_half.jpg',
  sandwichesFries: '/assets/cafe/sandwiches_fries.jpg',
  feastTable: '/assets/cafe/feast_table.jpg',
  pizzaCoffeeTable: '/assets/cafe/pizza_coffee_table.jpg',
  celebrationBirthday: '/assets/cafe/birthday_neon_ring.jpg',
  celebrationLights: '/assets/cafe/birthday_bw.jpg',
};

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
}

export interface ComboOffer {
  label: string;
  items: string;
  originalPrice: string;
  offerPrice: string;
}

export type MenuTabId =
  | 'coffee'
  | 'mocktails'
  | 'fries'
  | 'pizza'
  | 'pavbhaji'
  | 'burgers'
  | 'sandwiches'
  | 'combos';

export interface MenuTab {
  id: MenuTabId;
  label: string;
  highlight?: boolean;
}

export const MENU_TABS: MenuTab[] = [
  { id: 'coffee', label: 'Cold Coffee, Hot Coffee & Tea' },
  { id: 'mocktails', label: 'Mocktails, Milkshakes & Mastani' },
  { id: 'fries', label: 'French Fries & Momos' },
  { id: 'pizza', label: 'Pizza & Half-and-Half Pizza' },
  { id: 'pavbhaji', label: 'Special Pav Bhaji' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'sandwiches', label: 'Grill Sandwiches' },
  { id: 'combos', label: 'Special Combo Offers & Extra Add-ons', highlight: true },
];

export const COLD_COFFEE_ITEMS: MenuItem[] = [
  { name: 'थिक कोल्ड कॉफी', price: '₹60' },
  { name: 'क्रश कोल्ड कॉफी', price: '₹80' },
  { name: 'आईस्क्रिम कोल्ड कॉफी', price: '₹80' },
  { name: 'कीटकॅट कोल्ड कॉफी', price: '₹100' },
];

export const HOT_COFFEE_ITEMS: MenuItem[] = [
  { name: 'क्लासिक हॉट कॉफी', price: '₹30' },
  { name: 'स्ट्राँग हॉट कॉफ़ी', price: '₹30' },
  { name: 'ब्लॅक हॉट कॉफ़ी', price: '₹20' },
  { name: 'ग्रीन टी', price: '₹35' },
];

export const MOCKTAIL_ITEMS: MenuItem[] = [
  { name: 'ब्लु कुराकाओ मॉकटेल', price: '₹90' },
  { name: 'मोजितो मॉकटेल', price: '₹90' },
  { name: 'ग्रीन ॲपल मॉकटेल', price: '₹90' },
  { name: 'वॉटरमेलन कूलर्स', price: '₹90' },
  { name: 'स्पायसी पेरू', price: '₹90' },
];

export const MILKSHAKE_ITEMS: MenuItem[] = [
  { name: 'मँगो मिल्कशेक', price: '₹90' },
  { name: 'बटर स्कॉच मिल्कशेक', price: '₹90' },
  { name: 'चॉकलेट मिल्कशेक', price: '₹90' },
  { name: 'व्हॅनिला मिल्कशेक', price: '₹90' },
  { name: 'स्ट्रॉबेरी मिल्कशेक', price: '₹90' },
  { name: 'ओरिओ मिल्कशेक', price: '₹100' },
];

export const MASTANI_ITEMS: MenuItem[] = [
  { name: 'मँगो मस्तानी', price: '₹120' },
  { name: 'बटर स्कॉच मस्तानी', price: '₹120' },
  { name: 'चॉकलेट मस्तानी', price: '₹120' },
  { name: 'व्हॅनिला मस्तानी', price: '₹120' },
  { name: 'स्ट्रॉबेरी मस्तानी', price: '₹120' },
  { name: 'पिस्ता मस्तानी', price: '₹120' },
];

export const FRIES_ITEMS: MenuItem[] = [
  { name: 'फ्राइज बाऊल', price: '₹140' },
  { name: 'पेरीपेरी फ्रेंच फ्राइज', price: '₹100' },
  { name: 'चाट फ्रेंच फ्राइज', price: '₹100' },
  { name: 'सॉल्टेड फ्रेंच फ्राइज', price: '₹90' },
];

export const MOMO_ITEMS: MenuItem[] = [
  { name: 'पनीर कुरकुरे मोमो (Fry)', price: '₹130' },
  { name: 'व्हेज कुरकुरे मोमो (Fry)', price: '₹110' },
  { name: 'पनीर मोमो (Fry)', price: '₹120' },
  { name: 'व्हेज मोमो (Fry)', price: '₹100' },
];

export const PIZZA_ITEMS: MenuItem[] = [
  {
    name: 'व्हेजी चीज़ी पिझ्झा',
    description: 'full of cheese mozzarella + liquid cheese & All vegies',
    price: '₹250',
  },
  {
    name: 'पनीर पेरी पेरी पिझ्झा (spicy)',
    description: 'pizza & Peri peri sauce, mozzarella, paneer, onion, capsicum, jalapeno',
    price: '₹230',
  },
  {
    name: 'पनीर तंदूरी पिझ्झा (smoky)',
    description: 'pizza & Tandoori sauce, mozzarella, paneer, onion, capsicum, olive',
    price: '₹230',
  },
  {
    name: 'पनीर मखनी पिझ्झा',
    description: 'pizza & Makhani sauce, mozzarella, paneer, onion, capsicum',
    price: '₹230',
  },
  {
    name: 'व्हेजी पॅराडाइज पिझ्झा',
    description: 'Plain Sauce, mozzarella, Tomato, onion, capsicum, corn, olive',
    price: '₹230',
  },
  {
    name: 'मेक्सिकन स्पाइसी पिझ्झा',
    description: 'Classic pizza & Peri peri sauce, mozzarella, jalapeno, onion, capsicum',
    price: '₹200',
  },
  {
    name: 'अमेरिकन कॉर्न पिझ्झा',
    description: 'Plain Sauce, mozzarella, American Corn, olive',
    price: '₹190',
  },
  {
    name: 'फार्महाऊस पिझ्झा',
    description: 'Plain Sauce, mozzarella, Tomato, onion, capsicum',
    price: '₹170',
  },
  {
    name: 'फ्रेश वेजीज पिझ्झा',
    description: 'Plain Sauce, mozzarella, onion, capsicum',
    price: '₹150',
  },
  {
    name: 'प्लेन मार्गरीटा पिझ्झा',
    description: 'plain sauce with mozzarella',
    price: '₹130',
  },
];

export const HALF_AND_HALF_PIZZA_ITEMS: MenuItem[] = [
  {
    name: 'हाफ पनीर + हाफ पॅराडाइज पिझ्झा',
    description: 'combo of paneer pizza and vegies paradise pizza',
    price: '₹220',
  },
  {
    name: 'हाफ पनीर + हाफ कॉर्न पिझ्झा',
    description: 'combo of paneer pizza and American corn pizza',
    price: '₹210',
  },
  {
    name: 'हाफ पनीर + हाफ मार्गरीटा पिझ्झा',
    description: 'combo of paneer pizza and margherita pizza',
    price: '₹190',
  },
  {
    name: 'हाफ पॅराडाइज + हाफ मार्गरीटा पिझ्झा',
    description: 'combo of vegies paradise & Margherita Pizza',
    price: '₹180',
  },
  {
    name: 'हाफ कॉर्न + हाफ मार्गरीटा पिझ्झा',
    description: 'combo of American corn & margherita pizza',
    price: '₹170',
  },
];

export const PAV_BHAJI_ITEMS: MenuItem[] = [
  { name: 'बटर पावभाजी', price: '₹100' },
  { name: 'पनीर भुर्जी पावभाजी', price: '₹120' },
];

export const BURGER_ITEMS: MenuItem[] = [
  {
    name: 'डबल प्याटी चीज बर्गर',
    description: 'Double tikki and cheese salad',
    price: '₹140',
  },
  {
    name: 'पनीर क्लासिक बर्गर',
    description: 'Clasy Paneer with Sauce And salad',
    price: '₹110',
  },
  {
    name: 'मॅक स्पाइसी बर्गर',
    description: 'Spicy patty and salad with spicy sauces',
    price: '₹110',
  },
  {
    name: 'कॉर्न बर्गर',
    description: 'corn with salad and sauces',
    price: '₹100',
  },
  {
    name: 'मिक्स वेज बर्गर',
    description: 'Regular patty Mix veg Burger',
    price: '₹90',
  },
];

export const SANDWICH_ITEMS: MenuItem[] = [
  {
    name: 'मिक्स वेज सॅण्डवीच',
    description: 'mix veg patty vegies, chutney, mayo',
    price: '₹140',
  },
  {
    name: 'पनीर तंदूरी ग्रील सॅण्डवीच',
    description: 'Tandoori sauce, paneer, vegies',
    price: '₹100',
  },
  {
    name: 'क्लब ग्रील सॅण्डवीच',
    description: 'vegies, chutney, mayo',
    price: '₹90',
  },
  {
    name: 'स्पाइसी क्लब सॅण्डवीच',
    description: 'vegies, spicy chutney, spicy mayo',
    price: '₹100',
  },
  {
    name: 'कॉर्न सॅण्डवीच',
    description: 'vegies, corn, chutney, special mayo',
    price: '₹90',
  },
  {
    name: 'चॉकलेट ग्रील सॅण्डवीच',
    description: 'both layer of full of chocolate',
    price: '₹110',
  },
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    label: 'कॉम्बो 1',
    items: '1 व्हेजी चीज पिझ्झा + 1 स्पायसी फ्राईज + 2 कोल्ड कॉफी',
    originalPrice: '₹470/-',
    offerPrice: '₹419/-',
  },
  {
    label: 'कॉम्बो 2',
    items: '1 फार्महाऊस पिझ्झा + 1 मिक्स व्हेज क्रिस्पी बर्गर + 1 चाट फ्राईज',
    originalPrice: '₹360/-',
    offerPrice: '₹309/-',
  },
  {
    label: 'कॉम्बो 3',
    items: '2 मिक्स व्हेज क्रिस्पी बर्गर + 1 स्पायसी फ्राईज + 2 कोल्ड कॉफी',
    originalPrice: '₹400/-',
    offerPrice: '₹349/-',
  },
  {
    label: 'कॉम्बो 4',
    items: '1 मिक्स वेज सॅण्डवीच + 1 पेरी पेरी फ्राईज + 2 मॉकटेल',
    originalPrice: '₹430/-',
    offerPrice: '₹369/-',
  },
];

export const POPULAR_FAVOURITES = [
  {
    tag: 'Café Speciality',
    title: 'थिक कोल्ड कॉफी',
    price: '₹60',
    description:
      'Thick, creamy Cold Coffee—also available as Crush (₹80), Ice Cream (₹80), or KitKat (₹100).',
    image: CAFE_IMAGES.coldCoffee,
    alt: "MB's Cafe Cold Coffee with whipped cream and chocolate drizzle",
  },
  {
    tag: '8-Inch Pizza',
    title: 'पनीर पेरी पेरी पिझ्झा (spicy)',
    price: '₹230',
    description:
      'Pizza & Peri peri sauce, mozzarella, paneer, onion, capsicum, jalapeno.',
    image: CAFE_IMAGES.pizzaPaddles,
    alt: 'Paneer Jalapeno 8-inch pizzas served on wooden paddles',
  },
  {
    tag: 'Half & Half',
    title: 'हाफ पॅराडाइज + हाफ मार्गरीटा पिझ्झा',
    price: '₹180',
    description: 'Combo of vegies paradise with olives & corn and cheesy Margherita Pizza.',
    image: CAFE_IMAGES.pizzaBox,
    alt: "Half-and-half cheesy olive, corn and margherita pizza at MB's Cafe",
  },
];

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
  spanClass: string;
  imageClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    image: CAFE_IMAGES.interiorArchesRow,
    alt: "Row of illuminated arches, patterned tables and turquoise seating at MB's Cafe",
    caption: 'Illuminated Arches & Turquoise Seating',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    image: CAFE_IMAGES.celebrationBirthday,
    alt: "Happy Birthday neon ring balloon backdrop on walnut wall at MB's Cafe",
    caption: 'Birthday Celebration Backdrop',
    spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    image: CAFE_IMAGES.pizzaPaddles,
    alt: 'Freshly baked paneer and jalapeno pizzas on wooden paddles',
    caption: 'Freshly Baked 8-Inch Pizzas',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    image: CAFE_IMAGES.coldCoffee,
    alt: "Two whipped-cream Cold Coffees served on MB's Cafe mat",
    caption: 'Signature Cold Coffee',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    image: CAFE_IMAGES.sandwichesFries,
    alt: 'Grilled club sandwiches paired with loaded cheesy French fries',
    caption: 'Grilled Sandwiches & Cheesy Fries',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    image: CAFE_IMAGES.feastTable,
    alt: "Guests enjoying momos, fries, sandwiches and pizza at MB's Cafe",
    caption: 'Friends & Family Feast Table',
    spanClass: 'md:col-span-6 aspect-[4/3]',
    imageClass: 'object-top',
  },
  {
    image: CAFE_IMAGES.pizzaCoffeeTable,
    alt: "Young guest enjoying loaded pizzas and cold coffees at MB's Cafe",
    caption: 'Pizza & Cold Coffee Moments',
    spanClass: 'md:col-span-6 aspect-[4/3]',
    imageClass: 'object-top',
  },
  {
    image: CAFE_IMAGES.brandWall,
    alt: "MB's Cafe illuminated round logo and Management Brother's walnut slat wall",
    caption: "Management Brother's Signature Wall",
    spanClass: 'md:col-span-4 aspect-[4/5]',
    imageClass: 'object-top',
  },
  {
    image: CAFE_IMAGES.exteriorSign,
    alt: "MB's Cafe Chakan exterior storefront sign framed with yellow and black balloon arch",
    caption: 'Manik Chowk Storefront Entrance',
    spanClass: 'md:col-span-4 aspect-[4/5]',
    imageClass: 'object-top',
  },
  {
    image: CAFE_IMAGES.celebrationLights,
    alt: "Black and white balloon arch with warm fairy lights Happy Birthday backdrop at MB's Cafe",
    caption: 'Fairy Light Party Decor',
    spanClass: 'md:col-span-4 aspect-[4/5]',
  },
];

export interface ReelItem {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  duration: string;
  videoSrc: string;
  poster: string;
  alt: string;
}

export const CAFE_REELS: ReelItem[] = [
  {
    id: 1,
    label: 'Reel 1',
    title: 'Inside MB’s Cafe Ambience',
    subtitle: 'Illuminated arches, walnut wood wall & LED mirror walkthrough in Chakan',
    duration: '0:12',
    videoSrc: '/assets/aistudio/mb_cafe_1__21a6d30f.mp4',
    poster: '/assets/cafe/poster_reel_1.jpg',
    alt: "MB's Cafe illuminated arches interior walkthrough",
  },
  {
    id: 2,
    label: 'Reel 2',
    title: 'Signature Corners & Brand Wall',
    subtitle: "Management Brother's logo wall, cozy seating, hanging plants & party decor",
    duration: '0:36',
    videoSrc: '/assets/aistudio/mb_cafe_2_0979546c.mp4',
    poster: '/assets/cafe/poster_reel_2.jpg',
    alt: "MB's Cafe Management Brother's logo wall and cozy corner",
  },
  {
    id: 3,
    label: 'Reel 3',
    title: 'Grand Entrance & Café Tour',
    subtitle: 'Aditya Vardhan Heights exterior sign & warm sunlit seating tour',
    duration: '0:18',
    videoSrc: '/assets/aistudio/mb_cafe_3_e4babfc3.mp4',
    poster: '/assets/cafe/poster_reel_3.jpg',
    alt: "MB's Cafe exterior entrance and interior tour",
  },
  {
    id: 4,
    label: 'Reel 4',
    title: 'Good Times & Happy Guests',
    subtitle: 'Families and friends enjoying burgers, fries & cold coffee together',
    duration: '0:19',
    videoSrc: '/assets/aistudio/mb_cafe_4_0898775a.mp4',
    poster: '/assets/cafe/poster_reel_4.jpg',
    alt: "Guests enjoying food moments at MB's Cafe",
  },
  {
    id: 5,
    label: 'Reel 5',
    title: 'Crispy Golden Fries from Our Kitchen',
    subtitle: 'Freshly fried, tossed & served piping hot straight from the kitchen',
    duration: '0:15',
    videoSrc: '/assets/aistudio/mb_cafe_5_3b525c50.mp4',
    poster: '/assets/cafe/poster_reel_5.jpg',
    alt: "Crispy golden French fries being prepared at MB's Cafe",
  },
  {
    id: 6,
    label: 'Reel 6',
    title: 'Surprise Birthday Celebration',
    subtitle: 'Neon Happy Birthday setup, heart cake & unforgettable surprise moments',
    duration: '0:54',
    videoSrc: '/assets/aistudio/mb_cafe_6_11b4447a.mp4',
    poster: '/assets/cafe/poster_reel_6.jpg',
    alt: "Surprise birthday celebration reel at MB's Cafe",
  },
  {
    id: 7,
    label: 'Reel 7',
    title: 'Kids’ Birthday Party Moments',
    subtitle: 'Balloon decor, glowing Happy Birthday sign & smiles all around',
    duration: '0:36',
    videoSrc: '/assets/aistudio/mb_cafe_7_ac6c9f23.mp4',
    poster: '/assets/cafe/poster_reel_7.jpg',
    alt: "Kids birthday party celebration reel at MB's Cafe",
  },
];

export const OPENING_HOURS = [
  { day: 'Sunday', hours: '10:00 AM – 10:30 PM', special: false },
  { day: 'Monday', hours: '10:00 AM – 10:30 PM', special: false },
  { day: 'Tuesday', hours: '10:00 AM – 10:30 PM', special: false },
  { day: 'Wednesday', hours: '10:00 AM – 10:30 PM', special: false },
  { day: 'Thursday', hours: '3:00 PM – 10:30 PM', special: true, badge: 'Opens 3:00 PM' },
  { day: 'Friday', hours: '10:00 AM – 10:30 PM', special: false },
  { day: 'Saturday', hours: '10:00 AM – 10:30 PM', special: false },
];

export const REVIEW_SLOTS = [
  {
    quote:
      '[Genuine customer review text will appear here once supplied or connected via authorized Google integration.]',
  },
  {
    quote:
      '[Verified feedback about food, ambience, or service will be placed here without fabricated claims.]',
  },
  {
    quote: '[Awaiting verified Google Maps review feed or owner-selected customer quote.]',
  },
];

export const INSTAGRAM_HIGHLIGHTS = [
  { image: CAFE_IMAGES.coldCoffee, alt: "MB's Cafe specialty cold coffee" },
  { image: CAFE_IMAGES.interiorCorner, alt: "MB's Cafe cozy interior corner" },
  { image: CAFE_IMAGES.sandwichesFries, alt: "MB's Cafe grilled sandwiches and cheesy fries" },
  { image: CAFE_IMAGES.celebrationLights, alt: "MB's Cafe birthday decor" },
];
