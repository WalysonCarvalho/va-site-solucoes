import { useState, useEffect } from 'react';

const Navbar = ({ theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Função para scroll com delay
  const scrollToIdWithDelay = (id, delay = 300) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, delay);
  };

  // Função para lidar com clique nos links, com delay e fechamento do menu mobile
  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollToIdWithDelay(id, 300);
    setIsMenuOpen(false);
  };

  return (
    <nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-secondary-950/90 shadow-md backdrop-blur-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">VA</span>
              <span className="ml-2 text-lg font-medium text-secondary-900 dark:text-white">Soluções Financeiras</span>
            </a>
          </div>
          
          {/* Desktop navigation */}
          <div className="hidden md:flex">
            <div className="ml-10 flex items-center space-x-8">
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
                className="text-secondary-800 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 px-2 py-1 text-base font-medium cursor-pointer transition duration-300"
              >
                Sobre
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, 'services')}
                className="text-secondary-800 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 px-2 py-1 text-base font-medium cursor-pointer transition duration-300"
              >
                Serviços
              </a>
              <a
                href="#about-us"
                onClick={(e) => handleNavClick(e, 'about-us')}
                className="text-secondary-800 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 px-2 py-1 text-base font-medium cursor-pointer transition duration-300"
              >
                Quem Somos
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="text-secondary-800 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 px-2 py-1 text-base font-medium cursor-pointer transition duration-300"
              >
                Contato
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-secondary-800 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-full transition duration-300"
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                </svg>
              )}
            </button>
            
            {/* Contact button - desktop */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-700 hover:bg-primary-800 transition duration-300 cursor-pointer"
            >
              Agendar Consulta
            </a>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="md:hidden p-2 rounded-md text-secondary-800 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition duration-300"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Abrir menu</span>
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-secondary-950 shadow-lg">
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="block px-3 py-2 rounded-md text-base font-medium text-secondary-900 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition duration-300 cursor-pointer"
          >
            Sobre
          </a>
          <a
            href="#services"
            onClick={(e) => handleNavClick(e, 'services')}
            className="block px-3 py-2 rounded-md text-base font-medium text-secondary-900 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition duration-300 cursor-pointer"
          >
            Serviços
          </a>
          <a
            href="#about-us"
            onClick={(e) => handleNavClick(e, 'about-us')}
            className="block px-3 py-2 rounded-md text-base font-medium text-secondary-900 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition duration-300 cursor-pointer"
          >
            Quem Somos
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="block px-3 py-2 rounded-md text-base font-medium text-secondary-900 dark:text-primary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition duration-300 cursor-pointer"
          >
            Contato
          </a>
          
          {/* Mobile contact button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="block w-full px-4 py-2 mt-4 text-center font-medium rounded-md text-white bg-primary-700 hover:bg-primary-800 cursor-pointer"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
