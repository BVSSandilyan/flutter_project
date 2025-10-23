export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'drinks' | 'main-course' | 'street-food' | 'desserts' | 'healthy' | 'breakfast' | 'mocktails' | 'merchandise' | 'starters' | 'soups-salads' | 'pasta-noodles' | 'sandwiches-burgers' | 'pizzas' | 'combos' | 'ice-creams';
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  email: string;
  name: string;
}
