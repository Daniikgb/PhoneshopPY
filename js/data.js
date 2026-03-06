const products = [
    // Smartphones - Apple
    { id: 1, name: "iPhone 15 Pro Max 256GB", price: 8900000, category: "Smartphones", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: true, description: "Diseño de titanio, chip A17 Pro, botón de Acción, cámara principal de 48MP." },
    { id: 14, name: "iPhone 14 Pro 128GB", price: 7200000, category: "Smartphones", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: false, description: "Pantalla Super Retina XDR con ProMotion, Dynamic Island, A16 Bionic." },
    { id: 13, name: "iPhone 15 128GB", price: 6800000, category: "Smartphones", image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: true, description: "Dynamic Island, cámara principal de 48MP, conector USB-C, diseño de aluminio." },
    { id: 15, name: "iPhone 13 128GB", price: 5200000, category: "Smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: false, discount: 200000, description: "Sistema de cámaras avanzado, chip A15 Bionic, diseño resistente." },
    { id: 17, name: "iPhone 11 64GB", price: 2500000, category: "Smartphones", image: "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: false, discount: 300000, description: "El clásico de Apple, excelente relación calidad-precio. Cámaras duales." },

    // Smartphones - Samsung & Android
    { id: 2, name: "Samsung Galaxy S24 Ultra", price: 9500000, category: "Smartphones", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=600", brand: "Samsung", featured: true, description: "Snapdragon 8 Gen 3 para Galaxy, marco de titanio, funciones Galaxy AI, S Pen incluido." },
    { id: 16, name: "Samsung Galaxy S23 Ultra", price: 7500000, category: "Smartphones", image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=600", brand: "Samsung", featured: false, description: "Cámara Nightography mejorada, procesador Snapdragon 8 Gen 2, incluye S Pen." },
    { id: 3, name: "Xiaomi 14 Pro 512GB", price: 6500000, category: "Smartphones", image: "https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&q=80&w=600", brand: "Xiaomi", featured: false, description: "Óptica Leica, carga ultrarrápida, pantalla AMOLED a 120Hz." },
    { id: 19, name: "Motorola Edge 40", price: 3200000, category: "Smartphones", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600", brand: "Motorola", featured: false, description: "Diseño elegante con pantalla pOLED curva y resistencia al agua." },

    // Accessories
    { id: 4, name: "Apple AirPods Pro (2da Gen)", price: 1800000, category: "Accesorios", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: true, description: "Cancelación Activa de Ruido, Audio Adaptativo, USB-C, Audio Espacial." },
    { id: 20, name: "Samsung Galaxy Buds2 Pro", price: 1200000, category: "Accesorios", image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&q=80&w=600", brand: "Samsung", featured: true, description: "Audio Hi-Fi de 24 bits, diseño ergonómico y Cancelación Activa de Ruido." },
    { id: 5, name: "Samsung Galaxy Watch 6 Classic", price: 2500000, category: "Accesorios", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600", brand: "Samsung", featured: false, description: "Bisel rotatorio, seguimiento de ECG y sueño, cristal de zafiro." },

    // Electronics
    { id: 21, name: "Apple iPad Air M1 (5ta Gen)", price: 5400000, category: "Electrónica", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: true, discount: 300000, description: "Increíble chip M1 de Apple, pantalla Liquid Retina de 10.9 pulgadas con True Tone." },
    { id: 7, name: "Apple MacBook Pro 16\" (M3 Max)", price: 25000000, category: "Electrónica", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600", brand: "Apple", featured: true, description: "Rendimiento asombroso con el chip M3 Max, pantalla Liquid Retina XDR, hasta 22h de batería." },
    { id: 8, name: "Consola PlayStation 5 Slim", price: 3800000, category: "Electrónica", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=600", brand: "Sony", featured: false, discount: 350000, description: "Velocidad de la luz y juegos increíbles con el control DualSense táctil." },
    { id: 6, name: "Auriculares Sony WH-1000XM5", price: 2800000, category: "Electrónica", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600", brand: "Sony", featured: false, description: "Auriculares con cancelación de ruido, excelente calidad de sonido inmersiva." },

    // Perfumes
    { id: 9, name: "Dior Sauvage Eau de Parfum", price: 1100000, category: "Perfumes", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600", brand: "Dior", featured: false, description: "Una interpretación concentrada que combina frescura extrema con tonos cálidos." },
    { id: 10, name: "Chanel Bleu de Chanel", price: 1200000, category: "Perfumes", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600", brand: "Chanel", featured: false, description: "Una fragancia amaderada aromática con una estela cautivadora y masculina." },
];

const categories = ["Todos", "Smartphones", "Accesorios", "Electrónica", "Perfumes", "Ofertas Especiales"];
const brands = ["Todos", "Apple", "Samsung", "Xiaomi", "Motorola", "Sony", "Dior", "Chanel"];
