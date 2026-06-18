import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import GearLogo from '../ui/GearLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Products', path: '/products' },
    { label: 'Design Services', path: '/design-services' },
    { label: 'Custom Solutions', path: '/custom-solutions' },
    { label: 'Portfolio', path: '/portfolio' },
  ];

  const supportLinks = [
    { label: 'Training Programs', path: '/training' },
    { label: 'Blog & Resources', path: '/blog' },
    { label: 'Careers', path: '/careers' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact Us', path: '/contact' },
  ];

  return (
    <footer className="bg-surface-900 dark:bg-surface-950 text-surface-400">
      <div 
        className="container-custom"
        style={{ paddingTop: '64px', paddingBottom: '80px' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 shrink-0 mb-4">
              <GearLogo size={44} />
              <div className="leading-tight flex items-baseline gap-1.5">
                <span className="text-lg font-bold text-white tracking-tight">
                  {siteConfig.company.name}
                </span>
                <span className="text-primary-400 font-bold tracking-widest text-lg">
                  Machines
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              {siteConfig.company.tagline}. Blending traditional artistry with CNC precision.
            </p>
            <div className="flex gap-2">
              {Object.entries(siteConfig.company.socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-md bg-surface-800 hover:bg-primary-600 flex items-center justify-center text-surface-400 hover:text-white transition-colors text-xs font-bold uppercase"
                >
                  {platform.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-primary-400 transition-colors flex items-center gap-1 group">
                    {link.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-primary-400 transition-colors flex items-center gap-1 group">
                    {link.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${siteConfig.company.phone[0]}`} className="flex items-start gap-2.5 hover:text-primary-400 transition-colors">
                  <Phone size={14} className="mt-0.5 shrink-0" />
                  <div>
                    <div>{siteConfig.company.phone[0]}</div>
                    <div>{siteConfig.company.phone[1]}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.company.email}`} className="flex items-center gap-2.5 hover:text-primary-400 transition-colors">
                  <Mail size={14} className="shrink-0" />
                  {siteConfig.company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>{siteConfig.company.address.full}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-surface-800">
        <div className="container-custom py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-surface-500">
          <p>© {currentYear} {siteConfig.company.fullName}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-surface-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-surface-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-surface-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
