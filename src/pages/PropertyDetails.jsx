import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize, MapPin, Phone, Mail, ArrowLeft, Check } from 'lucide-react';
import { properties, companyInfo } from '../config/realEstateData';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Property Not Found</h2>
          <Link to="/properties" className="text-gold hover:text-yellow-600">
                ← Back to Properties
              </Link>
            </div>
          </div>
        );
      }
    
      const gallery = property.gallery || [property.image];
    
      return (
        <div className="min-h-screen bg-gray-50">
          {/* Back Button */}
          <div className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <Link to="/properties" className="inline-flex items-center text-primary hover:text-gold transition">
                <ArrowLeft size={20} className="mr-2" />
                Back to Properties
              </Link>
            </div>
          </div>
    
          {/* Property Details */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Images & Details */}
              <div className="lg:col-span-2 space-y-8">
                {/* Main Image */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative h-96 rounded-2xl overflow-hidden"
                >
                  <img
                    src={gallery[selectedImage]}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white px-4 py-2 rounded-full font-semibold">
                    {property.status}
                  </div>
                  <div className="absolute top-4 right-4 bg-gold text-white px-4 py-2 rounded-full font-semibold">
                    {property.type}
                  </div>
                </motion.div>
    
                {/* Gallery Thumbnails */}
                {gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-4">
                    {gallery.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`h-24 rounded-lg overflow-hidden ${
                          selectedImage === index ? 'ring-4 ring-gold' : ''
                        }`}
                      >
                        <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
    
                {/* Property Info */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h1 className="text-4xl font-display font-bold text-primary mb-4">
                    {property.title}
                  </h1>
                  <div className="flex items-center text-gray-600 mb-6">
                    <MapPin size={20} className="mr-2" />
                    <span className="text-lg">{property.location}</span>
                  </div>
    
                  <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b">
                    {property.bedrooms && (
                      <div className="text-center">
                        <Bed size={32} className="mx-auto mb-2 text-gold" />
                        <div className="text-2xl font-bold text-primary">{property.bedrooms}</div>
                        <div className="text-gray-600">Bedrooms</div>
                      </div>
                    )}
                    <div className="text-center">
                      <Bath size={32} className="mx-auto mb-2 text-gold" />
                      <div className="text-2xl font-bold text-primary">{property.bathrooms}</div>
                      <div className="text-gray-600">Bathrooms</div>
                    </div>
                    <div className="text-center">
                      <Maximize size={32} className="mx-auto mb-2 text-gold" />
                      <div className="text-2xl font-bold text-primary">{property.area}</div>
                      <div className="text-gray-600">Area</div>
                    </div>
                  </div>
    
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-primary mb-4">Description</h2>
                    <p className="text-gray-700 leading-relaxed">{property.description}</p>
                  </div>
    
                  <div>
                    <h2 className="text-2xl font-bold text-primary mb-4">Amenities</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {property.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Check size={20} className="text-gold" />
                          <span className="text-gray-700">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
    
              {/* Right Column - Contact Form */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-8 shadow-lg sticky top-24">
                  <div className="text-3xl font-bold text-gold mb-6">{property.price}</div>
    
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                        placeholder="Enter your name"
                      />
                    </div>
    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                        placeholder="+91 98765 43210"
                      />
                    </div>
    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                        placeholder="I'm interested in this property..."
                      />
                    </div>
    
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-gold to-yellow-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
                    >
                      Request Information
                    </button>
                  </form>
    
                  <div className="mt-8 pt-8 border-t space-y-4">
                    <a
                      href={`tel:${companyInfo.contact.phone}`}
                      className="flex items-center gap-3 text-gray-700 hover:text-gold transition"
                    >
                      <Phone size={20} />
                      <span>{companyInfo.contact.phone}</span>
                    </a>
                    <a
                      href={`mailto:${companyInfo.contact.email}`}
                      className="flex items-center gap-3 text-gray-700 hover:text-gold transition"
                    >
                      <Mail size={20} />
                      <span>{companyInfo.contact.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    };
    
    export default PropertyDetails;
