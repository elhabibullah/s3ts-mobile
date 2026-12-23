import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X, Globe } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { Language, AppView } from '../types';
import PWAInstallButton from './PWAInstallButton';

interface NavbarProps {
  onNavigate: (view: AppView, productId?: string) => void;
  cartCount?: number;
  currentView: string;
  language: Language;
  translations: any;
  onToggleLanguage: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, cartCount = 0, currentView, language, translations, onToggleLanguage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    const mapping: Record<string, AppView> = {
      '#home': 'home',
      '#store': 'store',
      '#foldable': 'foldable',
      '#notebook': 'notebook',
      '#holographic': 'chat-web',
      '#telecom': 'telecom',
      '#fintech': 'fintech',
      '#fitness': 'fitness',
      '#cv-maker': 'cv-maker',
      '#nova-tax': 'nova-tax'
    };

    const targetView = mapping[href];
    if (targetView) {
      onNavigate(targetView);
    } else {
      onNavigate('home');
      if (href.startsWith('#')) {
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
    setMobileMenuOpen(false);
  };
  
  const fontClass = language === 'ar' ? 'font-tajawal font-bold' : 'font-sans font-medium';

  return (
    <>
      <nav
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm text-gray-900 transition-all duration-300 h-16 md:h-24 flex items-center"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative flex items-center justify-between w-full h-full">
          
          <div className="hidden lg:flex items-center gap-6 flex-1">
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`text-[9px] xl:text-[10px] tracking-widest uppercase hover:text-gray-500 transition-colors relative group whitespace-nowrap ${fontClass}`}
              >
                {translations[item.label]}
                <span className={`absolute -bottom-2 left-0 w-full h-[1px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${language === 'ar' ? 'origin-right' : 'origin-left'}`}></span>
              </button>
            ))}
          </div>

          <div className="lg:hidden flex-1 flex items-center justify-start gap-4 z-50">
            <button 
              className="text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <button 
              onClick={onToggleLanguage}
              className="text-gray-900 hover:opacity-60 transition-opacity"
              title={language === 'ar' ? 'English' : 'العربية'}
            >
              <Globe size={18} strokeWidth={1} />
            </button>
          </div>

          <div className="flex-0 flex justify-center absolute left-1/2 transform -translate-x-1/2 z-50">
            <button onClick={() => onNavigate('home')} className="flex flex-col items-center group">
               <img 
                  src="https://raw.githubusercontent.com/elhabibullah/mon-stockage-media/refs/heads/main/Logo-sumamah-S-TRANSPARENT-bg.png" 
                  alt="Sumāmah Logo" 
                  className="h-14 md:h-20 w-auto transition-transform duration-500 group-hover:scale-105"
               />
            </button>
          </div>

          <div className="hidden lg:flex items-center justify-end gap-6 flex-1">
             {NAV_ITEMS.slice(5).map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`text-[9px] xl:text-[10px] tracking-widest uppercase hover:text-gray-500 transition-colors relative group whitespace-nowrap ${fontClass}`}
              >
                {translations[item.label]}
                <span className={`absolute -bottom-2 left-0 w-full h-[1px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${language === 'ar' ? 'origin-right' : 'origin-left'}`}></span>
              </button>
            ))}
            <div className={`flex items-center gap-4 xl:gap-5 ${language === 'ar' ? 'border-r pr-4 xl:pr-6' : 'border-l pl-4 xl:pl-6'} border-gray-300/30`}>
                <PWAInstallButton language={language} compact />
                <button className="hover:opacity-60 transition-opacity">
                  <Search size={18} strokeWidth={1} />
                </button>
                <button 
                  onClick={onToggleLanguage}
                  className="flex items-center gap-2 hover:opacity-60 transition-opacity text-gray-900 group"
                  title={language === 'ar' ? 'English' : 'العربية'}
                >
                  <Globe size={18} strokeWidth={1} />
                  <span className="text-[10px] font-bold tracking-widest uppercase hidden xl:block">
                    {language === 'ar' ? 'EN' : 'AR'}
                  </span>
                </button>
                <button onClick={() => onNavigate('cart')} className="hover:opacity-60 transition-opacity relative group">
                  <ShoppingBag size={18} strokeWidth={1} />
                  {cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                          {cartCount}
                      </span>
                  )}
                </button>
                <button className="hover:opacity-60 transition-opacity">
                  <User size={18} strokeWidth={1} />
                </button>
            </div>
          </div>

           <div className="flex lg:hidden items-center justify-end gap-3 flex-1 z-50">
               <PWAInstallButton language={language} compact />
               <button onClick={() => onNavigate('cart')} className="hover:opacity-60 relative">
                  <ShoppingBag size={20} strokeWidth={1} />
                  {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full text-white flex items-center justify-center text-[8px]">{cartCount}</span>
                  )}
                </button>
           </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden pointer-events-none`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <div 
            className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0'}`} 
            onClick={() => setMobileMenuOpen(false)}
        />
        <div 
            className={`absolute top-0 ${language === 'ar' ? 'right-0 border-l' : 'left-0 border-r'} h-full w-[280px] bg-white shadow-2xl transform transition-transform duration-500 ease-out flex flex-col pt-24 px-8 pointer-events-auto border-gray-100 ${mobileMenuOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')}`}
        >
          <div className="flex-1 overflow-y-auto py-8">
            <div className="flex flex-col gap-6">
              {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.href)}
                    className={`text-xs tracking-[0.25em] uppercase text-gray-900 text-left ${fontClass}`}
                  >
                    {translations[item.label]}
                  </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;