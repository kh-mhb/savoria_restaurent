import React, { useState, useEffect } from 'react';
import { Star, Clock, Leaf, Flame } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  prepTime: number;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulated API call
  useEffect(() => {
    const fetchMenuItems = async () => {
      setLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockMenuData: MenuItem[] = [
        {
          id: 1,
          name: 'Truffle Risotto',
          description: 'Creamy arborio rice with black truffle, parmesan, and fresh herbs',
          price: 28,
          image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'mains',
          rating: 4.8,
          prepTime: 25,
          isVegetarian: true,
          isPopular: true
        },
        {
          id: 2,
          name: 'Grilled Salmon',
          description: 'Atlantic salmon with lemon butter sauce, seasonal vegetables',
          price: 32,
          image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'mains',
          rating: 4.9,
          prepTime: 20
        },
        {
          id: 3,
          name: 'Burrata Caprese',
          description: 'Fresh burrata, heirloom tomatoes, basil, balsamic glaze',
          price: 16,
          image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'appetizers',
          rating: 4.7,
          prepTime: 10,
          isVegetarian: true
        },
        {
          id: 4,
          name: 'Spicy Tuna Tartare',
          description: 'Fresh tuna, avocado, sriracha aioli, crispy wonton',
          price: 22,
          image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'appetizers',
          rating: 4.6,
          prepTime: 15,
          isSpicy: true
        },
        {
          id: 5,
          name: 'Chocolate Lava Cake',
          description: 'Warm chocolate cake with molten center, vanilla ice cream',
          price: 12,
          image: 'https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'desserts',
          rating: 4.9,
          prepTime: 15,
          isPopular: true
        },
        {
          id: 6,
          name: 'Tiramisu',
          description: 'Classic Italian dessert with mascarpone and espresso',
          price: 10,
          image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'desserts',
          rating: 4.5,
          prepTime: 5
        },
        {
          id: 7,
          name: 'Wagyu Beef Steak',
          description: 'Premium wagyu beef, garlic mashed potatoes, red wine jus',
          price: 65,
          image: 'https://images.pexels.com/photos/299347/pexels-photo-299347.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'mains',
          rating: 4.9,
          prepTime: 30,
          isPopular: true
        },
        {
          id: 8,
          name: 'Craft Beer Selection',
          description: 'Local craft beers on tap, ask your server for today\'s selection',
          price: 8,
          image: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          category: 'drinks',
          rating: 4.4,
          prepTime: 2
        }
      ];

      setMenuItems(mockMenuData);
      setLoading(false);
    };

    fetchMenuItems();
  }, []);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Carefully crafted dishes using the finest ingredients and culinary expertise
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-amber-100 hover:text-amber-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-600 border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.isPopular && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Popular
                      </span>
                    )}
                    {item.isVegetarian && (
                      <Leaf className="w-6 h-6 text-green-500 bg-white rounded-full p-1" />
                    )}
                    {item.isSpicy && (
                      <Flame className="w-6 h-6 text-red-500 bg-white rounded-full p-1" />
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-2xl font-bold text-amber-600">${item.price}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{item.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.prepTime} min</span>
                      </div>
                    </div>
                    <button className="bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;