import { Link } from 'react-router-dom';
import { Share2, MapPin, Phone, Mail } from 'lucide-react';
import { companyInfo } from '../config/realEstateData';

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              <span className="text-white">Prime</span>
              <span className="text-gold"> Estates</span>
            </h3>
            <p className="text-gray-300 mb-4">
              {companyInfo.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={companyInfo.social.facebook} className="hover:text-gold transition">
                <Share2 size={20} />
              </a>
              <a href={companyInfo.social.instagram} className="hover:text-gold transition">
                <Share2 size={20} />
              </a>
              <a href={companyInfo.social.linkedin} className="hover:text-gold transition">
                <Share2 size={20} />
              </a>
              <a href={companyInfo.social.twitter} className="hover:text-gold transition">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-gold transition">Home</Link></li>
              <li><Link to="/properties" className="text-gray-300 hover:text-gold transition">Properties</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-gold transition">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-gold transition">Services</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-gold transition">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Property Buying</li>
              <li>Property Selling</li>
              <li>Investment Advisory</li>
              <li>Legal Assistance</li>
              <li>Property Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Contact Us</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>{companyInfo.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <a href={`tel:${companyInfo.contact.phone}`} className="hover:text-gold transition">
                  {companyInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-gold transition">
                  {companyInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Prime Estates. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2 text-sm">
            {companyInfo.certifications.map((cert, index) => (
              <span key={index} className="text-gold">✓ {cert}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
