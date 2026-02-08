export const DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export const getCurrentDay = () => new Date().getDay();

export const isProductAvailableToday = (product, dayOverride = null) => {
    const today = dayOverride !== null ? dayOverride : getCurrentDay();
    return product.available_days.includes(today);
};

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
    }).format(amount);
};
