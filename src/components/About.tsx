import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, number: '15+', label: 'Awards Won', color: 'text-yellow-500' },
    { icon: Users, number: '50K+', label: 'Happy Customers', color: 'text-blue-500' },
    { icon: Clock, number: '10+', label: 'Years Experience', color: 'text-green-500' },
    { icon: Heart, number: '200+', label: 'Recipes', color: 'text-red-500' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2014 with a passion for exceptional cuisine, Savoria has become 
              a culinary destination where traditional flavors meet modern innovation. 
              Our journey began with a simple mission: to create unforgettable dining 
              experiences using the finest ingredients and time-honored techniques.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Led by our award-winning chef team, we've crafted a menu that celebrates 
              both local ingredients and international inspirations. Every dish tells 
              a story, and every meal creates lasting memories.
            </p>
            
            {/* Statistics */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center p-4 rounded-lg bg-gray-50">
                    <IconComponent className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
            
            <button className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors">
              Learn More About Us
            </button>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Chef preparing food"
                className="w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              <img
                src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop"
                alt="Restaurant interior"
                className="w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-4 mt-8">
              <img
                src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop"
                alt="Fresh ingredients"
                className="w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              <img
                src="https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Kitchen team"
                className="w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
          </div>
        </div>

        {/* Chef Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Meet Our Head Chef</h3>
          <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="mx-auto">
                <img
                  src="https://images.pexels.com/photos/2888150/pexels-photo-2888150.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                  alt="Head Chef"
                  className="w-48 h-48 rounded-full object-cover shadow-lg mx-auto"
                />
              </div>
              <div className="md:col-span-2 text-left">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Maria Rodriguez</h4>
                <p className="text-amber-600 font-semibold mb-4">Executive Chef & Owner</p>
                <p className="text-gray-600 leading-relaxed">
                  "With over 15 years of culinary experience across three continents, 
                  I bring together the best of traditional techniques with contemporary 
                  innovation. My philosophy is simple: respect the ingredients, honor 
                  the traditions, and never stop pushing boundaries."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;