// TO DO: finish adding 2800px size to srcset array
// TO DO: replace each URL with the pressable CDN: https://149346090.v2.pressablecdn.com
// each item's array = [x-coord, y-coord, radius, magnify]
const scenes = [
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-40x50.jpg',
      src: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-600x750.jpg',
      srcset: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-400x500.jpg 400w, https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-600x750.jpg 600w, https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-1000x1250.jpg 1000w, https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener-1600x2000.jpg 1600w, https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_opener.jpg 2048w',
      alt: 'The cover image for the story shows a fictional, digital city in India, framed by pillars.'
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_stage1-40x50.png',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-600x750.png',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-400x500.png 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-600x750.png 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-1000x1250.png 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-2000x2500.png 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1-2400x3000.png 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage1.png 2800w',
      alt: 'Hands holding a mobile phone with popular apps used in India and owned by Mukesh Ambani.'
    },
    items: {
      'embibe': [56.7, 48, 3],
      'voot': [56.7, 34, 3],
      'myjio': [39.7, 31.6, 3],
      'justdial': [65.2, 21.4, 3],
      'jiophone': [50, 37, 23],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_stage2-40x50.jpg',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-600x750.jpg',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-400x500.jpg 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-600x750.jpg 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-1000x1250.jpg 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-2000x2500.jpg 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2-2400x3000.jpg 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage2.jpg 2800w',
      alt: 'A room in a fictional Indian apartment, with two women standing amongst a large number of items that all relate to Mukesh Ambani’s empire.'
    },
    items: {
      'zivame': [52, 55, 11, 1],
      'reliance-jewels': [54, 52.2, 2, 2.5],
      'trends-footwear': [77.1, 79.5, 5.2, 1],
      'jiofiber': [91.7, 65.5, 2.5, 1.5],
      'jiosaavn': [65.7, 79, 2.8, 1.5],
      'jiomeet': [52.7, 82, 5, 1.2],
      'snactac': [39.4, 79, 6.9, 2],
      'samvaad': [14.2, 72.5, 5, 1],
      'glimmer': [34.7, 67, 3.3, 1.5],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_stage3-40x50.jpg',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-600x750.jpg',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-400x500.jpg 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-600x750.jpg 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-1000x1250.jpg 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-2000x2500.jpg 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3-2400x3000.jpg 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage3.jpg 2800w',
      alt: 'A fictional Indian apartment, with five people all engaging with products and devices that relate to Mukesh Ambani’s empire.'
    },
    items: {
      'netmeds': [69.9, 60.3, 2.2, 2.5],
      'puric-instasafe': [66.5, 56.8, 3, 1.5],
      'get-real': [56.7, 57.8, 3.5, 2.5],
      'calcident': [39.6, 64.2, 1.3, 3],
      'petals': [34, 70.5, 1.5, 4],
      'my-home': [22, 68, 2, 2.4],
      'good-life': [65.9, 38.5, 3.5, 2.5],
      'desi-kitchen': [75.5, 35, 3.7, 2.5],
      'happy-living': [32.5, 32.9, 1.8, 3],
      'project-eve': [22, 26.5, 7, 1],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/11/glennharvey_ROW_stage4-40x50.jpg',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-600x750.jpg',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-400x500.jpg 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-600x750.jpg 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-1000x1250.jpg 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-2000x2500.jpg 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4-2400x3000.jpg 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage4.jpg 2800w',
      alt: 'A fictional Indian neighborhood, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'reliance-smart': [84.2, 48.5, 7],
      'reliance-smart-point': [85.4, 15.1, 7.4],
      '7-eleven': [13.5, 51.5, 6],
      'milkbasket': [63.2, 30.7, 4],
      'jio-bp-mobility-stations': [77.6, 65, 12],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_stage5-40x50.jpg',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-600x750.jpg',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-400x500.jpg 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-600x750.jpg 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-1000x1250.jpg 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-2000x2500.jpg 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5-2400x3000.jpg 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage5.jpg 2800w',
      alt: 'A fictional Indian cityscape, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'den-networks': [84.2, 48.5, 7],
      'hathway-cable-datacom': [85.4, 15.1, 7.4],
      'hamleys': [13.5, 51.5, 6],
      'viacom18-studios': [63.2, 30.7, 4],
      'jio-studios': [77.6, 65, 12],
    }
  },
  {
    img: {
      preload: 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2022/10/glennharvey_ROW_stage6-40x50.png',
      src: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-600x750.jpg',
      srcset: '/wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-400x500.jpg 400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-600x750.jpg 600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-1000x1250.jpg 1000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-1600x2000.jpg 1600w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-2000x2500.jpg 2000w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6-2400x3000.jpg 2400w, /wp-content/projects/2022/ambaniverse/assets/glennharvey_ROW_stage6.jpg 2800w',
      alt: 'Zoomed-out view of a fictional world, highlighting items from Mukesh Ambani’s empire.'
    },
    items: {
      'air-bp-jio': [26.9, 16.3, 6],
      'viacom18': [61.7, 11.5, 8]
    }
  },
]

export default scenes