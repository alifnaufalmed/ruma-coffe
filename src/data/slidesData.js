import heroCupImg from '../assets/hero-cup.webp';
import caramelMacchiatoImg from '../assets/caramel-macchiato.webp';
import matchaCheeseImg from '../assets/matcha-cheese-latte.webp';
import floatIceImg from '../assets/float-ice.webp';
import floatBeansImg from '../assets/float-beans.webp';
import floatCaramelImg from '../assets/float-caramel.webp';
import floatMatchaImg from '../assets/float-matcha.webp';
import ingredientsStripImg from '../assets/ingredients-strip.webp';

export const WHATSAPP_PHONE = '60166758829';

/**
 * Hero Showcase Slides Data
 * Easily swap titles, colors, local transparent product images,
 * floating accents, accordion copy, and bottom teaser cards here.
 */
export const slidesData = [
  {
    id: 'renew',
    index: '01',
    title: 'RENEW',
    drinkId: 'spanish-latte',
    productName: 'RUMA Signature Roast',
    price: 7,
    size: '12oz (±350ml)',
    bgColor: '#2B59FF',
    accentTextColor: '#4DC3E6',
    description:
      'Slow-roasted espresso pulled cold over fresh milk and velvety condensed cream to wake your ritual.',
    productImage: heroCupImg,
    productAlt: 'RUMA COFFEE matte forest green cup tilted with espresso splash and roasted coffee beans',
    isHeroCup: true,
    floatingElements: [
      {
        id: 'ice-left',
        src: floatIceImg,
        alt: 'Floating crystal ice cube',
        className: 'w-16 md:w-24 -left-10 md:-left-16 bottom-16 md:bottom-20',
        depth: 1.45,
        floatY: 14,
        rotate: [-8, 8],
        duration: 4.6,
        delay: 0.1,
      },
      {
        id: 'beans-right',
        src: floatBeansImg,
        alt: 'Floating roasted espresso beans',
        className: 'w-16 md:w-22 -right-8 md:-right-14 top-12 md:top-16',
        depth: 1.8,
        floatY: 16,
        rotate: [10, -10],
        duration: 5.2,
        delay: 0.4,
      },
      {
        id: 'ice-top',
        src: floatIceImg,
        alt: 'Floating ice cube highlight',
        className: 'w-10 md:w-14 -right-4 md:-right-6 bottom-10 opacity-90',
        depth: 0.9,
        floatY: 11,
        rotate: [18, -6],
        duration: 4.1,
        delay: 0.7,
      },
    ],
    accordion: {
      consume:
        'Swirl gently before your first sip to blend the chilled espresso crema with the sweet condensed milk base. Best enjoyed ice-cold within 45 minutes.',
      benefits:
        'Pulled from freshly ground medium-dark roast beans for clean, sustained focus with smooth low-acid crema and zero artificial syrups.',
      buyingNote: '12oz (±350ml) poured cold daily. Self-Pickup & local COD via WhatsApp.',
    },
    bottomCard: {
      type: 'bundles',
      heading: 'Our daily bundles',
      subtext: '3 × 12oz Cold Pours — Save RM3',
      bundleId: 'morning-trio',
      bundleName: 'Morning Trio Bundle',
      bundlePrice: 20,
      items: [
        { name: 'Spanish Latte', image: '/images/spanish-latte.webp', tint: '#E6EEFF' },
        { name: 'Gula Apong', image: '/images/gula-apong-latte.webp', tint: '#F6E8DF' },
        { name: 'Caramel Macchiato', image: caramelMacchiatoImg, tint: '#F4ECDC' },
      ],
    },
  },
  {
    id: 'revive',
    index: '02',
    title: 'REVIVE',
    drinkId: 'caramel-macchiato',
    productName: 'Caramel Macchiato',
    price: 8,
    size: '12oz (±350ml)',
    bgColor: '#BC6C49',
    accentTextColor: '#F2C2A2',
    description:
      'Layered chilled milk and bold house espresso finished with slow-cooked golden caramel ribbons.',
    productImage: caramelMacchiatoImg,
    productAlt: 'RUMA COFFEE iced Caramel Macchiato in clear 12oz cup with metal straw',
    isHeroCup: false,
    floatingElements: [
      {
        id: 'caramel-left',
        src: floatCaramelImg,
        alt: 'Floating golden salted caramel cube',
        className: 'w-16 md:w-22 -left-10 md:-left-16 bottom-14 md:bottom-18',
        depth: 1.55,
        floatY: 15,
        rotate: [-10, 8],
        duration: 4.8,
        delay: 0.15,
      },
      {
        id: 'beans-right',
        src: floatBeansImg,
        alt: 'Floating roasted espresso beans',
        className: 'w-16 md:w-22 -right-8 md:-right-16 top-14 md:top-20',
        depth: 1.75,
        floatY: 14,
        rotate: [12, -8],
        duration: 5.0,
        delay: 0.35,
      },
      {
        id: 'ice-lower',
        src: floatIceImg,
        alt: 'Floating ice cube',
        className: 'w-11 md:w-14 -right-6 md:-right-10 bottom-12',
        depth: 1.0,
        floatY: 12,
        rotate: [-14, 10],
        duration: 4.3,
        delay: 0.6,
      },
    ],
    accordion: {
      consume:
        'Sip straight through the top espresso layer for bold toasted notes, or stir once to marry the slow-cooked caramel and cold vanilla milk.',
      benefits:
        'Crafted with real caramelized sugar and freshly extracted double-ristretto balance — rich aroma without cloying sweetness.',
      buyingNote: 'Customize sweetness & ice level, or add whipped Cream Cheese foam (+RM2).',
    },
    bottomCard: {
      type: 'ingredients',
      heading: 'Our ingredients are',
      subtext: 'Uji Matcha · Espresso Roast · Gula Melaka · Belgian Cocoa',
      image: ingredientsStripImg,
      imageAlt: 'Overhead studio photo of ceremonial Uji matcha, roasted beans, Gula Melaka, and chocolate curls',
    },
  },
  {
    id: 'refuel',
    index: '03',
    title: 'REFUEL',
    drinkId: 'matcha-cheese-latte',
    productName: 'Matcha Cheese Latte',
    price: 10,
    size: '12oz (±350ml)',
    bgColor: '#28C18D',
    accentTextColor: '#3B66F5',
    description:
      'First-harvest Japanese Uji matcha whisked cold into milk and crowned with whipped salted cream cheese.',
    productImage: matchaCheeseImg,
    productAlt: 'RUMA COFFEE iced Matcha Cheese Latte crowned with cream cheese foam and matcha dusting',
    isHeroCup: false,
    floatingElements: [
      {
        id: 'matcha-left',
        src: floatMatchaImg,
        alt: 'Floating green Japanese tea leaves',
        className: 'w-18 md:w-24 -left-10 md:-left-16 bottom-16 md:bottom-20',
        depth: 1.6,
        floatY: 15,
        rotate: [-12, 10],
        duration: 4.9,
        delay: 0.1,
      },
      {
        id: 'ice-right',
        src: floatIceImg,
        alt: 'Floating crystal ice cube',
        className: 'w-14 md:w-20 -right-8 md:-right-14 top-16 md:top-20',
        depth: 1.4,
        floatY: 13,
        rotate: [8, -12],
        duration: 4.5,
        delay: 0.3,
      },
      {
        id: 'matcha-top',
        src: floatMatchaImg,
        alt: 'Floating tea leaf accent',
        className: 'w-11 md:w-14 -right-4 md:-right-8 bottom-12 rotate-45',
        depth: 1.0,
        floatY: 10,
        rotate: [16, -6],
        duration: 4.2,
        delay: 0.55,
      },
    ],
    accordion: {
      consume:
        'Tilt for a 45° sip first to taste the velvety salted cream cheese cloud together with crisp earthy Uji matcha, then swirl as you go.',
      benefits:
        'Naturally rich in calm L-theanine and antioxidants from stone-milled Uji green tea — 100% coffee-free afternoon lift.',
      buyingNote: 'Part of our 5-pour RUMA Cheese Series. Made fresh to order in 12oz cups.',
    },
    bottomCard: {
      type: 'bundles',
      heading: 'Cheese series trio',
      subtext: '3 × Signature Cheese Pours — Save RM3',
      bundleId: 'cheese-trio',
      bundleName: 'Cheese Series Trio',
      bundlePrice: 26,
      items: [
        { name: 'Cream Cheese', image: '/images/cream-cheese-latte.webp', tint: '#E6F4EC' },
        { name: 'Matcha Cheese', image: matchaCheeseImg, tint: '#E2F5EB' },
        { name: 'Caramel Cheese', image: '/images/caramel-cheese-latte.webp', tint: '#F6EDE0' },
      ],
    },
  },
];

/**
 * Full 17-Pour RUMA COFFEE Catalog (All Local Transparent WebPs)
 */
export const allDrinksData = [
  { id: 'spanish-latte', num: '01', name: 'Spanish Latte', series: 'classic', tag: 'coffee', price: 7, image: '/images/spanish-latte.webp', tint: '#2B59FF', note: 'Medium Roast · Sweet Milk' },
  { id: 'caramel-macchiato', num: '02', name: 'Caramel Macchiato', series: 'classic', tag: 'coffee', price: 8, image: '/images/caramel-macchiato.webp', tint: '#BC6C49', note: 'Medium Roast · Burnt Caramel' },
  { id: 'butterscotch-latte', num: '03', name: 'Butterscotch Latte', series: 'classic', tag: 'coffee', price: 8, image: '/images/butterscotch-latte.webp', tint: '#A66F42', note: 'Medium Roast · Brown Butter' },
  { id: 'gula-melaka-latte', num: '04', name: 'Gula Melaka Latte', series: 'classic', tag: 'coffee', price: 7, image: '/images/gula-melaka-latte.webp', tint: '#54372B', note: 'Bold Espresso · Palm Sugar' },
  { id: 'gula-apong-latte', num: '05', name: 'Gula Apong Latte', series: 'classic', tag: 'coffee', isNew: true, price: 8, image: '/images/gula-apong-latte.webp', tint: '#A84A32', note: 'House Roast · Sarawak Nipah' },
  { id: 'vanilla-latte', num: '06', name: 'Vanilla Latte', series: 'classic', tag: 'coffee', price: 7, image: '/images/vanilla-latte.webp', tint: '#7B6D60', note: 'Light-Medium · Vanilla Bean' },
  { id: 'mocha', num: '07', name: 'Mocha', series: 'classic', tag: 'coffee', price: 8, image: '/images/mocha.webp', tint: '#3B2721', note: 'Espresso · Dark Cocoa' },
  { id: 'hazelnut-latte', num: '08', name: 'Hazelnut Latte', series: 'classic', tag: 'coffee', price: 8, image: '/images/hazelnut-latte.webp', tint: '#7B563E', note: 'Medium Roast · Roasted Nut' },
  { id: 'americano-iced', num: '09', name: 'Americano (Iced)', series: 'classic', tag: 'coffee', price: 7, image: '/images/americano-iced.webp', tint: '#282E2B', note: 'Double Shot · Clean Roast' },
  { id: 'matcha-latte', num: '10', name: 'Matcha Latte', series: 'classic', tag: 'non-coffee', price: 8, image: '/images/matcha-latte.webp', tint: '#3D8C63', note: 'Uji Matcha · Earthy Umami' },
  { id: 'chocolate-latte', num: '11', name: 'Chocolate Latte', series: 'classic', tag: 'non-coffee', price: 7, image: '/images/chocolate-latte.webp', tint: '#523026', note: 'Belgian Cocoa · Thick & Lush' },
  { id: 'tiramisu-latte', num: '12', name: 'Tiramisu Latte', series: 'classic', tag: 'coffee', price: 8, image: '/images/tiramisu-latte.webp', tint: '#7A5A46', note: 'Espresso · Mascarpone Cloud' },
  { id: 'cream-cheese-latte', num: '13', name: 'Cream Cheese Latte', series: 'cheese', tag: 'coffee', price: 9, image: '/images/cream-cheese-latte.webp', tint: '#1F4030', note: 'House Espresso · Cheese Foam' },
  { id: 'gula-melaka-cheese-latte', num: '14', name: 'Gula Melaka Cheese Latte', series: 'cheese', tag: 'coffee', price: 9, image: '/images/gula-melaka-cheese-latte.webp', tint: '#6B3D28', note: 'Palm Sugar · Velvet Cap' },
  { id: 'caramel-cheese-latte', num: '15', name: 'Caramel Cheese Latte', series: 'cheese', tag: 'coffee', price: 10, image: '/images/caramel-cheese-latte.webp', tint: '#B2693B', note: 'Salted Caramel · Biscuit Crunch' },
  { id: 'matcha-cheese-latte', num: '16', name: 'Matcha Cheese Latte', series: 'cheese', tag: 'non-coffee', price: 10, image: '/images/matcha-cheese-latte.webp', tint: '#28C18D', note: 'Uji Matcha · Whipped Cheese' },
  { id: 'chocolate-cheese', num: '17', name: 'Chocolate Cheese', series: 'cheese', tag: 'non-coffee', price: 9, image: '/images/chocolate-cheese.webp', tint: '#3F2620', note: 'Dark Cocoa · Salted Cheese' },
];
