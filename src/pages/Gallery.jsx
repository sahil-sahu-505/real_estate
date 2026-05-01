import { motion } from 'framer-motion';
import { properties } from '../config/realEstateData';

const Gallery = () => {
  const allImages = properties.flatMap(p => p.gallery || [p.image]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white">
        <div className="text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Gallery</h1>
          <p className="text-xl">Explore our stunning property portfolio</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                <img
                  src={image}
                  alt={`Property ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
