// Kcal's supplied protein-based sample week. Blank evening snacks were not itemised.
export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const dailyNutrition = [
  [1614, 118],
  [1522, 123],
  [1679, 111],
  [1407, 94],
  [1675, 116],
  [1529, 108],
  [1435, 123],
];
export const menuRows = [
  {
    name: "Breakfast",
    key: "breakfast",
    dishes: [
      "Chia macadamia pudding with raspberries and melon",
      "Eggs and toast with sautéed vegetables",
      "Scone with cherry jam",
      "Almond bread with red pepper hummus",
      "Egg and mushroom bowl",
      "Mango chia with fresh fruits and macadamia",
      "Mexican omelette",
    ],
  },
  {
    name: "AM snack",
    key: "am",
    dishes: [
      "Basil hummus with carrot strips and almonds",
      "Strawberry, blueberry and orange; roasted pumpkin dip with carrot sticks",
      "Mixed veggie bites, orange and grapefruit",
      "Bean dip with carrot sticks, pineapple and orange",
      "Walnuts and beetroot labneh with cucumber",
      "Cilantro hummus, papaya, mango and blueberry",
      "Melon and edamame sesame dip",
    ],
  },
  {
    name: "Lunch",
    key: "lunch",
    dishes: [
      "Minced beef with green pea potato mash and Greek meatball salad",
      "Chicken quinoa salad with pistachios; carrot, coriander and chicken soup",
      "Grilled salmon with roasted sesame sauce and creamy chicken and zucchini soup",
      "Shrimp skillet and beetroot salad",
      "Coconut shrimps and paleo jambalaya soup",
      "Caribbean fish curry and arugula fennel chicken salad",
      "Baja chicken and Moroccan detox soup",
    ],
  },
  {
    name: "PM snack",
    key: "pm",
    dishes: [
      "Fruit mix",
      "Matcha cookie",
      "Pumpkin chocolate chip cookies",
      "Cocoa almonds",
      "Pecan cheesecake",
      "Hazelnut and prune cookies",
      "Mixed berry chia pudding",
    ],
  },
  {
    name: "Dinner",
    key: "dinner",
    dishes: [
      "Italian chicken with roasted vegetables",
      "Spiced tilapia with avocado cucumber salsa and grilled vegetables",
      "Creamy butter chicken and brown rice",
      "Sesame chicken stir-fry and courgette",
      "Chicken with caramelised onion",
      "Southwest turkey patties",
      "Chipotle beef bowl and a leafy side",
    ],
  },
  {
    name: "Evening snack",
    key: "evening",
    dishes: [null, "Mixed berry chia pudding", null, null, null, null, null],
  },
  {
    name: "Hydration",
    key: "drink",
    dishes: [
      "Watermelon",
      "Elderberry",
      "Iced lemon",
      "Lychee",
      "Coconut lemon",
      "Elderberry",
      "Watermelon",
    ],
  },
];
// Ingredients below are limited to what Kcal names in a dish. Its sample file has day totals, not dish-level panels.
export const tuesdayCards = [
  {
    row: 0,
    name: "Eggs and toast with sautéed vegetables",
    image: "eggs-toast.webp",
    named: "Eggs, toast and sautéed vegetables.",
  },
  {
    row: 1,
    name: "Roasted pumpkin dip with carrot sticks",
    image: "pumpkin-dip.webp",
    named: "Pumpkin and carrot sticks.",
    side: {
      name: "Strawberry, blueberry and orange",
      image: "fresh-fruit.webp",
      named: "Strawberries, blueberries and orange.",
    },
  },
  {
    row: 2,
    name: "Chicken quinoa salad with pistachios",
    image: "chicken-quinoa.webp",
    named: "Chicken, quinoa and pistachios.",
    side: {
      name: "Carrot, coriander and chicken soup",
      image: "carrot-soup.webp",
      named: "Carrot, coriander and chicken.",
    },
  },
  { row: 3, name: "Matcha cookie", image: "matcha-cookie.webp", named: "Matcha." },
  {
    row: 4,
    name: "Spiced tilapia with avocado cucumber salsa",
    image: "tilapia.webp",
    named: "Tilapia, avocado and cucumber.",
    accompaniment: "Grilled vegetables",
  },
  {
    row: 5,
    name: "Mixed berry chia pudding",
    image: "berry-chia.webp",
    named: "Mixed berries and chia.",
  },
];
