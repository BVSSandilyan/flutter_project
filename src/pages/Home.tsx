import { useNavigate } from 'react-router-dom';
import { Coffee, UtensilsCrossed, IceCream, ShoppingBag, Salad, Croissant, Martini, ChefHat } from 'lucide-react';
import CategoryCard from '@/components/CategoryCard';
import Navbar from '@/components/Navbar';
import heroImage from '@/assets/hero-food.jpg';
import drinksImage from '@/assets/category-drinks.jpg';
import dessertsImage from '@/assets/category-desserts.jpg';
import merchImage from '@/assets/category-merchandise.jpg';
import mainCourseImage from '@/assets/category-main-course.jpg';
import streetFoodImage from '@/assets/category-street-food.jpg';
import healthyImage from '@/assets/category-healthy.jpg';
import breakfastImage from '@/assets/category-breakfast.jpg';
import mocktailsImage from '@/assets/category-mocktails.jpg';

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    { title: 'Drinks', image: drinksImage, icon: Coffee, path: '/menu/drinks' },
    { title: 'Main Course', image: mainCourseImage, icon: ChefHat, path: '/menu/main-course' },
    { title: 'Street Food', image: streetFoodImage, icon: UtensilsCrossed, path: '/menu/street-food' },
    { title: 'Desserts', image: dessertsImage, icon: IceCream, path: '/menu/desserts' },
    { title: 'Healthy', image: healthyImage, icon: Salad, path: '/menu/healthy' },
    { title: 'Breakfast', image: breakfastImage, icon: Croissant, path: '/menu/breakfast' },
    { title: 'Mocktails', image: mocktailsImage, icon: Martini, path: '/menu/mocktails' },
    { title: 'Merchandise', image: merchImage, icon: ShoppingBag, path: '/menu/merchandise' },
    { title: 'Starters', image: drinksImage, icon: UtensilsCrossed, path: '/menu/starters' },
    { title: 'Soups & Salads', image: healthyImage, icon: Salad, path: '/menu/soups-salads' },
    { title: 'Pasta & Noodles', image: mainCourseImage, icon: ChefHat, path: '/menu/pasta-noodles' },
    { title: 'Burgers', image: streetFoodImage, icon: UtensilsCrossed, path: '/menu/sandwiches-burgers' },
    { title: 'Pizzas', image: dessertsImage, icon: UtensilsCrossed, path: '/menu/pizzas' },
    { title: 'Combos', image: mainCourseImage, icon: ChefHat, path: '/menu/combos' },
    { title: 'Ice Creams', image: dessertsImage, icon: IceCream, path: '/menu/ice-creams' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Delicious food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Delicious Food,<br />
                <span className="text-primary">Delivered Fast</span>
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Order from our carefully curated menu and enjoy restaurant-quality meals at your doorstep
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse Our Menu</h2>
          <p className="text-lg text-muted-foreground">Choose from our delicious categories</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              image={category.image}
              icon={category.icon}
              onClick={() => navigate(category.path)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
