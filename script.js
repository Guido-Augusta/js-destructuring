// --- Step 2: Practice Array Destructuring ---
console.log("--- Array Destructuring ---");

const coordinates = [10, 20, 30, 40];

// Basic destructuring + skipping elements
const [x, , , w] = coordinates;

console.log(`X: ${x}, W: ${w}`); // Output: X: 10, W: 40


// --- Step 3: Practice Object Destructuring ---
console.log("\n--- Object Destructuring ---");

const movie = {
    title: "Inception",
    year: 2010,
    director: "Christopher Nolan"
};

// Extracting properties
const { title, director } = movie;

console.log(`${title} was directed by ${director}.`);


// --- Step 4: Use Advanced Destructuring ---
console.log("\n--- Advanced Destructuring ---");

const userProfile = {
    id: 55,
    info: {
        firstName: "Guido",
        lastName: "Augusta"
    },
    tags: ["developer", "designer"]
};

// 1. Nested Destructuring: Extracting firstName from inside info
// 2. Renaming: renaming firstName to fName
// 3. Default Values: setting a default for 'role' if it doesn't exist
const {
    info: { firstName: fName },
    role = "Contributor"
} = userProfile;

console.log(`First Name: ${fName}`);
console.log(`Role: ${role}`);


// --- Step 5: Use Destructuring in Functions ---
console.log("\n--- Destructuring in Functions ---");

const product = {
    itemName: "Mechanical Keyboard",
    price: 150,
    stock: 12
};

function displayProduct({ itemName, price }) {
    console.log(`Product: ${itemName} costs $${price}`);
}

displayProduct(product);