import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { properties, propertyTypes, cities } from '../config/realEstateData';

const Properties = () => {
  const [selectedType, setSelectedType] = useState('All Properties');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [priceRange, setPriceRange] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProperties = properties.filter(property => {
    const matchesType = selectedType === 'All Properties' || property.type === selectedType;
    const matchesCity = selectedCity === 'All Cities' || property.location.includes(selectedCity);
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (priceRange === 'under5') matchesPrice = property.priceValue < 50000000;
    else if (priceRange === '5to10') matchesPrice = property.priceValue >= 50000000 && property.priceValue < 100000000;
    else if (priceRange === '10to20') matchesPrice = property.priceValue >= 100000000 && property.priceValue < 200000000;
    else if (priceRange === 'above20') matchesPrice = property.priceValue >= 200000000;

    return matchesType && matchesCity && matchesPrice && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-64 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white">
        <div className="text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Our Properties</h1>
          <p className="text-xl">Discover your perfect property from our exclusive collection</p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
              />
            </div>

            {/* Property Type */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
            >
              {propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* City */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
            >
              <option value="All Cities">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>

            {/* Price Range */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
            >
              <option value="all">All Prices</option>
              <option value="under5">Under ₹5 Cr</option>
              <option value="5to10">₹5 Cr - ₹10 Cr</option>
              <option value="10to20">₹10 Cr - ₹20 Cr</option>
              <option value="above20">Above ₹20 Cr</option>
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-center bg-gold text-white rounded-lg px-4 py-3 font-semibold">
              {filteredProperties.length} Properties
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-600">No properties found matching your criteria</p>
              <button
                onClick={() => {
                  setSelectedType('All Properties');
                  setSelectedCity('All Cities');
                  setPriceRange('all');
                  setSearchTerm('');
                }}
                className="mt-4 text-gold hover:text-yellow-600 font-semibold"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {property.status}
                    </div>
                    <div className="absolute top-4 right-4 bg-gold text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {property.type}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin size={16} className="mr-1" />
                      <span>{property.location}</span>
                    </div>
                    <div className="flex items-center justify-between mb-4 text-gray-600">
                      {property.bedrooms && (
                        <div className="flex items-center gap-1">
                          <Bed size={18} />
                          <span>{property.bedrooms} Beds</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Bath size={18} />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Maximize size={18} />
                        <span>{property.area}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-gold">{property.price}</div>
                      <Link
                        to={`/property/${property.id}`}
                        className="text-primary hover:text-gold transition font-semibold"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Properties;
