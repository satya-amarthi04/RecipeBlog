export const mockRecipes = [
  {
    sys: { id: '1' },
    fields: {
      title: 'Classic Spaghetti Carbonara',
      slug: 'spaghetti-carbonara',
      description: 'Authentic Italian pasta dish with creamy egg sauce, crispy bacon, and pecorino cheese.',
      difficulty: 'Easy',
      cookingTime: 20,
      cuisine: 'Italian',
      isFeatured: true,
      ingredients: ['400g spaghetti', '200g guanciale or bacon', '4 eggs', '100g pecorino romano cheese', 'Black pepper', 'Salt'],
      instructions: '<p>Cook pasta. Fry bacon until crispy. Mix eggs with cheese. Combine all together off heat.</p>'
    }
  },
  {
    sys: { id: '2' },
    fields: {
      title: 'Thai Green Curry',
      slug: 'thai-green-curry',
      description: 'Fragrant and spicy green curry with coconut milk, fresh herbs, and vegetables.',
      difficulty: 'Medium',
      cookingTime: 30,
      cuisine: 'Thai',
      isFeatured: true,
      ingredients: ['400ml coconut milk', '3 tbsp green curry paste', '300g chicken', 'Fresh basil', 'Thai chilies', 'Lime juice'],
      instructions: '<p>Sauté curry paste. Add coconut milk and chicken. Simmer 15 mins. Add herbs and lime.</p>'
    }
  },
  {
    sys: { id: '3' },
    fields: {
      title: 'Homemade Chocolate Cake',
      slug: 'chocolate-cake',
      description: 'Rich, moist chocolate cake perfect for celebrations and special occasions.',
      difficulty: 'Medium',
      cookingTime: 45,
      cuisine: 'Dessert',
      isFeatured: false,
      ingredients: ['200g flour', '100g cocoa powder', '200g sugar', '3 eggs', '100ml oil', '200ml milk'],
      instructions: '<p>Mix dry ingredients. Add wet ingredients. Bake at 180°C for 35-40 minutes.</p>'
    }
  },
  {
    sys: { id: '4' },
    fields: {
      title: 'Greek Moussaka',
      slug: 'greek-moussaka',
      description: 'Layered eggplant and meat sauce topped with creamy béchamel sauce.',
      difficulty: 'Hard',
      cookingTime: 75,
      cuisine: 'Greek',
      isFeatured: true,
      ingredients: ['2 eggplants', '500g ground beef', '400ml béchamel', 'Tomato sauce', 'Parmesan cheese', 'Olive oil'],
      instructions: '<p>Layer eggplants and meat sauce. Top with béchamel. Bake at 180°C for 45 minutes.</p>'
    }
  },
  {
    sys: { id: '5' },
    fields: {
      title: 'Spicy Tacos Al Pastor',
      slug: 'tacos-al-pastor',
      description: 'Marinated pork tacos with pineapple, cilantro, and a crispy exterior.',
      difficulty: 'Medium',
      cookingTime: 35,
      cuisine: 'Mexican',
      isFeatured: false,
      ingredients: ['500g pork shoulder', 'Dried chilies', 'Pineapple', 'Corn tortillas', 'Cilantro', 'Onion'],
      instructions: '<p>Marinate pork in chile sauce. Grill until caramelized. Serve with pineapple and cilantro.</p>'
    }
  },
  {
    sys: { id: '6' },
    fields: {
      title: 'Salmon Teriyaki',
      slug: 'salmon-teriyaki',
      description: 'Glazed salmon with sweet and savory teriyaki sauce, served with steamed rice.',
      difficulty: 'Easy',
      cookingTime: 25,
      cuisine: 'Japanese',
      isFeatured: false,
      ingredients: ['2 salmon fillets', '3 tbsp soy sauce', '2 tbsp mirin', '1 tbsp sugar', 'Ginger', 'Sesame seeds'],
      instructions: '<p>Prepare glaze. Pan-fry salmon. Brush with glaze. Cook 4 mins per side.</p>'
    }
  }
]
