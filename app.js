// ------------------ Recipe Data ------------------
// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
    console.log("RecipeApp initializing...");

    // ------------------ Recipe Data ------------------
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: [
                "Spaghetti",
                "Eggs",
                "Parmesan",
                "Pancetta",
                "Black pepper"
            ],
            steps: [
                "Boil pasta",
                "Cook pancetta",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Beat eggs with parmesan",
                        "Mix with pancetta"
                    ]
                },
                "Combine pasta with sauce",
                "Serve hot"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in spiced sauce.",
            category: "curry",
            ingredients: [
                "Chicken",
                "Yogurt",
                "Garam masala",
                "Tomato puree",
                "Cream"
            ],
            steps: [
                "Marinate chicken",
                "Cook chicken in oven",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Sauté onions and garlic",
                        "Add tomato puree",
                        "Add cream and spices"
                    ]
                },
                "Combine chicken with sauce",
                "Garnish and serve"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery French pastries.",
            category: "baking",
            ingredients: [
                "Flour",
                "Butter",
                "Yeast",
                "Milk",
                "Sugar",
                "Salt"
            ],
            steps: [
                "Prepare dough",
                "Layer with butter",
                {
                    text: "Fold dough multiple times",
                    substeps: [
                        "First fold",
                        "Second fold",
                        "Third fold"
                    ]
                },
                "Shape croissants",
                "Bake until golden"
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables and feta.",
            category: "salad",
            ingredients: [
                "Tomatoes",
                "Cucumber",
                "Feta cheese",
                "Olives",
                "Olive oil"
            ],
            steps: [
                "Chop vegetables",
                "Mix vegetables in a bowl",
                "Add feta and olives",
                "Drizzle olive oil",
                "Serve fresh"
            ]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Beef wrapped in pastry.",
            category: "meat",
            ingredients: [
                "Beef fillet",
                "Mushrooms",
                "Puff pastry",
                "Eggs",
                "Mustard"
            ],
            steps: [
                "Sear beef fillet",
                "Prepare mushroom duxelles",
                "Wrap beef with pastry",
                "Bake in oven",
                "Rest and serve"
            ]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Quick mixed vegetables.",
            category: "vegetarian",
            ingredients: [
                "Broccoli",
                "Carrots",
                "Bell peppers",
                "Soy sauce",
                "Garlic"
            ],
            steps: [
                "Chop vegetables",
                "Heat pan with oil",
                "Stir fry vegetables",
                "Add soy sauce and seasoning",
                "Serve hot"
            ]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai noodles with sauce.",
            category: "noodles",
            ingredients: [
                "Rice noodles",
                "Tofu",
                "Eggs",
                "Tamarind paste",
                "Peanuts"
            ],
            steps: [
                "Soak noodles",
                "Cook tofu and eggs",
                {
                    text: "Prepare sau
