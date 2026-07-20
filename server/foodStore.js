// foodStore.js
// In-memory singleton containing food data

class FoodStore {

    constructor() {

        this.foods = [
            { id: 1, name: "Pizza", price: 12.99 },
            { id: 2, name: "Burger", price: 9.99 },
            { id: 3, name: "Pasta", price: 14.99 },
            { id: 4, name: "Salad", price: 7.99 },
            { id: 5, name: "Tacos", price: 10.99 }
        ];
    }

    // Return all foods
    getAll() {
        return this.foods;
    }

}

// Export only one instance (Singleton)
module.exports = new FoodStore();