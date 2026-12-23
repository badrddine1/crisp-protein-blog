import type { Recipe, RecipeCategory } from '@/types/recipe';

export const CATEGORIES: RecipeCategory[] = [
  {
    slug: 'chicken',
    name: 'Air Fryer Chicken',
    description: 'Crispy, juicy high-protein air fryer chicken recipes engineered for fast weeknight dinners and 4-day meal prep.',
    seoTitle: 'High-Protein Air Fryer Chicken Recipes (40g+ Protein) | CrispPrep',
    seoDescription: 'Discover crispy, juicy air fryer chicken meal prep recipes with 40g+ protein, exact air fryer temperatures, macro breakdowns, and reheating tips.'
  },
  {
    slug: 'seafood',
    name: 'Air Fryer Seafood',
    description: 'Flaky, caramelized air fryer salmon and seafood bowls packed with lean protein and omega-3s in under 15 minutes.',
    seoTitle: 'High-Protein Air Fryer Salmon & Seafood Recipes | CrispPrep',
    seoDescription: 'Quick high-protein air fryer salmon and seafood meal prep bowls ready in 15 minutes with crispy edges and complete nutrition facts.'
  },
  {
    slug: 'beef',
    name: 'Air Fryer Beef',
    description: 'Seared, tender high-protein steak bites and lean beef bowls cooked to perfection in your air fryer basket.',
    seoTitle: 'High-Protein Air Fryer Steak & Beef Meal Prep Recipes | CrispPrep',
    seoDescription: 'Juicy air fryer steak bites and lean beef meal prep recipes with 45g+ protein per serving, zero skillet splatter, and exact cook times.'
  },
  {
    slug: 'breakfast',
    name: 'High-Protein Breakfast',
    description: 'Grab-and-go air fryer cottage cheese egg bites and savory breakfast meal prep packing 30g+ protein before noon.',
    seoTitle: 'High-Protein Air Fryer Breakfast Meal Prep Recipes | CrispPrep',
    seoDescription: 'Start your morning with 30g+ protein using our easy air fryer breakfast meal prep recipes including fluffy cottage cheese egg bites.'
  },
  {
    slug: 'vegetarian',
    name: 'Plant-Based Protein',
    description: 'Extra-crispy air fryer tofu and plant-powered meal prep bowls delivering 30g+ complete protein with zero sogginess.',
    seoTitle: 'High-Protein Vegetarian Air Fryer Meal Prep Recipes | CrispPrep',
    seoDescription: 'Extra-crispy air fryer tofu and high-protein vegetarian meal prep bowls with exact crisp-coating ratios and macro counts.'
  },
  {
    slug: 'wraps-bowls',
    name: 'Wraps & Power Bowls',
    description: 'Crunchy toasted air fryer wraps and macro-balanced meal prep bowls built for busy workdays and fitness goals.',
    seoTitle: 'High-Protein Air Fryer Wraps & Meal Prep Bowls | CrispPrep',
    seoDescription: 'Crispy air fryer wraps and macro-friendly power bowls delivering 35g–45g protein in under 20 minutes.'
  }
];

export const SEED_RECIPES: Recipe[] = [
  {
    id: 'rec-honey-garlic-chicken',
    slug: 'air-fryer-honey-garlic-chicken-bites',
    title: 'Air Fryer Honey Garlic Chicken Bites (42g Protein, 14 Mins)',
    shortTitle: 'Honey Garlic Chicken Bites',
    excerpt: 'Crisp-edged chicken breast bites tossed in a sticky 3-ingredient honey garlic glaze—42g protein per serving and stays tender for 4-day meal prep.',
    intro: 'Dry, rubbery meal prep chicken ends here. By tossing bite-sized chicken breast in a light dusting of cornstarch and cooking at 400°F for just 10 minutes, every piece develops golden, crispy edges while staying remarkably juicy inside. Finish with a quick warm honey-garlic soy glaze and portion over jasmine rice and steamed broccoli for four high-protein lunches.',
    whyItWorks: [
      'A 1-tablespoon cornstarch coating locks in moisture and creates restaurant-style crispiness without deep frying.',
      '42g of lean protein for only 415 calories per bowl—ideal for fat loss or lean muscle gain.',
      'Glazing AFTER air frying keeps the basket clean and stops the honey from burning.',
      'Reheats in 3 minutes in the air fryer at 350°F without turning rubbery.'
    ],
    category: 'chicken',
    tags: ['air fryer chicken', 'high protein meal prep', '40g protein', 'gluten free option', 'under 20 minutes'],
    image: 'https://images.mealmasterpiece.com/recipes/honey-garlic-chicken.webp',
    imageAlt: 'Crispy golden air fryer honey garlic chicken bites garnished with sesame seeds and green onions in a meal prep bowl with rice and broccoli',
    prepMinutes: 6,
    cookMinutes: 10,
    totalMinutes: 16,
    servings: 4,
    airFryerTempF: 400,
    airFryerTempC: 200,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Air fry at 350°F (175°C) for 3–4 minutes to restore crispness, or microwave covered with a damp paper towel for 90 seconds.',
    nutrition: {
      calories: 415,
      protein: 42,
      carbs: 38,
      fat: 9,
      fiber: 4,
      sodiumMg: 620
    },
    ingredients: [
      { amount: 24, unit: 'oz', item: 'boneless skinless chicken breast', note: 'cut into 1-inch cubes' },
      { amount: 1.5, unit: 'tbsp', item: 'cornstarch', note: 'or arrowroot starch' },
      { amount: 1, unit: 'tbsp', item: 'avocado oil spray', note: 'or light olive oil' },
      { amount: 1, unit: 'tsp', item: 'garlic powder' },
      { amount: 0.5, unit: 'tsp', item: 'smoked paprika' },
      { amount: 0.75, unit: 'tsp', item: 'kosher salt' },
      { amount: 3, unit: 'tbsp', item: 'raw honey' },
      { amount: 3, unit: 'tbsp', item: 'low-sodium soy sauce', note: 'or tamari for gluten-free' },
      { amount: 3, unit: 'cloves', item: 'fresh garlic', note: 'finely minced' },
      { amount: 1, unit: 'tbsp', item: 'rice vinegar' },
      { amount: 2, unit: 'cups', item: 'cooked jasmine rice', note: 'for serving' },
      { amount: 3, unit: 'cups', item: 'steamed broccoli florets', note: 'for serving' }
    ],
    steps: [
      {
        title: 'Preheat & Cube Evenly',
        instruction: 'Preheat your air fryer to 400°F (200°C) for 3 minutes. Pat the chicken breast dry with paper towels and slice into uniform 1-inch cubes so every piece finishes at the exact same time.',
        tip: 'Dry chicken = crispy crust. Never skip patting the surface dry.'
      },
      {
        title: 'Coat for Maximum Crisp',
        instruction: 'In a large bowl, toss the chicken cubes with avocado oil, cornstarch, garlic powder, smoked paprika, and kosher salt until evenly coated with zero dry flour spots.'
      },
      {
        title: 'Air Fry in a Single Layer',
        instruction: 'Arrange the chicken in a single layer in the air fryer basket with small gaps between pieces. Cook at 400°F (200°C) for 10 minutes, shaking the basket vigorously at the 5-minute mark, until golden and internal temp hits 165°F.'
      },
      {
        title: 'Simmer Quick Glaze & Toss',
        instruction: 'While the chicken cooks, whisk honey, low-sodium soy sauce, minced garlic, and rice vinegar in a small saucepan over medium heat for 2 minutes until slightly thickened. Toss the hot crispy chicken in the glaze right out of the basket.'
      },
      {
        title: 'Portion for Meal Prep',
        instruction: 'Divide cooked jasmine rice, broccoli, and honey garlic chicken across 4 glass meal prep containers. Garnish with toasted sesame seeds and sliced green onions.'
      }
    ],
    proTips: [
      'Use chicken tenderloins or thighs if you prefer even juicier reheats (thighs add ~4g fat per serving).',
      'Double the honey garlic sauce and drizzle half over the broccoli right before eating.',
      'Let the bowls cool uncovered for 10 minutes before snapping lids on so steam does not soften the crust.'
    ],
    faqs: [
      {
        question: 'Can I meal prep air fryer honey garlic chicken for 5 days?',
        answer: 'Cooked air fryer chicken stays fresh and safe in airtight glass containers in the fridge for up to 4 days. For day 5, freeze one container and thaw overnight.'
      },
      {
        question: 'Why did my air fryer chicken turn out dry?',
        answer: 'Overcooking past 165°F or cutting uneven pieces is the main cause. Check at minute 9 with an instant-read thermometer and pull immediately at 165°F.'
      },
      {
        question: 'Can I make this lower carb?',
        answer: 'Swap jasmine rice for cauliflower rice to cut carbs from 38g down to 16g per serving while keeping all 42g of protein.'
      }
    ],
    ratingValue: 4.9,
    ratingCount: 148,
    views: 12480,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-10-12T08:00:00Z',
    updatedAt: '2026-12-10T09:00:00Z',
    seoTitle: 'Air Fryer Honey Garlic Chicken Bites (42g Protein, 14 Mins)',
    seoDescription: 'Make crispy air fryer honey garlic chicken bites in 14 minutes with 42g protein per serving. Includes exact air fryer temp, macros, and 4-day meal prep tips.',
    focusKeyword: 'air fryer honey garlic chicken bites',
    featured: true
  },
  {
    id: 'rec-hot-honey-salmon',
    slug: 'crispy-air-fryer-salmon-bites-bowl',
    title: 'Crispy Air Fryer Hot Honey Salmon Bowls (39g Protein)',
    shortTitle: 'Hot Honey Salmon Bowls',
    excerpt: 'Caramelized, flaky air fryer salmon bites glazed in sweet-heat hot honey over crisp cucumber, edamame, and rice—ready in 12 minutes flat.',
    intro: 'Cutting salmon fillets into 1-inch cubes doubles the surface area that gets exposed to circulating air fryer heat—giving you crispy caramelized edges in just 7 minutes while keeping the center buttery and tender. Paired with edamame and avocado, each bowl packs 39g of protein and heart-healthy omega-3s.',
    whyItWorks: [
      'Cubes cook in 7 minutes—half the time of whole fillets—with zero fishy smell.',
      'Edamame adds an extra 8g of plant protein and 4g of fiber to each bowl.',
      'Sweet-spicy hot honey pairs effortlessly with cool cucumber and creamy avocado.'
    ],
    category: 'seafood',
    tags: ['air fryer salmon', 'salmon bowl', 'high protein seafood', 'omega 3', '15 minute meal'],
    image: 'https://images.mealmasterpiece.com/recipes/hot-honey-salmon.webp',
    imageAlt: 'Crispy caramelized air fryer hot honey salmon cubes in a colorful meal prep bowl with avocado, cucumber, edamame, and jasmine rice',
    prepMinutes: 6,
    cookMinutes: 7,
    totalMinutes: 13,
    servings: 3,
    airFryerTempF: 400,
    airFryerTempC: 200,
    difficulty: 'Easy',
    mealPrepDays: 3,
    reheatInstructions: 'Enjoy chilled straight from the fridge (poke-bowl style) or warm just the salmon and rice for 60 seconds in the microwave—add avocado fresh.',
    nutrition: {
      calories: 490,
      protein: 39,
      carbs: 40,
      fat: 19,
      fiber: 6,
      sodiumMg: 540
    },
    ingredients: [
      { amount: 18, unit: 'oz', item: 'skinless Atlantic salmon fillet', note: 'cut into 1-inch cubes' },
      { amount: 1, unit: 'tsp', item: 'smoked paprika' },
      { amount: 1, unit: 'tsp', item: 'garlic powder' },
      { amount: 0.5, unit: 'tsp', item: 'kosher salt' },
      { amount: 2, unit: 'tbsp', item: 'hot honey', note: 'or honey + 1/2 tsp chili flakes' },
      { amount: 1, unit: 'tbsp', item: 'low-sodium soy sauce' },
      { amount: 1.5, unit: 'cups', item: 'cooked jasmine or sushi rice' },
      { amount: 1, unit: 'cup', item: 'shelled cooked edamame' },
      { amount: 1, unit: 'cup', item: 'diced Persian cucumber' },
      { amount: 1, unit: 'medium', item: 'avocado', note: 'sliced right before serving' }
    ],
    steps: [
      {
        title: 'Season the Salmon Cubes',
        instruction: 'Pat salmon dry and cut into even 1-inch cubes. Toss gently with smoked paprika, garlic powder, salt, and a light mist of avocado oil spray.'
      },
      {
        title: 'Air Fry Until Caramelized',
        instruction: 'Place salmon cubes in a single layer in a preheated 400°F (200°C) air fryer basket. Cook for 6–7 minutes (no need to flip) until edges are crisp and internal temp reaches 135°F–140°F.',
        tip: 'Pulling salmon at 135°F prevents dryness and keeps every bite silky.'
      },
      {
        title: 'Glaze & Assemble Bowls',
        instruction: 'Whisk hot honey and soy sauce together, then drizzle over the hot salmon bites. Assemble bowls with rice, edamame, crisp cucumber, and fresh avocado slices.'
      }
    ],
    proTips: [
      'Line the basket with a perforated parchment sheet if your salmon is delicate for zero sticking.',
      'For meal prep, pack the cucumber and avocado in a small silicone cup so you can warm the rice and salmon separately.'
    ],
    faqs: [
      {
        question: 'Can you eat air fryer salmon bowls cold for meal prep?',
        answer: 'Yes! Hot honey salmon bites taste amazing cold over rice and cucumber—just like a spicy poke bowl—which means zero microwave smell at the office.'
      },
      {
        question: 'Can I use frozen salmon?',
        answer: 'Thaw salmon completely in the fridge overnight and pat very dry before cubing so the cubes crisp instead of steaming.'
      }
    ],
    ratingValue: 4.9,
    ratingCount: 112,
    views: 9840,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-10-25T08:00:00Z',
    updatedAt: '2026-12-08T11:00:00Z',
    seoTitle: 'Crispy Air Fryer Hot Honey Salmon Bowls (39g Protein, 13 Mins)',
    seoDescription: 'Make crispy air fryer hot honey salmon bites bowls in 13 minutes with 39g protein. Perfect for macro-friendly meal prep with exact air fryer times.',
    focusKeyword: 'air fryer hot honey salmon bowls',
    featured: true
  },
  {
    id: 'rec-cottage-cheese-egg-bites',
    slug: 'high-protein-air-fryer-cottage-cheese-egg-bites',
    title: 'Air Fryer Cottage Cheese Egg Bites (32g Protein Meal Prep)',
    shortTitle: 'Cottage Cheese Egg Bites',
    excerpt: 'Velvety, Starbucks-style air fryer egg bites blended with cottage cheese—32g protein per serving, zero watery separation, and ready in 14 minutes.',
    intro: 'Blending low-fat cottage cheese straight into whole eggs and egg whites creates a velvety, custard-like texture that rivals sous-vide coffee shop egg bites—without turning on your oven. Make a batch on Sunday for five grab-and-go 32g protein breakfasts.',
    whyItWorks: [
      'Cottage cheese melts invisibly into the eggs, boosting protein by 14g per serving with zero curds.',
      'Silicone muffin liners cook evenly in any basket air fryer at 300°F with no rubbery edges.',
      'Freezer-friendly for up to 2 months and reheats in 45 seconds.'
    ],
    category: 'breakfast',
    tags: ['cottage cheese egg bites', 'high protein breakfast', 'air fryer breakfast', 'meal prep breakfast', 'low carb'],
    image: 'https://images.mealmasterpiece.com/recipes/cottage-cheese-egg-bites.webp',
    imageAlt: 'Fluffy golden air fryer cottage cheese egg bites studded with red bell pepper, spinach, and cheddar on a ceramic plate',
    prepMinutes: 5,
    cookMinutes: 12,
    totalMinutes: 17,
    servings: 3,
    airFryerTempF: 300,
    airFryerTempC: 150,
    difficulty: 'Easy',
    mealPrepDays: 5,
    reheatInstructions: 'Microwave 2–3 egg bites on a plate for 45 seconds, or air fry at 320°F for 2 minutes.',
    nutrition: {
      calories: 285,
      protein: 32,
      carbs: 6,
      fat: 14,
      fiber: 1,
      sodiumMg: 510
    },
    ingredients: [
      { amount: 6, unit: 'large', item: 'whole eggs' },
      { amount: 0.75, unit: 'cup', item: 'liquid egg whites' },
      { amount: 1, unit: 'cup', item: '2% low-fat cottage cheese' },
      { amount: 0.5, unit: 'cup', item: 'shredded sharp cheddar cheese' },
      { amount: 0.5, unit: 'cup', item: 'finely diced red bell pepper' },
      { amount: 1, unit: 'cup', item: 'chopped fresh baby spinach' },
      { amount: 0.5, unit: 'tsp', item: 'garlic powder' },
      { amount: 0.5, unit: 'tsp', item: 'kosher salt' },
      { amount: 0.25, unit: 'tsp', item: 'black pepper' }
    ],
    steps: [
      {
        title: 'Blend Until Silky Smooth',
        instruction: 'Add eggs, egg whites, cottage cheese, garlic powder, salt, and pepper to a blender. Blend on high for 20 seconds until completely smooth and frothy.',
        tip: 'Blending eliminates all cottage cheese texture and traps tiny air bubbles for fluffiness.'
      },
      {
        title: 'Fill Silicone Molds',
        instruction: 'Lightly grease 9 silicone muffin cups. Divide diced red bell pepper, chopped spinach, and cheddar cheese evenly among the cups, then pour egg mixture 3/4 full.'
      },
      {
        title: 'Low-and-Slow Air Fry',
        instruction: 'Place molds in the air fryer basket and cook at 300°F (150°C) for 11–13 minutes until puffed, lightly golden on top, and set in the center. Cool 3 minutes before popping out (serving = 3 egg bites).'
      }
    ],
    proTips: [
      'Cooking at 300°F instead of 350°F prevents the tops from burning before the centers set.',
      'Swap bell pepper and spinach for diced turkey bacon and jalapenos for a spicy variation.'
    ],
    faqs: [
      {
        question: 'Can you taste the cottage cheese in these egg bites?',
        answer: 'Not at all! Once blended and cooked, cottage cheese tastes like rich cream cheese or melted Gruyere.'
      },
      {
        question: 'Why did my egg bites deflate after air frying?',
        answer: 'Slight deflation as they cool is totally normal for souffled egg bites. Let them rest 2 minutes in the basket with the drawer cracked open to minimize shrinking.'
      }
    ],
    ratingValue: 4.8,
    ratingCount: 94,
    views: 8910,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-11-02T08:00:00Z',
    updatedAt: '2026-12-09T09:30:00Z',
    seoTitle: 'Air Fryer Cottage Cheese Egg Bites (32g Protein, 12 Mins)',
    seoDescription: 'Fluffy, high-protein air fryer cottage cheese egg bites with 32g protein per serving. Ready in 12 minutes, low carb, and freezer-friendly for weekly meal prep.',
    focusKeyword: 'air fryer cottage cheese egg bites',
    featured: true
  },
  {
    id: 'rec-buffalo-chicken-wraps',
    slug: 'air-fryer-buffalo-chicken-wraps',
    title: 'Crispy Air Fryer Buffalo Chicken Wraps (45g Protein)',
    shortTitle: 'Buffalo Chicken Wraps',
    excerpt: 'Crunchy toasted high-protein wraps stuffed with tangy buffalo chicken and Greek yogurt ranch—45g protein and only 430 calories.',
    intro: 'Get all the crunch of a cafe panini with twice the protein and half the calories. Using high-protein tortillas, seasoned chicken breast, and a 2-minute Greek yogurt ranch dip, these wraps crisp up golden in the air fryer in just 6 minutes.',
    whyItWorks: [
      '45g of protein per wrap by combining lean chicken breast, high-protein tortillas, and Greek yogurt ranch.',
      'Toasting seam-side down at 380°F seals the wrap shut and gives every bite a shatteringly crisp exterior.',
      'Zero heavy mayo—uses 0% Greek yogurt blended with ranch seasoning.'
    ],
    category: 'wraps-bowls',
    tags: ['buffalo chicken wrap', 'high protein lunch', '45g protein', 'air fryer wrap', 'greek yogurt ranch'],
    image: 'https://images.mealmasterpiece.com/recipes/buffalo-chicken-wraps.webp',
    imageAlt: 'Golden crispy toasted air fryer buffalo chicken wraps sliced in half with shredded lettuce and creamy Greek yogurt ranch dip',
    prepMinutes: 7,
    cookMinutes: 6,
    totalMinutes: 13,
    servings: 2,
    airFryerTempF: 380,
    airFryerTempC: 193,
    difficulty: 'Easy',
    mealPrepDays: 3,
    reheatInstructions: 'Store filling separately from tortillas for up to 4 days, or air fry pre-assembled wraps at 360°F for 4 minutes right before lunch.',
    nutrition: {
      calories: 430,
      protein: 45,
      carbs: 31,
      fat: 12,
      fiber: 11,
      sodiumMg: 780
    },
    ingredients: [
      { amount: 10, unit: 'oz', item: 'cooked shredded chicken breast' },
      { amount: 3, unit: 'tbsp', item: 'Frank’s RedHot buffalo wing sauce' },
      { amount: 0.33, unit: 'cup', item: '0% plain Greek yogurt' },
      { amount: 1, unit: 'tsp', item: 'dry ranch seasoning mix' },
      { amount: 2, unit: 'large', item: 'high-protein low-carb flour tortillas', note: 'e.g., Mission Carb Balance' },
      { amount: 0.25, unit: 'cup', item: 'reduced-fat shredded mozzarella' },
      { amount: 1, unit: 'cup', item: 'shredded romaine lettuce' },
      { amount: 0.25, unit: 'cup', item: 'diced celery' }
    ],
    steps: [
      {
        title: 'Mix Buffalo Chicken & Yogurt Ranch',
        instruction: 'Toss shredded chicken with buffalo sauce. In a separate small bowl, stir Greek yogurt with dry ranch seasoning until smooth.'
      },
      {
        title: 'Fill & Roll Tightly',
        instruction: 'Spread Greek yogurt ranch down the center of each tortilla. Layer buffalo chicken, mozzarella, and diced celery. Fold sides in and roll tightly like a burrito.'
      },
      {
        title: 'Air Fry Seam-Side Down',
        instruction: 'Lightly spray wraps with oil and place seam-side down in a 380°F (193°C) air fryer. Air fry for 5–6 minutes, flipping once at minute 3, until deep golden and crispy. Tuck in fresh lettuce after slicing if desired, or roll it inside.'
      }
    ],
    proTips: [
      'Always place wraps seam-side down first so the air fryer fan does not blow them open.',
      'Use leftover rotisserie chicken breast to cut prep time down to 3 minutes.'
    ],
    faqs: [
      {
        question: 'How do I keep meal prep wraps from getting soggy?',
        answer: 'Spread cheese as a moisture barrier between the tortilla and buffalo sauce, or keep the buffalo chicken mix in one container and assemble/air fry in 5 minutes.'
      }
    ],
    ratingValue: 4.9,
    ratingCount: 83,
    views: 7620,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-11-11T08:00:00Z',
    updatedAt: '2026-12-06T14:00:00Z',
    seoTitle: 'Crispy Air Fryer Buffalo Chicken Wraps (45g Protein, 13 Mins)',
    seoDescription: 'Crunchy air fryer buffalo chicken wraps with 45g protein and homemade Greek yogurt ranch. Ready in 13 minutes for high-protein lunch meal prep.',
    focusKeyword: 'air fryer buffalo chicken wraps',
    featured: false
  },
  {
    id: 'rec-crispy-tofu-bowl',
    slug: 'air-fryer-crispy-tofu-peanut-bowls',
    title: 'Extra-Crispy Air Fryer Tofu Power Bowls (34g Plant Protein)',
    shortTitle: 'Crispy Tofu Peanut Bowls',
    excerpt: 'Shatteringly crisp air fryer tofu cubes tossed in savory peanut-sesame glaze with quinoa and edamame—34g complete plant protein.',
    intro: 'If you have struggled with spongy tofu, the air fryer changes everything. Pressing super-firm tofu and tossing it with soy sauce and nutritional yeast before air frying at 400°F produces golden, crunchy cubes that stay crisp even after glazing.',
    whyItWorks: [
      'Combining super-firm tofu, quinoa, and shelled edamame hits 34g of complete plant protein per bowl.',
      'Nutritional yeast adds a savory crunch plus vitamin B12 and 4g extra protein.',
      'Zero oil-heavy pan frying—uses just 1 teaspoon of sesame oil for the whole batch.'
    ],
    category: 'vegetarian',
    tags: ['air fryer tofu', 'high protein vegan', 'plant based meal prep', 'tofu bowl', 'dairy free'],
    image: 'https://images.mealmasterpiece.com/recipes/crispy-tofu-bowl.webp',
    imageAlt: 'Golden extra-crispy air fryer tofu cubes glazed in peanut sauce in a colorful quinoa bowl with shredded carrots, edamame, and purple cabbage',
    prepMinutes: 8,
    cookMinutes: 14,
    totalMinutes: 22,
    servings: 3,
    airFryerTempF: 400,
    airFryerTempC: 200,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Air fry tofu at 375°F for 3 minutes to re-crisp, then toss with warmed quinoa and chilled peanut dressing.',
    nutrition: {
      calories: 465,
      protein: 34,
      carbs: 42,
      fat: 17,
      fiber: 9,
      sodiumMg: 590
    },
    ingredients: [
      { amount: 16, unit: 'oz', item: 'super-firm high-protein tofu', note: 'cubed into 3/4-inch pieces' },
      { amount: 2, unit: 'tbsp', item: 'nutritional yeast' },
      { amount: 1, unit: 'tbsp', item: 'cornstarch' },
      { amount: 2, unit: 'tbsp', item: 'low-sodium soy sauce' },
      { amount: 1, unit: 'tsp', item: 'toasted sesame oil' },
      { amount: 3, unit: 'tbsp', item: 'powdered peanut butter (PB2)', note: 'whisked with 3 tbsp warm water' },
      { amount: 1, unit: 'tbsp', item: 'rice vinegar' },
      { amount: 1.5, unit: 'cups', item: 'cooked quinoa' },
      { amount: 1, unit: 'cup', item: 'shelled edamame' },
      { amount: 1.5, unit: 'cups', item: 'shredded purple cabbage & carrots' }
    ],
    steps: [
      {
        title: 'Cube & Toss Tofu',
        instruction: 'Pat super-firm tofu dry and cut into 3/4-inch cubes. Toss with 1 tbsp soy sauce and sesame oil, then sprinkle cornstarch and nutritional yeast over top and toss until coated.'
      },
      {
        title: 'Air Fry Until Golden Crisp',
        instruction: 'Spread tofu in a single layer at 400°F (200°C) for 13–14 minutes, shaking every 5 minutes, until deep golden and crunchy on all sides.'
      },
      {
        title: 'Whisk High-Protein Peanut Sauce & Serve',
        instruction: 'Whisk powdered peanut butter, warm water, remaining 1 tbsp soy sauce, and rice vinegar until creamy. Build bowls with quinoa, edamame, crunchy slaw, crispy tofu, and peanut sauce.'
      }
    ],
    proTips: [
      'Powdered peanut butter saves 140 calories per batch while delivering 12g extra protein.',
      'Tear tofu into craggy bite-sized chunks instead of neat cubes for even more crispy edges.'
    ],
    faqs: [
      {
        question: 'Do I need to press super-firm tofu?',
        answer: 'Vacuum-sealed super-firm tofu already has most water pressed out—just pat the outside dry with a towel and save 20 minutes of pressing.'
      }
    ],
    ratingValue: 4.8,
    ratingCount: 67,
    views: 6150,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-11-18T08:00:00Z',
    updatedAt: '2026-12-05T10:00:00Z',
    seoTitle: 'Extra-Crispy Air Fryer Tofu Power Bowls (34g Plant Protein)',
    seoDescription: 'Make shatteringly crisp air fryer tofu power bowls with 34g complete plant protein, light peanut sauce, and quinoa in 22 minutes.',
    focusKeyword: 'air fryer crispy tofu bowls',
    featured: false
  },
  {
    id: 'rec-garlic-butter-steak-bites',
    slug: 'air-fryer-steak-bites-garlic-butter',
    title: 'Juicy Air Fryer Garlic Butter Steak Bites (48g Protein)',
    shortTitle: 'Garlic Butter Steak Bites',
    excerpt: 'Steakhouse-seared sirloin bites finished in fresh garlic herb butter with asparagus—48g protein per serving in just 8 minutes of cook time.',
    intro: 'Skip the smoky cast-iron skillet. Cooking lean top sirloin cubes at a blistering 400°F in a preheated air fryer sears the outside in just 6–8 minutes while keeping the center a juicy medium-rare—packing a massive 48g of protein per meal prep container.',
    whyItWorks: [
      'Top sirloin delivers 48g protein per serving with less than half the saturated fat of ribeye.',
      'Preheating the basket for 4 full minutes gives real steakhouse crust.',
      'Pairs with air-fried asparagus and baby potatoes in the exact same basket.'
    ],
    category: 'beef',
    tags: ['air fryer steak bites', '48g protein', 'high protein dinner', 'low carb meal prep', 'gluten free'],
    image: 'https://images.mealmasterpiece.com/recipes/garlic-butter-steak-bites.webp',
    imageAlt: 'Seared juicy air fryer garlic butter sirloin steak bites garnished with parsley alongside roasted asparagus and baby potatoes',
    prepMinutes: 5,
    cookMinutes: 8,
    totalMinutes: 13,
    servings: 3,
    airFryerTempF: 400,
    airFryerTempC: 200,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Air fry at 350°F for 2–3 minutes just until warmed through so the steak stays medium-rare.',
    nutrition: {
      calories: 445,
      protein: 48,
      carbs: 22,
      fat: 18,
      fiber: 4,
      sodiumMg: 530
    },
    ingredients: [
      { amount: 24, unit: 'oz', item: 'lean top sirloin steak', note: 'trimmed and cut into 1-inch cubes' },
      { amount: 1, unit: 'tbsp', item: 'avocado oil' },
      { amount: 1, unit: 'tsp', item: 'kosher salt' },
      { amount: 0.75, unit: 'tsp', item: 'cracked black pepper' },
      { amount: 1, unit: 'tsp', item: 'steak seasoning or garlic powder' },
      { amount: 1.5, unit: 'tbsp', item: 'grass-fed butter', note: 'melted' },
      { amount: 3, unit: 'cloves', item: 'garlic', note: 'minced' },
      { amount: 2, unit: 'tbsp', item: 'fresh chopped parsley' },
      { amount: 1, unit: 'bunch', item: 'asparagus spears', note: 'woody ends trimmed' },
      { amount: 12, unit: 'oz', item: 'halved baby gold potatoes', note: 'pre-roasted or parboiled' }
    ],
    steps: [
      {
        title: 'Preheat Hot & Season Sirloin',
        instruction: 'Preheat air fryer to 400°F (200°C) for 4 minutes. Pat steak cubes completely dry and toss with avocado oil, salt, black pepper, and garlic powder.'
      },
      {
        title: 'High-Heat Sear in Air Fryer',
        instruction: 'Add steak cubes in a single uncrowded layer. Cook for 6 minutes for medium-rare or 8 minutes for medium, shaking once at the halfway point.',
        tip: 'Leave space around every cube—crowding steams beef instead of searing it.'
      },
      {
        title: 'Toss in Warm Garlic Herb Butter',
        instruction: 'Transfer hot steak bites to a bowl and immediately toss with melted butter, minced garlic, and fresh parsley. Air fry trimmed asparagus for 4 minutes at 400°F while the steak rests.'
      }
    ],
    proTips: [
      'Let steak sit at room temperature for 15 minutes before air frying for the most even medium-rare sear.',
      'Swap potatoes for extra asparagus and mushrooms for a 320-calorie keto/low-carb version.'
    ],
    faqs: [
      {
        question: 'What is the best cut of beef for high-protein air fryer steak bites?',
        answer: 'Top sirloin is the sweet spot—tender, affordable, and ultra-lean with 48g protein per 8oz raw portion.'
      }
    ],
    ratingValue: 4.9,
    ratingCount: 129,
    views: 11230,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-11-24T08:00:00Z',
    updatedAt: '2026-12-12T10:00:00Z',
    seoTitle: 'Juicy Air Fryer Garlic Butter Steak Bites (48g Protein, 8 Mins)',
    seoDescription: 'Sear steakhouse-quality air fryer garlic butter steak bites in 8 minutes with 48g protein per serving. Includes exact cook times, macros, and reheating tips.',
    focusKeyword: 'air fryer garlic butter steak bites',
    featured: true
  },
  {
    id: 'rec-cottage-cheese-bagels',
    slug: 'air-fryer-cottage-cheese-bagels',
    title: 'Air Fryer Cottage Cheese Bagels (2 Ingredients, No Yeast)',
    shortTitle: 'Cottage Cheese Bagels',
    excerpt: 'Soft, chewy air fryer cottage cheese bagels made with just cottage cheese and self-rising flour. No yeast, no rise time, 11g protein each, and ready in 25 minutes.',
    intro: 'These air fryer cottage cheese bagels need only two main ingredients and zero rise time. The cottage cheese supplies the moisture and gentle acidity that activate the baking powder in self-rising flour, so the dough puffs in the air fryer without yeast. Each bagel delivers 11g of protein for 185 calories, about one-third fewer calories than a medium bakery bagel with similar protein, and they freeze beautifully for grab-and-go breakfasts all week.',
    whyItWorks: [
      'Cottage cheese adds moisture, protein, and mild acidity that reacts with the baking powder in self-rising flour, giving lift with no yeast and no proofing.',
      'Cooking at 330°F instead of 400°F lets the center bake through before the egg-washed top over-browns, since the air fryer fan colors the surface very quickly.',
      'An egg wash creates a glossy bakery-style crust and glues the everything seasoning in place so it does not blow around the basket.',
      'Baking to an internal temperature of 200°F and cooling for 10 minutes is what prevents the gummy center most no-yeast bagels suffer from.'
    ],
    category: 'breakfast',
    tags: ['cottage cheese bagels', 'air fryer breakfast', 'no yeast bagels', 'high protein breakfast', 'meal prep breakfast'],
    image: 'https://images.mealmasterpiece.com/recipes/cottage-cheese-bagels.webp',
    imageAlt: 'Golden air fryer cottage cheese bagels topped with everything bagel seasoning on a cooling rack, one sliced open showing a soft crumb',
    prepMinutes: 10,
    cookMinutes: 15,
    totalMinutes: 25,
    servings: 4,
    airFryerTempF: 330,
    airFryerTempC: 165,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Store in an airtight container in the fridge for up to 4 days or freeze sliced for up to 3 months. Reheat cut-side up in the air fryer at 350°F (175°C) for 3 minutes, or 5 minutes from frozen.',
    nutrition: {
      calories: 185,
      protein: 11,
      carbs: 27,
      fat: 4,
      fiber: 1,
      sodiumMg: 690
    },
    ingredients: [
      { amount: 1, unit: 'cup (226 g)', item: '2% low-fat cottage cheese', note: 'small curd; drain off any pooled liquid' },
      { amount: 1, unit: 'cup (125 g)', item: 'self-rising flour', note: 'plus 1 to 3 tbsp for dusting' },
      { amount: 1, unit: 'large', item: 'egg', note: 'beaten, for egg wash' },
      { amount: 1, unit: 'tbsp', item: 'everything bagel seasoning' },
      { amount: null, unit: '', item: 'avocado oil spray', note: 'for the basket' }
    ],
    steps: [
      {
        title: 'Preheat the Air Fryer',
        instruction: 'Preheat your air fryer to 330°F (165°C) for 3 minutes. Line the basket with perforated parchment and mist it lightly with avocado oil spray.'
      },
      {
        title: 'Mix the 2-Ingredient Dough',
        instruction: 'Stir the cottage cheese and self-rising flour together in a bowl with a spatula until shaggy. Turn the dough onto a lightly floured surface and knead for about 1 minute until smooth and only slightly tacky.',
        tip: 'If the dough sticks to your hands, knead in extra flour 1 tablespoon at a time, up to 3 tablespoons. For a smoother crumb, blend the cottage cheese for 15 seconds before mixing.'
      },
      {
        title: 'Shape 4 Bagels',
        instruction: 'Divide the dough into 4 equal pieces of about 88 g each. Roll each piece into an 8-inch rope, then join the ends into a ring and pinch firmly to seal.'
      },
      {
        title: 'Egg Wash and Season',
        instruction: 'Brush the tops and sides with beaten egg, then sprinkle generously with everything bagel seasoning and press it in lightly with your fingertips.'
      },
      {
        title: 'Air Fry Until 200°F Inside',
        instruction: 'Place the bagels in the basket with at least 1 inch between them (cook in 2 batches if your basket is under 5 quarts). Air fry for 13 to 15 minutes until deep golden and an instant-read thermometer reads 200°F (93°C) in the thickest part.',
        tip: 'For browner bottoms, flip the bagels for the final 2 minutes.'
      },
      {
        title: 'Cool Before Slicing',
        instruction: 'Transfer to a wire rack and cool for 10 minutes before slicing so the crumb finishes setting and does not turn gummy.'
      }
    ],
    proTips: [
      'No self-rising flour? Whisk 1 cup (125 g) all-purpose flour with 1 1/2 tsp baking powder and 1/4 tsp fine salt.',
      'Very watery cottage cheese makes sticky dough. Drain it in a fine-mesh sieve for 5 minutes first.',
      'For a 30g+ protein breakfast, fill a bagel with 2 scrambled eggs or pair it with our air fryer cottage cheese egg bites.',
      'Swap the topping for sesame seeds, shredded parmesan, or cinnamon sugar (skip the garlic) for easy variations.'
    ],
    faqs: [
      {
        question: 'Why are my cottage cheese bagels gummy inside?',
        answer: 'They are usually underbaked or sliced while hot. Cook until the center reaches 200°F (93°C), then cool for 10 minutes on a rack. Watery cottage cheese can also cause a dense, gummy crumb, so drain it first.'
      },
      {
        question: 'Can I use all-purpose flour instead of self-rising flour?',
        answer: 'Yes. Mix 1 cup (125 g) all-purpose flour with 1 1/2 teaspoons baking powder and 1/4 teaspoon salt. Without the baking powder, the bagels will not rise.'
      },
      {
        question: 'Can you taste the cottage cheese?',
        answer: 'Not really. Once baked, the cottage cheese melts into the dough and gives a mild tang similar to a sourdough or Greek yogurt bagel.'
      },
      {
        question: 'Can I freeze air fryer cottage cheese bagels?',
        answer: 'Yes. Cool completely, slice, and freeze in a zip-top bag for up to 3 months. Reheat straight from frozen at 350°F (175°C) for about 5 minutes.'
      }
    ],
    ratingValue: 0,
    ratingCount: 0,
    views: 0,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-12-20T19:30:00Z',
    updatedAt: '2026-12-20T19:30:00Z',
    seoTitle: 'Air Fryer Cottage Cheese Bagels (2 Ingredients, No Yeast)',
    seoDescription: 'Soft, chewy air fryer cottage cheese bagels with just 2 ingredients, no yeast, and no rise time. 11g protein each, ready in 25 minutes, freezer-friendly.',
    focusKeyword: 'air fryer cottage cheese bagels',
    featured: false
  },
  {
    id: 'rec-naked-chicken-tenders',
    slug: 'naked-air-fryer-chicken-tenders',
    title: 'Crispy Naked Air Fryer Chicken Tenders (No Breading)',
    shortTitle: 'Naked Chicken Tenders',
    excerpt: 'Ultra-juicy, golden naked air fryer chicken tenders with zero breading, 42g protein, and just 2g carbs per serving. Ready in 10 minutes at 400°F for effortless weekly meal prep.',
    intro: 'These naked air fryer chicken tenders deliver golden, smoky, caramelized edges and tender white meat in just 10 minutes—without a speck of flour, breadcrumbs, or deep-frying oil. By patting the tenderloins completely dry, coating them in high-smoke-point avocado oil and a bold smoked paprika herb rub, and pulling them right at 165°F, you get 42g of lean protein for only 295 calories and 2g net carbs. They hold their juiciness for 4 days in the fridge, making them the ultimate high-protein anchor for salads, wraps, and grain bowls.',
    whyItWorks: [
      'Patting the chicken tenderloins bone-dry removes surface water so the 400°F convection fan browns and crisps the seasoned exterior immediately instead of steaming the meat.',
      'Avocado oil (500°F smoke point) adheres the dry spice rub cleanly without burning and creates a thin roasted crust that mimics light breading with zero carbs.',
      'High-heat, short-time cooking (8 to 10 minutes at 400°F) sears the outside fast while keeping the delicate tenderloin interior juicy—overcooking past 175°F is what turns lean tenders rubbery.',
      'Pulling out the tough white sinew tendon with a fork and paper towel before seasoning guarantees fork-tender bites and keeps the tenders from curling unevenly in the basket.'
    ],
    category: 'chicken',
    tags: [
      'naked air fryer chicken tenders',
      'no breading chicken tenders',
      'high protein meal prep',
      'low carb air fryer chicken',
      'gluten free chicken tenders'
    ],
    image: 'https://images.mealmasterpiece.com/recipes/naked-air-fryer-chicken-tenders.webp',
    imageAlt: 'Golden caramelized naked air fryer chicken tenders with smoked paprika herb crust on parchment over a ceramic platter beside creamy garlic herb Greek yogurt dip and fresh lemon',
    prepMinutes: 5,
    cookMinutes: 10,
    totalMinutes: 15,
    servings: 4,
    airFryerTempF: 400,
    airFryerTempC: 205,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Store cooled tenders in an airtight glass container in the refrigerator for up to 4 days (or freeze flat for up to 2 months). Reheat in the air fryer at 360°F (182°C) for 3 to 4 minutes—just until warmed through—so the outside re-crisps without drying the center.',
    nutrition: {
      calories: 295,
      protein: 42,
      carbs: 2,
      fat: 9,
      fiber: 1,
      sodiumMg: 590
    },
    ingredients: [
      { amount: 2, unit: 'lbs (907 g)', item: 'chicken breast tenderloins', note: 'about 12 to 14 tenders, tendons removed' },
      { amount: 1.5, unit: 'tbsp', item: 'avocado oil', note: 'or light olive oil' },
      { amount: 1.5, unit: 'tsp', item: 'smoked paprika', note: 'for deep golden color and smoky sear' },
      { amount: 1, unit: 'tsp', item: 'garlic powder' },
      { amount: 1, unit: 'tsp', item: 'onion powder' },
      { amount: 0.75, unit: 'tsp', item: 'dried oregano or Italian seasoning' },
      { amount: 1.25, unit: 'tsp', item: 'kosher salt' },
      { amount: 0.5, unit: 'tsp', item: 'freshly cracked black pepper' },
      { amount: 1, unit: 'tbsp', item: 'fresh lemon juice', note: 'optional, squeezed right after cooking for brightness' }
    ],
    steps: [
      {
        title: 'Preheat & Trim Tendons',
        instruction: 'Preheat your air fryer to 400°F (205°C) for 3 minutes. If your chicken tenderloins have the white sinew tendon sticking out, slip the tines of a fork around the tendon, grip the end with a paper towel, and pull gently while sliding the fork down to remove it cleanly.',
        tip: 'Preheating the basket gives the bottom of the tenders an instant sear the moment they hit the grates.'
      },
      {
        title: 'Pat Bone-Dry',
        instruction: 'Lay the tenderloins on paper towels and blot both sides thoroughly until the surface feels dry to the touch. Skipping this step causes steam and pale, soft chicken.'
      },
      {
        title: 'Coat with Oil & Spice Rub',
        instruction: 'Whisk the smoked paprika, garlic powder, onion powder, dried oregano, kosher salt, and black pepper in a small bowl. Place the dry chicken tenders in a large bowl, drizzle with avocado oil, toss to coat evenly, then sprinkle the spice rub over top and toss until every tender is uniformly seasoned.'
      },
      {
        title: 'Arrange in a Single Layer',
        instruction: 'Place the seasoned chicken tenders in the preheated air fryer basket in a single layer with space between each piece for hot air circulation. Cook in 2 batches if your basket is under 6 quarts so nothing overlaps.'
      },
      {
        title: 'Air Fry at 400°F & Flip Halfway',
        instruction: 'Air fry at 400°F (205°C) for 5 minutes, flip each tender with tongs, and cook for 3 to 5 minutes more until the edges are deeply golden and an instant-read thermometer inserted into the thickest tender reads 165°F (74°C).',
        tip: 'Thin tenders finish in 8 minutes; thicker 2.5-ounce tenders take the full 10 minutes. Always check early with a digital thermometer.'
      },
      {
        title: 'Rest 3 Minutes Before Serving',
        instruction: 'Transfer the tenders to a plate, squeeze fresh lemon juice over top if desired, and rest for 3 minutes so the juices redistribute. Serve warm with Greek yogurt ranch, honey mustard, or pack into 4-day meal prep containers.'
      }
    ],
    proTips: [
      'Do not use aerosol cooking spray with soy lecithin directly on nonstick air fryer baskets—tossing the chicken in 1 1/2 tablespoons of pure avocado oil gives better browning and protects the basket coating.',
      'Want extra-crispy caramelized edges? Add 1/2 teaspoon of baking powder (aluminum-free) to the dry spice rub to raise surface pH and speed up browning.',
      'Turn this into a 50g+ protein meal by serving 4 tenders alongside roasted broccoli and a dipping cup of garlic-herb Greek yogurt ranch.',
      'For spicy Cajun or Buffalo tenders, add 1/2 teaspoon cayenne pepper to the rub or toss the hot cooked tenders in 2 tablespoons of warm Buffalo sauce right before serving.'
    ],
    faqs: [
      {
        question: 'How long do you cook naked chicken tenders in an air fryer at 400°F?',
        answer: 'Unbreaded chicken tenderloins take 8 to 10 minutes total at 400°F (205°C), flipped halfway at the 5-minute mark. Pull them as soon as the thickest piece hits 165°F (74°C) on an instant-read thermometer so they stay juicy.'
      },
      {
        question: 'How do you keep unbreaded air fryer chicken tenders juicy instead of dry?',
        answer: 'Two rules prevent dryness: coat them lightly in oil so the surface seals quickly, and never cook past 165°F internal temperature. Letting them rest 3 minutes after cooking locks the juices inside before slicing.'
      },
      {
        question: 'Can I cook frozen naked chicken tenders in the air fryer?',
        answer: 'Yes. Place raw frozen unbreaded tenders in a single layer at 380°F (193°C) for 5 minutes to thaw the exterior, brush with oil and the spice rub, then air fry at 400°F (205°C) for 8 to 10 more minutes until they reach 165°F inside.'
      },
      {
        question: 'How do you reheat air fryer chicken tenders for meal prep without drying them out?',
        answer: 'Skip the microwave, which turns lean chicken rubbery. Reheat in the air fryer at 360°F (182°C) for just 3 to 4 minutes until warmed through—the edges re-crisp while the center stays tender.'
      }
    ],
    ratingValue: 0,
    ratingCount: 0,
    views: 0,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-12-22T11:30:00Z',
    updatedAt: '2026-12-22T11:30:00Z',
    seoTitle: 'Crispy Naked Air Fryer Chicken Tenders (No Breading, 10m)',
    seoDescription: 'Juicy, golden naked air fryer chicken tenders with no breading, 42g protein, and 2g carbs. Ready in 10 minutes at 400°F with exact internal temp & reheat tips.',
    focusKeyword: 'naked air fryer chicken tenders',
    featured: false
  },
  {
    id: 'rec-greek-chicken-bowls',
    slug: 'air-fryer-greek-chicken-meal-prep-bowls',
    title: 'Juicy Air Fryer Greek Chicken Meal Prep Bowls (46g Protein)',
    shortTitle: 'Greek Chicken Bowls',
    excerpt: 'Charred lemon-oregano air fryer Greek chicken meal prep bowls packed with 46g protein, crisp Mediterranean veggies, fluffy rice, and creamy Greek yogurt tzatziki in 18 minutes.',
    intro: 'These air fryer Greek chicken meal prep bowls give you restaurant-style souvlaki char without firing up a grill or eating dry reheated chicken on Thursday. Cubed chicken breast tossed in a quick lemon, garlic, olive oil, and dried oregano marinade cooks at 400°F in just 10 minutes for golden caramelized edges and tender centers. Paired with fluffy basmati rice, crisp cucumber-tomato salad, tangy crumbled feta, and a high-protein Greek yogurt tzatziki, each bowl delivers 46g of protein for 475 calories and stays fresh for 4 full workdays.',
    whyItWorks: [
      'Cutting chicken breast into uniform 1 1/4-inch cubes doubles the seasoned surface area so every bite gets smoky lemon-oregano char in 10 minutes at 400°F.',
      'A short 10- to 15-minute lemon marinade flavors the outside brightly without breaking down the muscle fibers—marinating chicken breast in heavy lemon juice overnight turns the texture chalky.',
      'High-heat air frying (400°F / 205°C) with 1 1/2 tablespoons of olive oil locks in moisture while crisping the edges, and pulling right at 165°F keeps the cubes juicy after reheating.',
      'Storing the cold cucumber-tomato salad and Greek yogurt tzatziki in a separate cup inside your meal prep container lets you reheat only the chicken and rice so nothing ever turns soggy.'
    ],
    category: 'chicken',
    tags: [
      'air fryer greek chicken',
      'greek chicken meal prep bowls',
      'high protein meal prep',
      'mediterranean chicken bowls',
      'healthy air fryer lunch'
    ],
    image: 'https://images.mealmasterpiece.com/recipes/greek-chicken-meal-prep-bowls.webp',
    imageAlt: 'Two glass meal prep bowls filled with herb-charred air fryer Greek chicken bites, fluffy basmati rice, diced cucumber, cherry tomatoes, red onion, crumbled feta, and creamy tzatziki sauce',
    prepMinutes: 8,
    cookMinutes: 10,
    totalMinutes: 18,
    servings: 4,
    airFryerTempF: 400,
    airFryerTempC: 205,
    difficulty: 'Easy',
    mealPrepDays: 4,
    reheatInstructions: 'Pack the cooled Greek chicken and rice in 4 airtight glass containers and keep the cucumber-tomato salad and tzatziki in small lidded cups. Store up to 4 days in the fridge. Reheat the chicken and rice in the air fryer at 360°F (182°C) for 3 minutes (or microwave 60–75 seconds with a splash of water), then top with cold veggies, feta, and tzatziki.',
    nutrition: {
      calories: 475,
      protein: 46,
      carbs: 31,
      fat: 12,
      fiber: 4,
      sodiumMg: 610
    },
    ingredients: [
      { amount: 2, unit: 'lbs (907 g)', item: 'boneless skinless chicken breasts', note: 'cut into even 1 1/4-inch cubes' },
      { amount: 1.5, unit: 'tbsp', item: 'extra-virgin olive oil' },
      { amount: 2, unit: 'tbsp', item: 'fresh lemon juice', note: 'plus 1 tsp grated lemon zest' },
      { amount: 3, unit: 'cloves', item: 'fresh garlic', note: 'finely minced (or 1 tsp garlic powder)' },
      { amount: 2, unit: 'tsp', item: 'dried Greek oregano' },
      { amount: 1, unit: 'tsp', item: 'smoked paprika' },
      { amount: 1.25, unit: 'tsp', item: 'kosher salt' },
      { amount: 0.5, unit: 'tsp', item: 'freshly cracked black pepper' },
      { amount: 2, unit: 'cups', item: 'cooked basmati rice or quinoa', note: '1/2 cup cooked per bowl' },
      { amount: 1.5, unit: 'cups', item: 'diced English cucumber' },
      { amount: 1, unit: 'cup', item: 'halved cherry tomatoes' },
      { amount: 0.25, unit: 'cup', item: 'thinly sliced red onion' },
      { amount: 0.25, unit: 'cup', item: 'crumbled reduced-fat feta cheese' },
      { amount: 0.5, unit: 'cup', item: '2% Greek yogurt tzatziki sauce', note: '2 tbsp per bowl' }
    ],
    steps: [
      {
        title: 'Cube & Toss in Lemon-Oregano Marinade',
        instruction: 'Pat the chicken breasts dry with paper towels and slice into uniform 1 1/4-inch cubes. Whisk the olive oil, fresh lemon juice, lemon zest, minced garlic, dried oregano, smoked paprika, kosher salt, and black pepper in a large bowl. Toss the chicken until every cube is glossy and coated, and let sit for 10 minutes while you prep the veggies.',
        tip: 'Do not marinate chicken breast in lemon juice for more than 2 hours—citrus acid starts curing the surface and makes lean chicken mushy.'
      },
      {
        title: 'Preheat Air Fryer to 400°F',
        instruction: 'Preheat your air fryer to 400°F (205°C) for 3 minutes. A hot basket immediately sears the outside of the chicken cubes for authentic Mediterranean char.'
      },
      {
        title: 'Air Fry Until Golden & 165°F Inside',
        instruction: 'Arrange the marinated Greek chicken in a single layer in the basket with tiny gaps between pieces (cook in 2 batches if your basket is under 6 quarts). Air fry at 400°F (205°C) for 9 to 11 minutes, shaking the basket halfway through at 5 minutes, until the edges are golden-charred and the largest cube reads 165°F (74°C) on an instant-read thermometer.',
        tip: 'Pull the basket promptly at 165°F and let the chicken rest 3 minutes so the juices stay locked inside.'
      },
      {
        title: 'Toss the Crisp Mediterranean Salad',
        instruction: 'While the chicken cooks, combine the diced English cucumber, halved cherry tomatoes, and thinly sliced red onion in a bowl with a tiny pinch of salt and oregano. Keep this chilled and undressed until serving so it stays crisp for 4 days.'
      },
      {
        title: 'Assemble 4 High-Protein Meal Prep Bowls',
        instruction: 'Divide the cooked basmati rice and warm charred Greek chicken evenly among 4 glass meal prep containers. Add the cucumber-tomato salad, crumbled feta, and a 2-tablespoon cup of creamy Greek yogurt tzatziki alongside a fresh lemon wedge.'
      }
    ],
    proTips: [
      'Want lower carbs (under 15g net carbs per bowl)? Swap the basmati rice for air-fried cauliflower rice or a bed of crisp romaine lettuce.',
      'Prefer even juicier dark meat? Boneless skinless chicken thighs work identically—just cook 1 to 2 minutes longer to 175°F internal temperature for ultra-tender results.',
      'Make a 2-minute homemade tzatziki by stirring 1/2 cup plain 2% Greek yogurt with 3 tablespoons grated squeezed cucumber, 1 teaspoon lemon juice, 1 tablespoon chopped fresh dill, a pinch of garlic powder, and salt.',
      'Pair leftover Greek chicken bites with warm pita or our crispy naked air fryer chicken tenders marinade rotation to keep weekday lunches exciting.'
    ],
    faqs: [
      {
        question: 'How long do you cook cubed Greek chicken in an air fryer at 400°F?',
        answer: 'Uniform 1 1/4-inch chicken breast cubes cook in 9 to 11 minutes at 400°F (205°C), shaken halfway at the 5-minute mark. Check the thickest piece with a digital thermometer and remove it as soon as it reaches 165°F (74°C).'
      },
      {
        question: 'Can I marinate the Greek chicken overnight before air frying?',
        answer: 'For chicken breast, keep lemon-heavy marinades to 10–60 minutes (maximum 2 hours) so the citrus acid does not turn the exterior chalky. If you want to prep the night before, coat the chicken in olive oil, garlic, oregano, paprika, and salt overnight, then toss in fresh lemon juice right before air frying.'
      },
      {
        question: 'How do you keep Greek chicken meal prep bowls from getting soggy in the fridge?',
        answer: 'Always let the hot chicken and rice cool for 10 minutes before sealing the lid, and pack the cucumber-tomato salad and tzatziki in separate mini cups inside the container so you only reheat the chicken and rice.'
      },
      {
        question: 'Can I use chicken thighs instead of chicken breasts for Greek bowls?',
        answer: 'Yes. Boneless skinless chicken thighs stay extra juicy for 4-day meal prep. Cube them the same size and air fry at 400°F for 11 to 13 minutes until they reach 175°F internal temperature.'
      }
    ],
    ratingValue: 0,
    ratingCount: 0,
    views: 0,
    author: 'Chef Maya Lin, RD',
    publishedAt: '2026-12-23T14:20:00Z',
    updatedAt: '2026-12-23T14:20:00Z',
    seoTitle: 'Juicy Air Fryer Greek Chicken Meal Prep Bowls (46g Protein)',
    seoDescription: 'Make juicy air fryer Greek chicken meal prep bowls in 18 minutes with 46g protein, lemon oregano marinade, crisp veggies, and creamy tzatziki for 4 days.',
    focusKeyword: 'air fryer greek chicken meal prep bowls',
    featured: false
  }
];
