// TO DO: add 2800px size to srcset array
// each item's array = [x-coord, y-coord, radius, magnify]
const scenes = [
  {
    img: {
      preload: '/wp-content/uploads/2022/09/5-city-40x50.jpg',
      src: '/wp-content/uploads/2022/09/5-city-600x750.jpg',
      srcset: '/wp-content/uploads/2022/09/5-city-400x500.jpg 400w, /wp-content/uploads/2022/09/5-city-600x750.jpg 600w, /wp-content/uploads/2022/09/5-city-1000x1250.jpg 1000w, /wp-content/uploads/2022/09/5-city-1600x2000.jpg 1600w, /wp-content/uploads/2022/09/5-city.jpg 2048w',
      alt: 'A highly-detailed illustration of Mumbai, with TKTKTK'
    }
  },
  {
    img: {
      preload: '/wp-content/uploads/2022/09/2-room-40x50.jpg',
      src: '/wp-content/uploads/2022/09/2-room-600x750.jpg',
      srcset: '/wp-content/uploads/2022/09/2-room-400x500.jpg 400w, /wp-content/uploads/2022/09/2-room-600x750.jpg 600w, /wp-content/uploads/2022/09/2-room-1000x1250.jpg 1000w, /wp-content/uploads/2022/09/2-room-1600x2000.jpg 1600w, /wp-content/uploads/2022/09/2-room.jpg 2048w',
      alt: 'A woman in her living room. She is in her pajamas, the coffee table is scattered with snacks and tech gadgets, incense burns on the end table, self-care products like vitamins and lotion are on the kitchen counter. TKTKTK'
    },
    items: {
      'zivame': [52, 55, 11, 1],
      'reliance-jewels': [54, 52.2, 2, 2.5],
      'trends-footwear': [77.1, 79.5, 5.2, 1],
      'jiofiber': [90.7, 65.5, 4, 1.2],
      'jiosaavn': [65.2, 79, 3.5, 1.2],
      'jiomeet': [52.7, 82, 5, 1.2],
      'snactac': [39.4, 79, 6.9, 2],
      'glimmer': [34.2, 67, 3.8, 1.5],
      'samvaad': [13, 78, 9.5, 1],
    }
  },
  {
    img: {
      preload: '/wp-content/uploads/2022/09/3-home-40x50.jpg',
      src: '/wp-content/uploads/2022/09/3-home-600x750.jpg',
      srcset: '/wp-content/uploads/2022/09/3-home-400x500.jpg 400w, /wp-content/uploads/2022/09/3-home-600x750.jpg 600w, /wp-content/uploads/2022/09/3-home-1000x1250.jpg 1000w, /wp-content/uploads/2022/09/3-home-1600x2000.jpg 1600w, /wp-content/uploads/2022/09/3-home.jpg 2048w',
      alt: 'A cross-section of the entire apartment the living room is in. We can see the spices, oils and other pantry items in the kitchen, the cleaning supplies under the bathroom sink, TKTKTK.'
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
      preload: '/wp-content/uploads/2022/09/4-neighborhood-40x50.jpg',
      src: '/wp-content/uploads/2022/09/4-neighborhood-600x750.jpg',
      srcset: '/wp-content/uploads/2022/09/4-neighborhood-400x500.jpg 400w, /wp-content/uploads/2022/09/4-neighborhood-600x750.jpg 600w, /wp-content/uploads/2022/09/4-neighborhood-1000x1250.jpg 1000w, /wp-content/uploads/2022/09, /wp-content/uploads/2022/09/4-neighborhood.jpg 2048w',
      alt: 'A view of the neighborhood the apartment is in. The apartment is above a grocery store, next door to a bank and a clothing store. A grocery delivery truck drives down the road, a cell tower is in the background, TKTKTK'
    },
    items: {
      'calcident': [84.2, 48.5, 7],
      'petals': [85.4, 15.1, 7.4],
      'yeah': [13.5, 51.5, 6],
      'relene': [63.2, 30.7, 4],
      'repol': [77.6, 65, 12],
      'good-life': [13.5, 69, 6],
    }
  },
  {
    img: {
      preload: '/wp-content/uploads/2022/09/5-city-40x50.jpg',
      src: '/wp-content/uploads/2022/09/5-city-600x750.jpg',
      srcset: '/wp-content/uploads/2022/09/5-city-400x500.jpg 400w, /wp-content/uploads/2022/09/5-city-600x750.jpg 600w, /wp-content/uploads/2022/09/5-city-1000x1250.jpg 1000w, /wp-content/uploads/2022/09/5-city-1600x2000.jpg 1600w, /wp-content/uploads/2022/09/5-city.jpg 2048w',
      alt: 'TKTKTKTK'
    },
    items: {
      'calcident': [84.2, 48.5, 7],
      'petals': [85.4, 15.1, 7.4],
      'yeah': [13.5, 51.5, 6],
      'relene': [63.2, 30.7, 4],
      'repol': [77.6, 65, 12],
      'good-life': [13.5, 69, 6],
    }
  },
]

export default scenes