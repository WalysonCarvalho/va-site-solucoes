const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-b from-secondary-100 to-white dark:from-secondary-950 dark:to-secondary-900 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i} 
              className="absolute rounded-full" 
              style={{
                width: `${Math.random() * 400 + 100}px`,
                height: `${Math.random() * 400 + 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: 'currentColor',
                opacity: 0.3
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="flex flex-col items-center text-center">
          <div className="max-w-3xl animate-in slide-in-from-bottom duration-700">
            <div className="mb-6">
              <span className="inline-block py-1.5 px-4 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 font-medium rounded-full text-sm mb-6">
                Especialistas em Crédito Imobiliário
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-secondary-900 dark:text-white">
              <span className="relative">
                Realize o sonho da
                <span className="relative">
                  <span className="block absolute -inset-1 -skew-y-3 bg-primary-600 opacity-20"></span>
                  <span className="relative bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent"> casa própria</span>
                </span>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 dark:text-secondary-300 mb-8 md:mb-10">
              Na VA Soluções Financeiras, encontramos as melhores condições de financiamento imobiliário para você. Taxas exclusivas, atendimento personalizado e aprovação rápida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact" 
                className="px-6 py-3 bg-primary-700 hover:bg-primary-800 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
              >
                Fale com um especialista
              </a>
              <a 
                href="#services" 
                className="px-6 py-3 bg-white dark:bg-secondary-800 text-primary-700 dark:text-primary-400 border-2 border-primary-200 dark:border-secondary-700 font-semibold rounded-lg shadow-sm hover:bg-primary-50 dark:hover:bg-secondary-700 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
              >
                Conheça nossos serviços
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-700 dark:text-primary-500">10+</div>
                <div className="text-sm text-secondary-700 dark:text-secondary-400">Anos de experiência</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-700 dark:text-primary-500">95%</div>
                <div className="text-sm text-secondary-700 dark:text-secondary-400">Clientes satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-700 dark:text-primary-500">500+</div>
                <div className="text-sm text-secondary-700 dark:text-secondary-400">Financiamentos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;