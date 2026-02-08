export const INITIAL_PRODUCTS = [
    // ANTOJITOS (Jueves - Viernes)
    { id: 1, name: "Pambazo Tradicional", price: 35, category: "antojitos", available_days: [4, 5], active: true },
    { id: 2, name: "Tostada de Pata", price: 35, category: "antojitos", available_days: [4, 5], active: true },
    { id: 3, name: "Tostada de Pollo", price: 35, category: "antojitos", available_days: [4, 5], active: true },
    { id: 4, name: "Orden de Chalupas (5)", price: 25, category: "antojitos", available_days: [4, 5], active: true },
    { id: 5, name: "Pelona de Carne", price: 40, category: "antojitos", available_days: [4, 5], active: true },

    // TACOS PLACEROS (Sábado - Domingo)
    { id: 6, name: "Taco de Milanesa", price: 70, category: "tacos", available_days: [6, 0], active: true },
    { id: 7, name: "Taco de Pata", price: 70, category: "tacos", available_days: [6, 0], active: true },
    { id: 8, name: "Taco de Chile Relleno", price: 70, category: "tacos", available_days: [6, 0], active: true },
    { id: 9, name: "Taco de Huazontle", price: 70, category: "tacos", available_days: [6, 0], active: true },
    { id: 10, name: "Taco de Bistec Encebollado", price: 60, category: "tacos", available_days: [6, 0], active: true },
    { id: 11, name: "Taco de Papa con Longaniza", price: 50, category: "tacos", available_days: [6, 0], active: true },
    { id: 12, name: "Taco de Huevo", price: 45, category: "tacos", available_days: [6, 0], active: true },

    // BEBIDAS (Todos los días)
    { id: 13, name: "Agua de Jamaica 1L", price: 30, category: "bebidas", available_days: [0, 1, 2, 3, 4, 5, 6], active: true },
    { id: 14, name: "Agua de Jamaica 1/2L", price: 15, category: "bebidas", available_days: [0, 1, 2, 3, 4, 5, 6], active: true },
    { id: 15, name: "Refresco", price: 25, category: "bebidas", available_days: [0, 1, 2, 3, 4, 5, 6], active: true },
];

// 0 = Dom, 1 = Lun, ... 4 = Jue, 5 = Vie, 6 = Sab
