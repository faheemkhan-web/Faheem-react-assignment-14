export const products = [
    { id: '1', name: 'Laptop', price: 749, description: 'High performance laptop for work and gaming.', featured: true },
    { id: '2', name: 'Smartphone', price: 499, description: 'Sleek smartphone with a vivid display and long battery life.', featured: true },
    { id: '3', name: 'Headphones', price: 129, description: 'Noise-cancelling headphones with crisp sound quality.', featured: false },
    { id: '4', name: 'Smart Watch', price: 199, description: 'Fitness-ready smart watch with message alerts.', featured: false },
];

export function getProductById(id) {
    return products.find((product) => product.id === id);
}
