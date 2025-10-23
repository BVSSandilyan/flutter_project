import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MenuItemCard from '@/components/MenuItemCard';
import Navbar from '@/components/Navbar';
import { menuItems } from '@/data/menuItems';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { MenuItem } from '@/types/menu';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

const Menu = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { addToCart } = useCart();

  const filteredItems = menuItems.filter((item) => item.category === category);
  const categoryTitle = category?.charAt(0).toUpperCase() + category?.slice(1);

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    toast.success(`Added ${item.name} to cart!`);
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/home')}>
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{categoryTitle}</h1>
            <p className="text-muted-foreground mt-1">{filteredItems.length} items available</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </div>
      </div>

      {/* Item Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-md">
          {selectedItem && (
            <>
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedItem.name}</DialogTitle>
                <DialogDescription className="text-base pt-2">
                  {selectedItem.description}
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center justify-between pt-4">
                <p className="text-3xl font-bold text-primary">
                  ₹{selectedItem.price.toFixed(0)}
                </p>
                <Button size="lg" onClick={() => handleAddToCart(selectedItem)}>
                  Add to Cart
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Menu;
