// Product data - acts as our "database"
const products = [
    // Perfumes
    {
        id: 1,
        name: "Chanel Coco Mademoiselle",
        category: "Perfume",
        price: 125.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "A timeless fragrance with notes of orange, rose, and patchouli. Perfect for evening wear."
    },
    {
        id: 2,
        name: "Dior Sauvage",
        category: "Perfume",
        price: 98.50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "A fresh and masculine scent with bergamot and ambroxan notes."
    },
    {
        id: 3,
        name: "Gucci Bloom",
        category: "Perfume",
        price: 110.75,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "A floral fragrance featuring jasmine, tuberose, and Rangoon creeper."
    },
    
    // Shampoos
    {
        id: 4,
        name: "Olaplex No. 4 Bond Maintenance",
        category: "Shampoo",
        price: 28.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Repairs damaged hair and prevents future breakage. Professional grade formula."
    },
    {
        id: 5,
        name: "Kérastase Resistance Bain Force Architecte",
        category: "Shampoo",
        price: 32.50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Strengthens weakened hair and reconstructs fiber from within."
    },
    {
        id: 6,
        name: "Moroccanoil Hydrating Shampoo",
        category: "Shampoo",
        price: 26.75,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Infused with argan oil to nourish and hydrate all hair types."
    },
    
    // Soaps
    {
        id: 7,
        name: "L'Occitane Shea Butter Soap",
        category: "Soap",
        price: 8.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Rich shea butter formula that moisturizes and softens skin."
    },
    {
        id: 8,
        name: "Dr. Bronner's Lavender Soap",
        category: "Soap",
        price: 12.50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Organic and fair trade lavender soap with pure essential oils."
    },
    {
        id: 9,
        name: "French Milled Soap Set",
        category: "Soap",
        price: 24.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Luxurious triple-milled soap with long-lasting fragrance."
    },
    
    // Skincare
    {
        id: 10,
        name: "La Mer Crème de la Mer",
        category: "Skincare",
        price: 170.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "The iconic moisturizing cream that transforms skin texture and appearance."
    },
    {
        id: 11,
        name: "SK-II Facial Treatment Essence",
        category: "Skincare",
        price: 119.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Pitera-rich essence that improves skin clarity and radiance."
    },
    {
        id: 12,
        name: "The Ordinary Niacinamide 10%",
        category: "Skincare",
        price: 5.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8pbDtRAVuigGobRx3M4s1Dk51sn9VKMgfA&s",
        description: "Reduces blemishes and congestion while minimizing pores."
    }
];

// Functions to work with products
function getAllProducts() {
    return products;
}

function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

function getProductsByCategory(category) {
    if (category === 'all' || !category) {
        return products;
    }
    return products.filter(product => product.category === category);
}

function getFeaturedProducts() {
    // Return first 4 products as featured
    return products.slice(0, 4);
}

function getCategories() {
    const categories = [...new Set(products.map(product => product.category))];
    return categories;
}