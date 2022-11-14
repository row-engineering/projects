// img magnification value is the max magnification of an item within that scene (so we can set the right SIZES attribute)
// each item's array = [x-coord, y-coord, radius, magnify]
const scenes = [
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_opener.webp 2048w',
      magnification: 1,
      alt: 'The cover image for the story shows a fictional, digital city in India, framed by pillars.'
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1.webp 2800w',
      magnification: 1,
      alt: 'Hands holding a mobile phone with popular apps used in India and owned by Mukesh Ambani.'
    },
    items: {
      'jiophone-next': [50, 37, 23, 1],
      'moneycontrol': [48, 19.5, 3, 1],
      'just-dial': [65.2, 21.4, 3, 1],
      'grab': [39.7, 25, 3, 1],
      'altbalaji': [56.8, 27, 3, 1],
      'jiocinema': [65, 28, 3, 1],
      'myjio': [39.7, 32, 3, 1],
      'voot': [56.7, 34, 3, 1],
      'jio-haptik': [65, 34.5, 3, 1],
      'fynd': [56.7, 41, 3, 1],
      'reverie': [47.7, 47, 3, 1],
      'embibe': [56.7, 48, 3, 1],
      'jiocloud': [65, 48.8, 3, 1],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2.webp 2800w',
      magnification: 2.5,
      alt: 'A room in a fictional Indian apartment, with two women standing amongst a large number of items that all relate to Mukesh Ambani’s empire.'
    },
    items: {
      'pottery-barn': [19, 50, 12, 1],
      'r-elan': [35, 23, 7, 1],
      'get-real': [46.5, 28.3, 3, 2],
      'safe-life': [52.6, 25.6, 2.4, 2.3],
      'dc-shoes': [68.4, 31.8, 3, 1.5],
      'netmeds': [78.5, 33, 4, 2.3],
      'jiofiber': [91.7, 66, 2.7, 2],
      'trends-footwear': [78.1, 79.5, 4.3, 1.5],
      'jiosaavn': [65.7, 79, 2.7, 2],
      'reliance-jewels': [54.5, 51.7, 1.7, 2],
      'zivame': [52, 57, 9, 1],
      'glimmer': [34.7, 67, 3, 2.5],
      'samvaad': [14.2, 70.5, 6, 1.3],
      'snactac': [35.4, 81, 3, 2.5],
      'yeah': [39.4, 75.9, 2.7, 2.5],
      'muji': [44.8, 79, 4, 2],
      'jiomeet': [53, 82, 4, 2]
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3.webp 2800w',
      magnification: 2.5,
      alt: 'A fictional Indian apartment, with five people all engaging with products and devices that relate to Mukesh Ambani’s empire.'
    },
    items: {
      'project-eve': [59.5, 74, 3.4, 2],
      'urban-ladder': [24.3, 89.5, 6.5, 1.2],
      'shieldz': [14.6, 81, 1.5, 2],
      'relwood': [25.6, 81, 2.5, 2],
      'enzo': [19.7, 68.3, 2.5, 2.3],
      'petals': [21, 64.9, 2, 2],
      'puric-instasafe': [18.2, 61, 1.8, 2],
      'calcident': [20.1, 60.2, 1.3, 2.5],
      'aarambh': [58, 59, 2.8, 2.2],
      'my-home': [67.4, 56.4, 2.1, 2.5],
      'brooks-brothers': [93, 62.5, 2, 2],
      'healthy-life': [89.5, 36.6, 1.7, 2.5],
      'awsoyum': [87, 38.5, 1.3, 2.3],
      'desi-kitchen': [76.5, 29.1, 2, 2.3],
      'siega': [71.5, 32, 2, 2],
      'kaffe': [67.3, 34.9, 1.7, 2.2],
      'good-life': [63, 37, 2, 2],
      'best-farms': [59.5, 39.5, 1.3, 2.2],
      'recron-certified': [35, 33, 8, 1],
      'happy-living': [22, 31.2, 2, 2],
      'ajio': [16.9, 32, 4.5, 1.2]
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4.webp 2800w',
      magnification: 4,
      alt: 'A fictional Indian neighborhood, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'reliance-smart': [48, 82.5, 5, 2],
      'milkbasket': [12, 91, 4, 2],
      'reliance-smart-point': [32.5, 71.5, 4.2, 3],
      'marks-spencer': [18.5, 64, 3, 2.4],
      'reliance-gas': [12.4, 42.8, 3, 2.5],
      'relflex-elastomers': [22.5, 42.8, 3, 2.5],
      'reliance-fresh': [17.5, 30, 4.5, 2],
      'relstar': [52, 28.5, 4.5, 2.5],
      'wild-bean-cafe': [39.2, 40.4, 1.3, 3],
      'resq': [29, 43.5, 3, 3],
      'nitrofill': [38.6, 44.3, 3, 2.5],
      'castrol': [46.3, 44.5, 4, 2.5],
      'jio-bp-mobility-stations': [56.5, 45, 6.5, 2],
      'reliance-jio': [85, 27, 4, 2],
      '7-eleven': [87, 69, 5, 2.2],
      'reliance-polymers': [80.4, 78.3, .7, 2.7],
      'jiomart': [73, 81.6, 2.5, 2.5],
      'jio-smart-monitoring': [67.5, 77.4, .8, 4],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5.webp 2800w',
      magnification: 3.5,
      alt: 'A fictional Indian cityscape, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'den-networks': [78.2, 73, 4, 3],
      'hamleys': [17, 82, 5, 2],
      'reliance-digital': [8.5, 91, 3.3, 2],
      'payless': [6, 78, 2.5, 2.5],
      'coach': [18.1, 62.7, 2.4, 3],
      'giorgio-armani': [24, 63, 2.8, 3],
      'burberry': [29.9, 64, 2.8, 3],
      'mothercare': [41, 49, 2.2, 2.5],
      'tiffany-co': [45.9, 44.5, 2.8, 2.5],
      'tory-burch': [48.3, 49.7, 2.3, 3],
      'reliance-mall': [58, 46, 3.5, 2.5],
      'kate-spade': [77.7, 54.3, 3.2, 2.5],
      'michael-kors': [82.2, 55.2, 2.2, 3.5],
      'superdry': [88, 56.6, 2, 3.5],
      'jimmy-choo': [86.3, 50.5, 3.6, 2.5],
      'viacom18-studios': [72.2, 35.5, 4.5, 2.5],
      'jio-studios': [24.3, 32, 4.2, 2],
      'hugo-boss': [19.3, 19.9, 2.7, 3],
      'eros-international': [40, 19.7, 2.7, 2.5],
      'paul-smith': [77, 15, 2.8, 2],
      'mumbai-indians': [50, 10, 3, 2]
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-40x50.webp',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-600x750.webp',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-400x500.webp 400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-600x750.webp 600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-1000x1250.webp 1000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-1600x2000.webp 1600w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-2000x2500.webp 2000w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-2400x3000.webp 2400w, https://149346090.v2.pressablecdn.com/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6.webp 2800w',
      magnification: 2,
      alt: 'Zoomed-out view of a fictional world, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'air-bp-jio': [26.9, 16.3, 6, 2],
      'viacom18': [61.7, 11.5, 8, 1],
      'network18-media': [31, 77, 10, 1]
    }
  },
]

export default scenes