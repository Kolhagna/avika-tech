import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useTheme } from '../../hooks/useTheme';
import Magnetic from '../ui/Magnetic';
import GearLogo from '../ui/GearLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-primary-700 dark:bg-surface-800 text-white text-xs hidden lg:block">
        <div className="container-custom flex justify-between items-center h-9">
          <div className="flex items-center gap-5">
            <a href={`tel:${siteConfig.company.phone[0]}`} className="flex items-center gap-1.5 hover:text-primary-200 transition-colors">
              <Phone size={12} />
              <span>{siteConfig.company.phone[0]}</span>
            </a>
            <span className="w-px h-3 bg-white/20" />
            <a href={`mailto:${siteConfig.company.email}`} className="flex items-center gap-1.5 hover:text-primary-200 transition-colors">
              <Mail size={12} />
              <span>{siteConfig.company.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-white/70">
            <MapPin size={12} />
            <span>{siteConfig.company.address.city}, {siteConfig.company.address.state}</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 dark:bg-surface-900/95 backdrop-blur-xl shadow-md shadow-black/5 dark:shadow-black/20'
            : 'bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700'
        }`}
      >
        <div className="container-custom flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <GearLogo size={44} />
            <div className="leading-tight flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-surface-900 dark:text-white tracking-tight">
                {siteConfig.company.name}
              </span>
              <span className="tech-glitch-text" data-text="TECH">
                Machines
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {siteConfig.navigation.map((item) => (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Magnetic>
                  <Link
                    to={item.path}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                      location.pathname === item.path
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </Link>
                </Magnetic>

                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-surface-800 rounded-xl shadow-xl shadow-black/10 dark:shadow-black/30 border border-surface-200 dark:border-surface-700 py-1.5 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-4 py-2.5 text-sm text-surface-600 dark:text-surface-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-surface-50 dark:hover:bg-surface-700/50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>


            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700 shadow-lg">
          <div className="container-custom py-3 space-y-0.5">
            {siteConfig.navigation.map((item) => (
              <div key={item.path}>
                <Link
                  to={item.path}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/30'
                      : 'text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800'
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 space-y-0.5">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-4 py-2 text-sm text-surface-500 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
