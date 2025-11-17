import { FoodItem } from "@shared/schema";

export const foodDatabase: FoodItem[] = [
  // Fruits
  { id: "1", name: "Banana", calories: 89, protein: 1.1, carbs: 23, fats: 0.3, fiber: 2.6, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "2", name: "Apple", calories: 52, protein: 0.3, carbs: 14, fats: 0.2, fiber: 2.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "3", name: "Orange", calories: 47, protein: 0.9, carbs: 12, fats: 0.1, fiber: 2.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "4", name: "Strawberries", calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3, fiber: 2, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "5", name: "Blueberries", calories: 57, protein: 0.7, carbs: 14, fats: 0.3, fiber: 2.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "6", name: "Grapes", calories: 69, protein: 0.7, carbs: 18, fats: 0.2, fiber: 0.9, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "7", name: "Watermelon", calories: 30, protein: 0.6, carbs: 8, fats: 0.2, fiber: 0.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "8", name: "Mango", calories: 60, protein: 0.8, carbs: 15, fats: 0.4, fiber: 1.6, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "9", name: "Pineapple", calories: 50, protein: 0.5, carbs: 13, fats: 0.1, fiber: 1.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "10", name: "Peach", calories: 39, protein: 0.9, carbs: 10, fats: 0.3, fiber: 1.5, servingSize: 100, servingUnit: "g", category: "Fruits" },
  
  // Vegetables
  { id: "11", name: "Broccoli", calories: 34, protein: 2.8, carbs: 7, fats: 0.4, fiber: 2.6, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "12", name: "Spinach", calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, fiber: 2.2, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "13", name: "Carrots", calories: 41, protein: 0.9, carbs: 10, fats: 0.2, fiber: 2.8, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "14", name: "Bell Pepper", calories: 31, protein: 1, carbs: 6, fats: 0.3, fiber: 2.1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "15", name: "Tomato", calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "16", name: "Cucumber", calories: 16, protein: 0.7, carbs: 3.6, fats: 0.1, fiber: 0.5, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "17", name: "Cauliflower", calories: 25, protein: 1.9, carbs: 5, fats: 0.3, fiber: 2, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "18", name: "Kale", calories: 35, protein: 2.9, carbs: 4.4, fats: 1.5, fiber: 4.1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "19", name: "Sweet Potato", calories: 86, protein: 1.6, carbs: 20, fats: 0.1, fiber: 3, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "20", name: "Asparagus", calories: 20, protein: 2.2, carbs: 3.9, fats: 0.1, fiber: 2.1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  
  // Proteins - Meat
  { id: "21", name: "Chicken Breast", calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "22", name: "Turkey Breast", calories: 135, protein: 30, carbs: 0, fats: 0.7, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "23", name: "Lean Ground Beef (90%)", calories: 176, protein: 20, carbs: 0, fats: 10, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "24", name: "Pork Tenderloin", calories: 143, protein: 26, carbs: 0, fats: 3.5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "25", name: "Lean Steak", calories: 201, protein: 26, carbs: 0, fats: 10, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  
  // Proteins - Fish & Seafood
  { id: "26", name: "Salmon", calories: 208, protein: 20, carbs: 0, fats: 13, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "27", name: "Tuna", calories: 132, protein: 28, carbs: 0, fats: 1.3, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "28", name: "Cod", calories: 82, protein: 18, carbs: 0, fats: 0.7, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "29", name: "Shrimp", calories: 99, protein: 24, carbs: 0.2, fats: 0.3, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "30", name: "Tilapia", calories: 96, protein: 20, carbs: 0, fats: 1.7, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  
  // Dairy & Eggs
  { id: "31", name: "Greek Yogurt (Non-fat)", calories: 59, protein: 10, carbs: 3.6, fats: 0.4, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "32", name: "Greek Yogurt (Whole)", calories: 97, protein: 9, carbs: 3.9, fats: 5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "33", name: "Cottage Cheese (Low-fat)", calories: 72, protein: 12, carbs: 4.3, fats: 1, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "34", name: "Cheddar Cheese", calories: 403, protein: 25, carbs: 1.3, fats: 33, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "35", name: "Mozzarella Cheese", calories: 280, protein: 28, carbs: 3.1, fats: 17, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "36", name: "Whole Milk", calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3, fiber: 0, servingSize: 100, servingUnit: "ml", category: "Dairy" },
  { id: "37", name: "Skim Milk", calories: 34, protein: 3.4, carbs: 5, fats: 0.1, fiber: 0, servingSize: 100, servingUnit: "ml", category: "Dairy" },
  { id: "38", name: "Egg (Large)", calories: 155, protein: 13, carbs: 1.1, fats: 11, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "39", name: "Egg Whites", calories: 52, protein: 11, carbs: 0.7, fats: 0.2, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  
  // Grains & Carbs
  { id: "40", name: "Brown Rice (Cooked)", calories: 112, protein: 2.6, carbs: 24, fats: 0.9, fiber: 1.8, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "41", name: "White Rice (Cooked)", calories: 130, protein: 2.7, carbs: 28, fats: 0.3, fiber: 0.4, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "42", name: "Quinoa (Cooked)", calories: 120, protein: 4.4, carbs: 21, fats: 1.9, fiber: 2.8, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "43", name: "Oats (Dry)", calories: 389, protein: 17, carbs: 66, fats: 6.9, fiber: 11, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "44", name: "Oatmeal (Cooked)", calories: 71, protein: 2.5, carbs: 12, fats: 1.4, fiber: 1.7, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "45", name: "Whole Wheat Bread", calories: 247, protein: 13, carbs: 41, fats: 3.4, fiber: 6.8, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "46", name: "White Bread", calories: 265, protein: 9, carbs: 49, fats: 3.2, fiber: 2.7, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "47", name: "Pasta (Cooked)", calories: 131, protein: 5, carbs: 25, fats: 1.1, fiber: 1.8, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "48", name: "Whole Wheat Pasta (Cooked)", calories: 124, protein: 5.3, carbs: 26, fats: 0.5, fiber: 3.9, servingSize: 100, servingUnit: "g", category: "Grains" },
  
  // Nuts & Seeds
  { id: "49", name: "Almonds", calories: 579, protein: 21, carbs: 22, fats: 50, fiber: 13, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "50", name: "Walnuts", calories: 654, protein: 15, carbs: 14, fats: 65, fiber: 6.7, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "51", name: "Cashews", calories: 553, protein: 18, carbs: 30, fats: 44, fiber: 3.3, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "52", name: "Peanuts", calories: 567, protein: 26, carbs: 16, fats: 49, fiber: 8.5, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "53", name: "Peanut Butter", calories: 588, protein: 25, carbs: 20, fats: 50, fiber: 6, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "54", name: "Almond Butter", calories: 614, protein: 21, carbs: 19, fats: 56, fiber: 10, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "55", name: "Chia Seeds", calories: 486, protein: 17, carbs: 42, fats: 31, fiber: 34, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "56", name: "Flaxseeds", calories: 534, protein: 18, carbs: 29, fats: 42, fiber: 27, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "57", name: "Sunflower Seeds", calories: 584, protein: 21, carbs: 20, fats: 51, fiber: 8.6, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  { id: "58", name: "Pumpkin Seeds", calories: 559, protein: 30, carbs: 11, fats: 49, fiber: 6, servingSize: 100, servingUnit: "g", category: "Nuts & Seeds" },
  
  // Legumes
  { id: "59", name: "Lentils (Cooked)", calories: 116, protein: 9, carbs: 20, fats: 0.4, fiber: 7.9, servingSize: 100, servingUnit: "g", category: "Legumes" },
  { id: "60", name: "Chickpeas (Cooked)", calories: 164, protein: 8.9, carbs: 27, fats: 2.6, fiber: 7.6, servingSize: 100, servingUnit: "g", category: "Legumes" },
  { id: "61", name: "Black Beans (Cooked)", calories: 132, protein: 8.9, carbs: 24, fats: 0.5, fiber: 8.7, servingSize: 100, servingUnit: "g", category: "Legumes" },
  { id: "62", name: "Kidney Beans (Cooked)", calories: 127, protein: 8.7, carbs: 23, fats: 0.5, fiber: 6.4, servingSize: 100, servingUnit: "g", category: "Legumes" },
  { id: "63", name: "Soybeans (Cooked)", calories: 173, protein: 17, carbs: 10, fats: 9, fiber: 6, servingSize: 100, servingUnit: "g", category: "Legumes" },
  { id: "64", name: "Tofu (Firm)", calories: 144, protein: 17, carbs: 3.5, fats: 9, fiber: 2.3, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "65", name: "Edamame", calories: 121, protein: 11, carbs: 10, fats: 5, fiber: 5, servingSize: 100, servingUnit: "g", category: "Legumes" },
  
  // Protein Supplements
  { id: "66", name: "Whey Protein Powder", calories: 412, protein: 82, carbs: 8, fats: 4, fiber: 0, servingSize: 100, servingUnit: "g", category: "Supplements" },
  { id: "67", name: "Casein Protein Powder", calories: 370, protein: 76, carbs: 10, fats: 1.5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Supplements" },
  { id: "68", name: "Pea Protein Powder", calories: 400, protein: 80, carbs: 7, fats: 7, fiber: 6, servingSize: 100, servingUnit: "g", category: "Supplements" },
  
  // Snacks & Prepared Foods
  { id: "69", name: "Granola", calories: 471, protein: 10, carbs: 61, fats: 20, fiber: 7.5, servingSize: 100, servingUnit: "g", category: "Snacks" },
  { id: "70", name: "Protein Bar (Average)", calories: 350, protein: 20, carbs: 40, fats: 10, fiber: 5, servingSize: 100, servingUnit: "g", category: "Snacks" },
  { id: "71", name: "Dark Chocolate (70%)", calories: 598, protein: 7.8, carbs: 46, fats: 43, fiber: 11, servingSize: 100, servingUnit: "g", category: "Snacks" },
  { id: "72", name: "Honey", calories: 304, protein: 0.3, carbs: 82, fats: 0, fiber: 0.2, servingSize: 100, servingUnit: "g", category: "Condiments" },
  { id: "73", name: "Hummus", calories: 177, protein: 8, carbs: 14, fats: 10, fiber: 6, servingSize: 100, servingUnit: "g", category: "Condiments" },
  
  // Indian Foods
  { id: "74", name: "Paneer (Indian Cottage Cheese)", calories: 321, protein: 18, carbs: 1.2, fats: 27, fiber: 0, servingSize: 100, servingUnit: "g", category: "Dairy" },
  { id: "75", name: "Dal (Lentil Curry)", calories: 105, protein: 7, carbs: 18, fats: 0.5, fiber: 6, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "76", name: "Chapati (Whole Wheat)", calories: 297, protein: 11, carbs: 51, fats: 4, fiber: 7.2, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "77", name: "Naan Bread", calories: 262, protein: 8.7, carbs: 45, fats: 5.1, fiber: 2.3, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "78", name: "Basmati Rice (Cooked)", calories: 121, protein: 3, carbs: 25, fats: 0.4, fiber: 0.4, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "79", name: "Chicken Tikka (Grilled)", calories: 148, protein: 26, carbs: 2, fats: 3.5, fiber: 0.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "80", name: "Palak Paneer", calories: 165, protein: 8, carbs: 6, fats: 12, fiber: 2.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "81", name: "Chole (Chickpea Curry)", calories: 145, protein: 7, carbs: 22, fats: 3, fiber: 6.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "82", name: "Samosa", calories: 262, protein: 5.9, carbs: 29, fats: 13, fiber: 3.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "83", name: "Idli (Steamed Rice Cake)", calories: 58, protein: 2, carbs: 12, fats: 0.1, fiber: 0.8, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "84", name: "Dosa (Fermented Crepe)", calories: 168, protein: 3.9, carbs: 28, fats: 4, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "85", name: "Poha (Flattened Rice)", calories: 130, protein: 2.6, carbs: 27, fats: 0.5, fiber: 1.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "86", name: "Upma (Semolina)", calories: 90, protein: 2.5, carbs: 17, fats: 1.5, fiber: 1.1, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "87", name: "Raita (Yogurt Salad)", calories: 52, protein: 3, carbs: 5, fats: 2, fiber: 0.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "88", name: "Rajma (Kidney Bean Curry)", calories: 120, protein: 7, carbs: 21, fats: 0.6, fiber: 7, servingSize: 100, servingUnit: "g", category: "Indian" },
  
  // More Vegetables
  { id: "89", name: "Mushrooms", calories: 22, protein: 3.1, carbs: 3.3, fats: 0.3, fiber: 1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "90", name: "Zucchini", calories: 17, protein: 1.2, carbs: 3.1, fats: 0.3, fiber: 1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "91", name: "Eggplant", calories: 25, protein: 1, carbs: 6, fats: 0.2, fiber: 3, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "92", name: "Brussels Sprouts", calories: 43, protein: 3.4, carbs: 9, fats: 0.3, fiber: 3.8, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "93", name: "Green Beans", calories: 31, protein: 1.8, carbs: 7, fats: 0.2, fiber: 2.7, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "94", name: "Peas", calories: 81, protein: 5.4, carbs: 14, fats: 0.4, fiber: 5.7, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "95", name: "Corn", calories: 86, protein: 3.3, carbs: 19, fats: 1.4, fiber: 2.4, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "96", name: "Cabbage", calories: 25, protein: 1.3, carbs: 5.8, fats: 0.1, fiber: 2.5, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "97", name: "Lettuce (Romaine)", calories: 17, protein: 1.2, carbs: 3.3, fats: 0.3, fiber: 2.1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "98", name: "Onion", calories: 40, protein: 1.1, carbs: 9.3, fats: 0.1, fiber: 1.7, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "99", name: "Garlic", calories: 149, protein: 6.4, carbs: 33, fats: 0.5, fiber: 2.1, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  { id: "100", name: "Potato (Baked)", calories: 93, protein: 2.5, carbs: 21, fats: 0.1, fiber: 2.2, servingSize: 100, servingUnit: "g", category: "Vegetables" },
  
  // More Fruits
  { id: "101", name: "Kiwi", calories: 61, protein: 1.1, carbs: 15, fats: 0.5, fiber: 3, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "102", name: "Pear", calories: 57, protein: 0.4, carbs: 15, fats: 0.1, fiber: 3.1, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "103", name: "Cherries", calories: 50, protein: 1, carbs: 12, fats: 0.3, fiber: 1.6, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "104", name: "Plum", calories: 46, protein: 0.7, carbs: 11, fats: 0.3, fiber: 1.4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "105", name: "Pomegranate", calories: 83, protein: 1.7, carbs: 19, fats: 1.2, fiber: 4, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "106", name: "Papaya", calories: 43, protein: 0.5, carbs: 11, fats: 0.3, fiber: 1.7, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "107", name: "Cantaloupe", calories: 34, protein: 0.8, carbs: 8.2, fats: 0.2, fiber: 0.9, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "108", name: "Raspberries", calories: 52, protein: 1.2, carbs: 12, fats: 0.7, fiber: 6.5, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "109", name: "Blackberries", calories: 43, protein: 1.4, carbs: 10, fats: 0.5, fiber: 5.3, servingSize: 100, servingUnit: "g", category: "Fruits" },
  { id: "110", name: "Avocado", calories: 160, protein: 2, carbs: 8.5, fats: 15, fiber: 6.7, servingSize: 100, servingUnit: "g", category: "Fruits" },
  
  // Beverages
  { id: "111", name: "Orange Juice", calories: 45, protein: 0.7, carbs: 10, fats: 0.2, fiber: 0.2, servingSize: 100, servingUnit: "ml", category: "Beverages" },
  { id: "112", name: "Apple Juice", calories: 46, protein: 0.1, carbs: 11, fats: 0.1, fiber: 0.2, servingSize: 100, servingUnit: "ml", category: "Beverages" },
  { id: "113", name: "Coconut Water", calories: 19, protein: 0.7, carbs: 3.7, fats: 0.2, fiber: 1.1, servingSize: 100, servingUnit: "ml", category: "Beverages" },
  { id: "114", name: "Almond Milk (Unsweetened)", calories: 17, protein: 0.6, carbs: 0.6, fats: 1.1, fiber: 0.4, servingSize: 100, servingUnit: "ml", category: "Beverages" },
  { id: "115", name: "Soy Milk", calories: 33, protein: 2.9, carbs: 1.7, fats: 1.6, fiber: 0.6, servingSize: 100, servingUnit: "ml", category: "Beverages" },
  
  // Fats & Oils
  { id: "116", name: "Olive Oil", calories: 884, protein: 0, carbs: 0, fats: 100, fiber: 0, servingSize: 100, servingUnit: "ml", category: "Fats & Oils" },
  { id: "117", name: "Coconut Oil", calories: 862, protein: 0, carbs: 0, fats: 100, fiber: 0, servingSize: 100, servingUnit: "ml", category: "Fats & Oils" },
  { id: "118", name: "Butter", calories: 717, protein: 0.9, carbs: 0.1, fats: 81, fiber: 0, servingSize: 100, servingUnit: "g", category: "Fats & Oils" },
  { id: "119", name: "Ghee (Clarified Butter)", calories: 900, protein: 0, carbs: 0, fats: 100, fiber: 0, servingSize: 100, servingUnit: "g", category: "Fats & Oils" },
  { id: "120", name: "Avocado Oil", calories: 884, protein: 0, carbs: 0, fats: 100, fiber: 0, servingSize: 100, servingUnit: "ml", category: "Fats & Oils" },
  
  // More Proteins
  { id: "121", name: "Lamb", calories: 258, protein: 25, carbs: 0, fats: 17, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "122", name: "Duck", calories: 337, protein: 19, carbs: 0, fats: 28, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "123", name: "Venison", calories: 158, protein: 30, carbs: 0, fats: 3.2, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "124", name: "Bacon", calories: 541, protein: 37, carbs: 1.4, fats: 42, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "125", name: "Sausage (Pork)", calories: 301, protein: 12, carbs: 4, fats: 27, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "126", name: "Ham", calories: 145, protein: 21, carbs: 1.5, fats: 6, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  
  // More Seafood
  { id: "127", name: "Sardines", calories: 208, protein: 25, carbs: 0, fats: 11, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "128", name: "Mackerel", calories: 305, protein: 19, carbs: 0, fats: 25, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "129", name: "Halibut", calories: 111, protein: 23, carbs: 0, fats: 1.6, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "130", name: "Catfish", calories: 105, protein: 18, carbs: 0, fats: 3.2, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "131", name: "Crab", calories: 97, protein: 20, carbs: 0, fats: 1.5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "132", name: "Lobster", calories: 89, protein: 19, carbs: 0, fats: 0.9, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "133", name: "Scallops", calories: 69, protein: 12, carbs: 3.2, fats: 0.5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "134", name: "Mussels", calories: 86, protein: 12, carbs: 3.7, fats: 2.2, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  { id: "135", name: "Oysters", calories: 68, protein: 7, carbs: 3.9, fats: 2.5, fiber: 0, servingSize: 100, servingUnit: "g", category: "Protein" },
  
  // Breads & Baked Goods
  { id: "136", name: "Sourdough Bread", calories: 289, protein: 11, carbs: 56, fats: 1.5, fiber: 2.7, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "137", name: "Rye Bread", calories: 259, protein: 8.5, carbs: 48, fats: 3.3, fiber: 5.8, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "138", name: "Bagel", calories: 275, protein: 11, carbs: 53, fats: 1.7, fiber: 2.3, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "139", name: "English Muffin", calories: 234, protein: 8, carbs: 46, fats: 2, fiber: 3, servingSize: 100, servingUnit: "g", category: "Grains" },
  { id: "140", name: "Pita Bread", calories: 275, protein: 9.1, carbs: 55, fats: 1.2, fiber: 2.2, servingSize: 100, servingUnit: "g", category: "Grains" },
  
  // Breakfast Foods
  { id: "141", name: "Pancakes", calories: 227, protein: 6.4, carbs: 28, fats: 10, fiber: 1.5, servingSize: 100, servingUnit: "g", category: "Breakfast" },
  { id: "142", name: "Waffles", calories: 291, protein: 7.9, carbs: 33, fats: 14, fiber: 1.7, servingSize: 100, servingUnit: "g", category: "Breakfast" },
  { id: "143", name: "French Toast", calories: 166, protein: 7.3, carbs: 19, fats: 6.7, fiber: 1, servingSize: 100, servingUnit: "g", category: "Breakfast" },
  { id: "144", name: "Cereal (Corn Flakes)", calories: 357, protein: 7.5, carbs: 84, fats: 0.4, fiber: 3.3, servingSize: 100, servingUnit: "g", category: "Breakfast" },
  { id: "145", name: "Cereal (Bran Flakes)", calories: 321, protein: 13, carbs: 64, fats: 2.8, fiber: 18, servingSize: 100, servingUnit: "g", category: "Breakfast" },
  
  // Condiments & Sauces
  { id: "146", name: "Ketchup", calories: 101, protein: 1, carbs: 27, fats: 0.1, fiber: 0.3, servingSize: 100, servingUnit: "g", category: "Condiments" },
  { id: "147", name: "Mustard", calories: 66, protein: 4, carbs: 6, fats: 3.3, fiber: 3.3, servingSize: 100, servingUnit: "g", category: "Condiments" },
  { id: "148", name: "Mayonnaise", calories: 680, protein: 1, carbs: 0.6, fats: 75, fiber: 0, servingSize: 100, servingUnit: "g", category: "Condiments" },
  { id: "149", name: "Soy Sauce", calories: 60, protein: 6, carbs: 5.6, fats: 0.1, fiber: 0.8, servingSize: 100, servingUnit: "ml", category: "Condiments" },
  { id: "150", name: "Hot Sauce", calories: 21, protein: 1.3, carbs: 4, fats: 0.6, fiber: 1.5, servingSize: 100, servingUnit: "ml", category: "Condiments" },
  
  // More Indian Foods
  { id: "151", name: "Aloo Gobi (Potato Cauliflower)", calories: 95, protein: 2.3, carbs: 15, fats: 2.5, fiber: 3, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "152", name: "Baingan Bharta (Eggplant)", calories: 78, protein: 1.5, carbs: 9, fats: 4, fiber: 3.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "153", name: "Tandoori Chicken", calories: 130, protein: 24, carbs: 0.5, fats: 3, fiber: 0.2, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "154", name: "Butter Chicken", calories: 176, protein: 12, carbs: 6, fats: 12, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "155", name: "Biryani (Chicken)", calories: 158, protein: 8, carbs: 22, fats: 4, fiber: 1, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "156", name: "Saag (Spinach Curry)", calories: 68, protein: 3.5, carbs: 6, fats: 3.5, fiber: 2.8, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "157", name: "Aloo Paratha", calories: 260, protein: 6, carbs: 38, fats: 9, fiber: 3.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "158", name: "Pakora (Mixed Vegetable)", calories: 260, protein: 5, carbs: 28, fats: 14, fiber: 3.2, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "159", name: "Khichdi (Rice Lentil)", calories: 105, protein: 4, carbs: 20, fats: 0.6, fiber: 2.5, servingSize: 100, servingUnit: "g", category: "Indian" },
  { id: "160", name: "Masala Dosa", calories: 150, protein: 4, carbs: 25, fats: 3.5, fiber: 1.8, servingSize: 100, servingUnit: "g", category: "Indian" },
  
  // Frozen & Convenience Foods
  { id: "161", name: "Pizza (Cheese)", calories: 266, protein: 11, carbs: 33, fats: 10, fiber: 2.3, servingSize: 100, servingUnit: "g", category: "Convenience" },
  { id: "162", name: "Burrito (Bean & Cheese)", calories: 189, protein: 7.5, carbs: 27, fats: 5.5, fiber: 4.2, servingSize: 100, servingUnit: "g", category: "Convenience" },
  { id: "163", name: "Chicken Nuggets", calories: 296, protein: 15, carbs: 18, fats: 18, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Convenience" },
  { id: "164", name: "Fish Sticks", calories: 218, protein: 12, carbs: 19, fats: 10, fiber: 1, servingSize: 100, servingUnit: "g", category: "Convenience" },
  
  // Asian Foods
  { id: "165", name: "Sushi (California Roll)", calories: 129, protein: 3.8, carbs: 24, fats: 1.5, fiber: 1.8, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "166", name: "Sushi (Salmon)", calories: 142, protein: 7.5, carbs: 20, fats: 3.5, fiber: 0.8, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "167", name: "Fried Rice", calories: 163, protein: 3.7, carbs: 26, fats: 4.8, fiber: 1, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "168", name: "Lo Mein", calories: 122, protein: 4.2, carbs: 20, fats: 2.9, fiber: 1.5, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "169", name: "Pad Thai", calories: 155, protein: 5.3, carbs: 22, fats: 5, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "170", name: "Spring Rolls (Fried)", calories: 218, protein: 5, carbs: 24, fats: 11, fiber: 2, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "171", name: "Miso Soup", calories: 40, protein: 2.2, carbs: 5.4, fats: 1.2, fiber: 0.7, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "172", name: "Ramen Noodles", calories: 436, protein: 10, carbs: 62, fats: 16, fiber: 2.5, servingSize: 100, servingUnit: "g", category: "Asian" },
  { id: "173", name: "Pho (Vietnamese Soup)", calories: 35, protein: 1.8, carbs: 5.5, fats: 0.8, fiber: 0.5, servingSize: 100, servingUnit: "ml", category: "Asian" },
  { id: "174", name: "Kimchi", calories: 15, protein: 1.1, carbs: 2.4, fats: 0.5, fiber: 1.6, servingSize: 100, servingUnit: "g", category: "Asian" },
  
  // Mexican/Latin Foods
  { id: "175", name: "Tortilla (Corn)", calories: 218, protein: 5.7, carbs: 46, fats: 2.8, fiber: 6.3, servingSize: 100, servingUnit: "g", category: "Mexican" },
  { id: "176", name: "Tortilla (Flour)", calories: 312, protein: 8.2, carbs: 50, fats: 8, fiber: 3, servingSize: 100, servingUnit: "g", category: "Mexican" },
  { id: "177", name: "Refried Beans", calories: 92, protein: 5.5, carbs: 15, fats: 0.9, fiber: 5.4, servingSize: 100, servingUnit: "g", category: "Mexican" },
  { id: "178", name: "Guacamole", calories: 150, protein: 1.9, carbs: 8.6, fats: 14, fiber: 6.4, servingSize: 100, servingUnit: "g", category: "Mexican" },
  { id: "179", name: "Salsa", calories: 36, protein: 1.5, carbs: 7.9, fats: 0.2, fiber: 1.7, servingSize: 100, servingUnit: "g", category: "Mexican" },
  { id: "180", name: "Queso (Cheese Dip)", calories: 226, protein: 7.8, carbs: 4.7, fats: 20, fiber: 0.5, servingSize: 100, servingUnit: "g", category: "Mexican" },
  
  // Mediterranean Foods
  { id: "181", name: "Falafel", calories: 333, protein: 13, carbs: 32, fats: 18, fiber: 4.9, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "182", name: "Tzatziki", calories: 58, protein: 3.9, carbs: 4.3, fats: 3.1, fiber: 0.3, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "183", name: "Tabbouleh", calories: 85, protein: 2.8, carbs: 11, fats: 3.5, fiber: 3.7, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "184", name: "Baba Ganoush", calories: 122, protein: 2.6, carbs: 8, fats: 9, fiber: 4.2, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "185", name: "Couscous (Cooked)", calories: 112, protein: 3.8, carbs: 23, fats: 0.2, fiber: 1.4, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "186", name: "Dolma (Stuffed Grape Leaves)", calories: 106, protein: 2.7, carbs: 12, fats: 5.5, fiber: 2.5, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "187", name: "Spanakopita (Spinach Pie)", calories: 253, protein: 9, carbs: 20, fats: 16, fiber: 2.1, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  { id: "188", name: "Feta Cheese", calories: 264, protein: 14, carbs: 4.1, fats: 21, fiber: 0, servingSize: 100, servingUnit: "g", category: "Mediterranean" },
  
  // Desserts & Sweets
  { id: "189", name: "Vanilla Ice Cream", calories: 207, protein: 3.5, carbs: 24, fats: 11, fiber: 0.7, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "190", name: "Chocolate Ice Cream", calories: 216, protein: 3.8, carbs: 28, fats: 11, fiber: 1.2, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "191", name: "Frozen Yogurt", calories: 127, protein: 3.5, carbs: 22, fats: 2.6, fiber: 0.7, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "192", name: "Brownie", calories: 466, protein: 5.9, carbs: 63, fats: 21, fiber: 2.8, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "193", name: "Cookie (Chocolate Chip)", calories: 488, protein: 5.3, carbs: 67, fats: 23, fiber: 2.3, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "194", name: "Cake (Vanilla)", calories: 353, protein: 4.7, carbs: 55, fats: 13, fiber: 0.6, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "195", name: "Pie (Apple)", calories: 237, protein: 2, carbs: 34, fats: 11, fiber: 1.6, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "196", name: "Donut", calories: 452, protein: 5.1, carbs: 51, fats: 25, fiber: 1.6, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "197", name: "Muffin (Blueberry)", calories: 313, protein: 5.9, carbs: 54, fats: 8.6, fiber: 2.4, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "198", name: "Pudding (Chocolate)", calories: 131, protein: 3.1, carbs: 23, fats: 3.3, fiber: 0.7, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "199", name: "Tiramisu", calories: 262, protein: 4.4, carbs: 30, fats: 13, fiber: 0.5, servingSize: 100, servingUnit: "g", category: "Desserts" },
  { id: "200", name: "Cheesecake", calories: 321, protein: 5.5, carbs: 26, fats: 23, fiber: 0.8, servingSize: 100, servingUnit: "g", category: "Desserts" },
];
