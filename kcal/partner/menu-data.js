// Menus and full-day nutrition transcribed from Kcal’s two sample meal plans.
// Course order follows the printed menu. A null day means Kcal scheduled no delivery.
export const sampleMenus = {
  protein: [
    {
      start: "2026-11-30",
      days: [
        null,
        {
          courses: [
            ["Pumpkin, Kale and Bacon Frittata"],
            ["Almond 25 g", "Mimosa Fruit Salad"],
            ["Grilled Chilli Salmon with Veggies", "Turmeric Chicken Soup"],
            ["Classic Choco Chip Cookie"],
            ["Mediterranean Lemon Chicken"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1513.5, protein: 118.6, carbs: 76.3, fat: 85.9 },
        },
        {
          courses: [
            ["Big English Breakfast"],
            ["Basil, Melon Salad", "Cinnamon Nuts 25 g"],
            ["Coconut, Almond & Chicken Curry", "Tom Kha Gai Soup"],
            ["Kcal Sunflower Brownie"],
            ["Maple BBQ Shrimp"],
            ["Hydration - Lychee"],
          ],
          nutrition: { kcal: 1637, protein: 135.4, carbs: 95.7, fat: 83.4 },
        },
        {
          courses: [
            ["Apple Raisin Cinnamon Muffin with Fruits"],
            ["Mix Nut 25 g", "Peach, Orange and Strawberry"],
            ["Chargrilled Fish with Quinoa", "Beetroot Salad"],
            ["Apple and Blueberry Compote"],
            ["Chicken Tinga with Green Beans"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1422, protein: 104.9, carbs: 108.6, fat: 68 },
        },
        {
          courses: [
            ["Scrambled Egg with Almond Toast"],
            ["Muhammara with Carrots", "Melon 100 g"],
            ["South Asian Grilled Fish", "Lentil Soup"],
            ["Pumpkin Chocolate Chip Cookies"],
            ["BBQ Chicken Breast with Baked Sweet Potato"],
            ["Hydration - Iced Lemon"],
          ],
          nutrition: { kcal: 1459, protein: 100.7, carbs: 122.3, fat: 69.3 },
        },
        {
          courses: [
            ["Vanilla Pancakes with Peach Sauce"],
            ["Cauliflower Popcorn", "Cocoa Almond 25 g"],
            ["Grilled Cajun Chicken with Vegetables", "Mexican Shredded Beef Salad"],
            ["Sweet Potato Avocado Muffin"],
            ["Meat Balls with Curcuma Sauce", "Cauliflower Rice"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1546.2, protein: 125.4, carbs: 99, fat: 77.5 },
        },
        {
          courses: [
            ["Omelette with Spinach & Tomato"],
            ["Walnut 25 g", "Watermelon, Peach and Blueberry"],
            ["Grilled Chilli Salmon with Veggies", "Asian Chicken Salad"],
            ["Sweet Potato Avocado Muffin"],
            ["Herb Beef Italiano"],
            ["Hydration - Coconut Lemon"],
          ],
          nutrition: { kcal: 1548.2, protein: 124.7, carbs: 81.9, fat: 83.2 },
        },
      ],
    },
    {
      start: "2026-12-07",
      days: [
        {
          courses: [
            ["Chia Macadamia Pudding with Raspberries & Melon"],
            ["Basil Hummus with carrot Strips", "Almond 25 g"],
            ["Minced Beef with Green Pea Potato Mash", "Greek Meatball Salad"],
            ["Fruit Mix"],
            ["Italian Chicken with Roasted Veggies"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1613.5, protein: 118.3, carbs: 111.6, fat: 82.1 },
        },
        {
          courses: [
            ["Eggs and Toast with Sauteed Veggies"],
            ["Strawberry, Blueberry and Orange", "Roasted Pumpkin Dip with Carrot Sticks"],
            ["Carrot, Coriander and Chicken Soup", "Chicken Quinoa Salad with Pistachios"],
            ["Matcha Cookie"],
            ["Spiced Tilapia with Avo Cucumber Salsa", "Grilled Vegetables"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1522, protein: 123, carbs: 95.7, fat: 77.1 },
        },
        {
          courses: [
            ["Scone with Cherry Jam"],
            ["Mix Veggie Bites", "Orange and Grapefruit"],
            ["Grilled Salmon with Roasted Sesame Sauce", "Creamy Chicken & Zucchini Soup"],
            ["Pumpkin Chocolate Chip Cookies"],
            ["Creamy Butter Chicken", "Brown Rice"],
            ["Hydration - Iced Lemon"],
          ],
          nutrition: { kcal: 1679, protein: 110.7, carbs: 125.3, fat: 87.6 },
        },
        {
          courses: [
            ["Almond Bread with Red Pepper Hummus"],
            ["Bean Dip with Carrot Sticks", "Pineapple, Orange and Blueberry"],
            ["Shrimp Skillet", "Beetroot Salad"],
            ["Cocoa Almond 25 g"],
            ["Sesame Chicken Stir-Fry", "Courgette Zucchini"],
            ["Hydration - Lychee"],
          ],
          nutrition: { kcal: 1407, protein: 93.6, carbs: 90.2, fat: 77.1 },
        },
        {
          courses: [
            ["Breakfast Egg and Mushroom Bowl"],
            ["Walnut 25 g", "Beetroot Labneh with Cucumber"],
            ["Coconut Shrimps", "Paleo Jambalaya Soup"],
            ["Pecan Cheesecake"],
            ["Chicken with Caramelized Onion"],
            ["Hydration - Coconut Lemon"],
          ],
          nutrition: { kcal: 1674.5, protein: 116.4, carbs: 91.4, fat: 96.3 },
        },
        {
          courses: [
            ["Mango Chia with Fresh Fruits and Macadamia"],
            ["Cilantro Hummus with Carrot Strips", "Papaya, Mango and Blueberry"],
            ["Caribbean Fish Curry", "Arugula Fennel Chicken Salad"],
            ["Hazelnut and Prune Cookies"],
            ["Southwest Turkey Patties"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1529, protein: 107.8, carbs: 125, fat: 70.8 },
        },
        {
          courses: [
            ["Mexican Omelette"],
            ["Melon 100 g", "Edamame Sesame Dip With Cucumbers"],
            ["Baja Chicken", "Moroccan Detox Soup"],
            ["Mix Berry Chia Pudding"],
            ["Chipotle Beef Bowl", "Leafy Side"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1435, protein: 122.9, carbs: 111, fat: 64.7 },
        },
      ],
    },
  ],
  mixed: [
    {
      start: "2026-12-14",
      days: [
        {
          courses: [
            ["Chia Pudding with Fruits and Honey Pecan"],
            ["Pumpkin Spice Nut Bag", "Watermelon"],
            ["Chicken Quinoa Salad with Pistachios", "Shrimp Tajine"],
            ["Peanut Butter Blondie"],
            ["Veggie Stew Bahraini Style"],
            ["Hydration - Coconut Lemon"],
          ],
          nutrition: { kcal: 1630, protein: 91.2, carbs: 118.7, fat: 95.9 },
        },
        {
          courses: [
            ["Apple Raisin Cinnamon Muffin with Fruits"],
            ["Roasted Red Capsicum Walnut Dip with Carrot Sticks", "Orange and Grapefruit"],
            ["Shrimp and Mango Salad", "Power Soup"],
            ["Kcal Sunflower Brownie"],
            ["Caribbean Style Chicken", "Roasted Veggies"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1421.9, protein: 90, carbs: 147.9, fat: 60.3 },
        },
        {
          courses: [
            ["Fruity Avo-Chia Pot"],
            ["Almond 25 g", "Muhammara with Carrots"],
            ["Coconut, Almond & Chicken Curry", "Creamy Zucchini Soup"],
            ["Chocolate Cinnamon Prune Truffle"],
            ["Sumac Salmon with Green Veggies"],
            ["Hydration - Iced Lemon"],
          ],
          nutrition: { kcal: 1450.6, protein: 93.2, carbs: 87.1, fat: 86.3 },
        },
        {
          courses: [
            ["Big English Breakfast"],
            ["Mix Nut 50 g", "Papaya, Strawberry and Orange"],
            ["Beetroot Salad", "Herb Beef Italiano"],
            ["Chocolate Chip Cookie"],
            ["Sautéed Shrimps with Onions and Tomatoes"],
            ["Hydration - Lychee"],
          ],
          nutrition: { kcal: 1645.4, protein: 105, carbs: 95.6, fat: 96 },
        },
        {
          courses: [
            ["Vanilla Scone with Raspberry Jam"],
            ["Pumpkin Chocolate Chip Cookies", "Mix Nut 25 g"],
            ["Artichoke and Olive Hummus Bowl", "Creamy Zucchini Soup"],
            ["Watermelon, Peach and Blueberry"],
            ["Thai Lime Garlic Fish", "Carrot and Pea Cauliflower Pilaf"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1457.1, protein: 69, carbs: 136.3, fat: 78 },
        },
        {
          courses: [
            ["Big English Breakfast (no eggs)"],
            ["Walnut 25 g", "Papaya, Melon and Orange"],
            ["Picadillo Beef with Guajillo Salsa", "Jerk Chicken Soup"],
            ["Sweet Potato Avocado Muffin"],
            ["Hawaiian BBQ Tofu Bowl"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1585.5, protein: 95.7, carbs: 156.2, fat: 72.1 },
        },
        {
          courses: [
            ["Mango Raspberry Chia Pudding"],
            ["Edamame Sesame Dip With Cucumbers", "Basil, Melon Salad"],
            ["Chicken Tinga with Green Beans", "Beetroot Salad"],
            ["Cinnamon Nuts 50 g"],
            ["Vegetarian Paella"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1429, protein: 80.6, carbs: 114.2, fat: 76 },
        },
      ],
    },
    {
      start: "2026-12-21",
      days: [
        {
          courses: [
            ["Big English Breakfast"],
            ["Mix Nut 25 g", "Watermelon, Papaya and Mango"],
            ["Chipotle Spiced Chicken with Roasted Mushrooms & Bean", "Chicken Caldo Soup"],
            ["Baked Sesame Beef Bites"],
            ["Eggplant Caponata with Minced Beef", "Cauliflower Rice"],
            ["Hydration - Coconut Lemon"],
          ],
          nutrition: { kcal: 1469.2, protein: 125.2, carbs: 107.9, fat: 66.5 },
        },
        {
          courses: [
            ["Chia Macadamia Pudding with Mango & Plum"],
            ["Peach, Melon and Mango", "Cinnamon Nuts 25 g"],
            ["Beef Tenderloin with Mixed Vegetables", "Beetroot Mint and Spring Onion Salad"],
            ["Walnut Apple-Banana Soft Cookie"],
            ["Shish Taouk with Veggies"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1745.3, protein: 100.9, carbs: 148.1, fat: 89.9 },
        },
        {
          courses: [
            ["Big English Breakfast (no bacon)"],
            ["Almond 25 g", "Pomegranate, Grapes and Melon"],
            ["Veggie Chili Bowl", "Lentil Tomato Soup"],
            ["Ginger Pineapple Biscuits"],
            ["Sumac Salmon with Green Veggies"],
            ["Hydration - Iced Lemon"],
          ],
          nutrition: { kcal: 1477.7, protein: 85.8, carbs: 137, fat: 65.5 },
        },
        {
          courses: [
            ["Blueberry Avocado Pancake"],
            ["Strawberry, Blueberry and Orange", "Hummus with Carrot Stick"],
            ["Thai Shrimp & Noodle Soup", "Chopped Chicken & Tomato Salad"],
            ["Choco Chia Seed Pudding"],
            ["Chickpea & Sweet Potato Curry", "Brown Rice"],
            ["Hydration - Lychee"],
          ],
          nutrition: { kcal: 1592, protein: 79.4, carbs: 167.8, fat: 72.5 },
        },
        {
          courses: [
            ["Big English Breakfast (egg white omelette)"],
            ["Basil Hummus with carrot Strips", "Basil, Melon Salad"],
            ["Bean Tuna Salad", "Mediterranean Lemon Chicken"],
            ["Walnut 25 g"],
            ["Holiday Vegan Pie"],
            ["Hydration - Coconut Lemon"],
          ],
          nutrition: { kcal: 1557.5, protein: 115.1, carbs: 128.1, fat: 70.9 },
        },
        {
          courses: [
            ["Big English Breakfast (egg white omelette)"],
            ["Cocoa Almond 25 g", "Peach, Strawberry and Blueberry"],
            ["Chicken Strips with Chipotle sauce", "Lentil Soup"],
            ["Almond Treats"],
            ["Turkey Shepherds Pie", "Sweet Baked Potato"],
            ["Hydration - Elderberry"],
          ],
          nutrition: { kcal: 1509, protein: 115.8, carbs: 149.6, fat: 55.6 },
        },
        {
          courses: [
            ["Fruity Avo-Chia Pot"],
            ["Kcal Brownie", "Watermelon"],
            ["Truffle Wild Rice Soup (Chicken)", "Italian Chicken and Baked Sweet Potato"],
            ["Cinnamon Nuts 50 g"],
            ["Roasted Eggplant Matbucha"],
            ["Hydration - Watermelon"],
          ],
          nutrition: { kcal: 1495.1, protein: 82.1, carbs: 140.5, fat: 74.9 },
        },
      ],
    },
  ],
};
