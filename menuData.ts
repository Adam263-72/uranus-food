/**
 * Uranus Restaurant Menu Data
 * Extracted from https://menu.trendiaagency.com/uranusfood
 */

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  is_new: boolean;
  is_best: boolean;
  created_at: string;
}

export const menuCategories: { [key: string]: string } = {
  'beef-burgers': 'Beef Burgers',
  'chicken-burgers': 'Chicken Burgers',
  'double-burgers': 'Double Burgers',
  'sandwiches': 'Sandwiches',
  'platters': 'Platters',
  'appetizers': 'Appetizers',
  'kids-meals': 'Kids Meals',
  'drink': 'Drinks'
};

export const menuItems: { [category: string]: MenuItem[] } = {
  "sandwiches": [
    {
      "id": 43,
      "name": "Tawouk Sandwich",
      "description": "Chicken, coleslaw, garlic, pickles, Uranus sauce, ketchup",
      "price": 4.2,
      "image": "6953e2802c0d2.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:32:32"
    },
    {
      "id": 42,
      "name": "Fajita Sandwich",
      "description": "Fajita, Uranus sauce",
      "price": 6.7,
      "image": "6953e2174be11.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:30:47"
    },
    {
      "id": 41,
      "name": "Crispy Sandwich",
      "description": "2 crispy chicken, garlic, coleslaw, ketchup, Uranus sauce, pickles",
      "price": 4.2,
      "image": "6953e13b85932.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:27:07"
    },
    {
      "id": 40,
      "name": "Boneless Sandwich",
      "description": "2 crispy chicken, 3 mozorella stix, garlic, coleslaw, Uranus sauce, BBQ sauce, cheddar, pickles",
      "price": 6.1,
      "image": "6953e0f795111.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:25:59"
    }
  ],
  "platters": [
    {
      "id": 920,
      "name": "Escalope platter",
      "description": "400g escalope, potatoes, bread, coleslaw, ketchup, mayonnaise",
      "price": 9.9,
      "image": "default-item.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-09 12:38:18"
    },
    {
      "id": 47,
      "name": "Boneless Large",
      "description": "Fries, 5 crispy chicken, BBQ sauce, cheddar",
      "price": 8.9,
      "image": "6953e63c6d889.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:48:28"
    },
    {
      "id": 46,
      "name": "Boneless Medium",
      "description": "Fries, 3 crispy chicken, BBQ sauce, cheddar",
      "price": 6.5,
      "image": "6953e5f6c9f05.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:47:18"
    },
    {
      "id": 45,
      "name": "Boneless Small",
      "description": "Fries, 2 crispy chicken, BBQ sauce, cheddar",
      "price": 4.8,
      "image": "6953e5a1601e2.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:45:53"
    },
    {
      "id": 44,
      "name": "Crispy Platter",
      "description": "5 crispy chicken, coleslaw, pickles, garlic, Uranus sauce, ketchup, fries",
      "price": 9.9,
      "image": "6953e556543a7.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:44:38"
    }
  ],
  "appetizers": [
    {
      "id": 922,
      "name": "Cheddar balls",
      "description": "5 peices served with uranus sauce",
      "price": 3.5,
      "image": "20260409_190919_69d7cf2fcd8dc.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-09 12:57:07"
    },
    {
      "id": 923,
      "name": "wings",
      "description": "BBQ or HoneyMusterd or Buffelo 6 Peices",
      "price": 4.3,
      "image": "20260409_190821_69d7cef51f25b.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-09 13:12:44"
    },
    {
      "id": 874,
      "name": "buffelo mozorella stix",
      "description": "4 peices of mozorella stix topped in buffelo sauce served with uranus sauce",
      "price": 4,
      "image": "20260405_203722_69d29dd270a53.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-05 17:37:22"
    },
    {
      "id": 52,
      "name": "Onion Rings",
      "description": "Uranus sauce",
      "price": 2.8,
      "image": "6953e808e92f5.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:56:08"
    },
    {
      "id": 51,
      "name": "Mozzarella Sticks",
      "description": "4 peices of mozorella stix topped in buffelo sauce served with uranus sauce",
      "price": 4.2,
      "image": "6953e7abcf04b.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:54:35"
    },
    {
      "id": 50,
      "name": "Curly Fries",
      "description": "uranus sauce",
      "price": 3.5,
      "image": "6953e76cbb563.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:53:32"
    },
    {
      "id": 49,
      "name": "Small Fries Plate",
      "description": "Fries, sauce",
      "price": 2.22,
      "image": "6953e720d8d43.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:52:16"
    },
    {
      "id": 48,
      "name": "Big Fries Plate",
      "description": "Fries, sauce",
      "price": 4.33,
      "image": "6953e6c0ccb0d.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:50:40"
    }
  ],
  "drink": [
    {
      "id": 2570,
      "name": "Esspresso caffetino",
      "description": "Gensing , red , gold",
      "price": 1.1,
      "image": "default-item.jpg",
      "is_new": true,
      "is_best": false,
      "created_at": "2026-06-12 12:46:37"
    },
    {
      "id": 2538,
      "name": "Mr juicy",
      "description": "عصير بونجيس",
      "price": 0.65,
      "image": "20260604_154436_6a2173345316f.jpg",
      "is_new": true,
      "is_best": false,
      "created_at": "2026-06-04 12:44:36"
    },
    {
      "id": 53,
      "name": "soft drinks",
      "description": "pepsi",
      "price": 1.1,
      "image": "6953e8591ae22.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:57:29"
    }
  ],
  "kids-meals": [
    {
      "id": 976,
      "name": "Moon Bite",
      "description": "3 PCS Of Chicken crispy served with kutchup and mr.juice",
      "price": 6.5,
      "image": "20260411_181048_69da647863294.jpeg",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-11 15:10:48"
    },
    {
      "id": 975,
      "name": "Rocket cheese burger",
      "description": "Cheeseburger, ketchup , meyo , served with fries and ketchup and mr juice",
      "price": 6.5,
      "image": "20260411_175630_69da611e2dd43.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-11 14:56:30"
    },
    {
      "id": 1043,
      "name": "Rocket chicken burger",
      "description": "Grilled Chicken150g , Mayo & iceberg , served with ketchup and fries and mr.juice",
      "price": 6.5,
      "image": "20260412_205111_69dbdb8f80fe9.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-12 17:51:11"
    }
  ],
  "double-burgers": [
    {
      "id": 36,
      "name": "Double Chicken Burger with Mozzarella",
      "description": "Two pieces of chicken (260g), a mozzarella burger patty, lettuce, pickles, and Uranus Sauce. Served with fries and Uranus Sauce.",
      "price": 7.3,
      "image": "20260603_183307_6a20493359641.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:06:24"
    },
    {
      "id": 35,
      "name": "Double Chicken Burger with Cheddar",
      "description": "2 grilled chicken , iceberg , pickels , uranus sauce, served with fries and uranus sauce",
      "price": 6.9,
      "image": "6953dbb37eca2.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:03:31"
    },
    {
      "id": 33,
      "name": "Double Beef Burger with Mozzarella",
      "description": "2 Beef patty, onion, tomato, pickles, lettuce, Uranus sauce, mozzarella sticks",
      "price": 9.1,
      "image": "6953d7d40fcb6.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 13:47:00"
    },
    {
      "id": 32,
      "name": "Black Hole",
      "description": "2 Beef patty, onion, tomato, pickles, lettuce, Uranus sauce, 4 cheddar slice",
      "price": 8.1,
      "image": "20260407_192455_69d52fd7c6ba8.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 13:45:07"
    }
  ],
  "chicken-burgers": [
    {
      "id": 875,
      "name": "classic grilled chicken breast",
      "description": "grilled chicken breast 130g,  ice berg , pickles",
      "price": 5,
      "image": "20260407_192200_69d52f285a5ba.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-05 18:12:31"
    },
    {
      "id": 919,
      "name": "Galaxy Burger",
      "description": "2 peices of chicken crispy topped in BBQ or honey musterd or buffelo  sauce,mozorella patty , ice berg , pickels , secret sauce , served with uranus sauce and fries on side",
      "price": 6.6,
      "image": "20260409_193457_69d7d531bfedb.png",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-09 12:20:31"
    },
    {
      "id": 904,
      "name": "Yuri Gagarin Escalope",
      "description": "130g escalope chicken, colslow, ketchup, pickles, served with fries and uranus sauce",
      "price": 5.7,
      "image": "20260407_191658_69d52dfa22508.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-07 16:16:58"
    },
    {
      "id": 38,
      "name": "Zinger Mix Burger",
      "description": "fried chicken breast , lettuce, pickles, Uranus sauce, mozzarella burger , cheddar sauce",
      "price": 6.9,
      "image": "20260407_192529_69d52ff9457c2.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:19:43"
    },
    {
      "id": 37,
      "name": "zinger burger",
      "description": "2 crispy chicken, lettuce, garlic, pickles, Uranus sauce",
      "price": 5.9,
      "image": "6953df241487b.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:18:12"
    },
    {
      "id": 30,
      "name": "Chicken Burger with Mozzarella",
      "description": "Chicken patty, lettuce, garlic, pickles, mozzarella sticks",
      "price": 6.1,
      "image": "20260603_212700_6a2071f46d8b3.jpeg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 13:33:10"
    },
    {
      "id": 29,
      "name": "Chicken Burger with Cheddar",
      "description": "Chicken patty, lettuce, garlic, pickles, cheddar slice",
      "price": 5.7,
      "image": "6953d3f3f2d02.jpg",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 13:30:28"
    }
  ],
  "beef-burgers": [
    {
      "id": 2569,
      "name": "Classic beef",
      "description": "130g patty, cheddar slices, tomatoes, pickles, onions, iceberg lettuce, Ouranos sauce, served with fries and Ouranos sauce",
      "price": 5.75,
      "image": "20260612_154147_6a2bfe8b9d7f8.jpeg",
      "is_new": true,
      "is_best": false,
      "created_at": "2026-06-12 12:41:47"
    },
    {
      "id": 921,
      "name": "Super Nova",
      "description": "130g beef patty , fried cheddar cheese patty , pickles, secret sauce, served with fries and uranos sauce",
      "price": 7.1,
      "image": "20260409_191228_69d7cfec10b09.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2026-04-09 12:51:40"
    },
    {
      "id": 39,
      "name": "Swiss Mushroom Burger",
      "description": "Beef patty, lettuce, pickles, tomato, mushroom sauce",
      "price": 6.8,
      "image": "20260407_192430_69d52fbe3bd41.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 14:23:00"
    },
    {
      "id": 27,
      "name": "Beef burger with mozzarella",
      "description": "Beef patty, onion, tomato, pickles, lettuce, Uranus sauce, mozzarella patty",
      "price": 6.89,
      "image": "20260407_192230_69d52f4663c23.webp",
      "is_new": false,
      "is_best": false,
      "created_at": "2025-12-30 13:20:05"
    }
  ]
};
