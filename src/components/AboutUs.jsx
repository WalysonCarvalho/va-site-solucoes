const AboutUs = () => {
  return (
    <section id="about-us" className="relative py-20 bg-white dark:bg-secondary-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/3 w-64 h-64 bg-primary-100 dark:bg-primary-900/20 rounded-full opacity-70 filter blur-3xl"></div>
      <div className="absolute right-0 bottom-1/3 w-64 h-64 bg-primary-100 dark:bg-primary-900/20 rounded-full opacity-70 filter blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
            Quem Somos
          </h2>
          <p className="mt-4 text-lg md:text-xl text-secondary-800 dark:text-primary-300 max-w-3xl mx-auto">
            Conheça os sócios da VA Soluções Financeiras que trabalham para realizar seus objetivos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {/* Team Member 1 */}
          <div className="bg-white dark:bg-secondary-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="h-64 bg-gradient-to-r from-primary-700 to-primary-500 relative">
              {/* Add team member photo here if available */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold text-white/30">VA</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-secondary-900 dark:text-white">Thiago Vianna</h3>
                  <p className="text-primary-700 dark:text-primary-400 font-medium">Diretor Comercial</p>
                </div>
                <div className="bg-primary-100 dark:bg-primary-900/40 rounded-full p-2">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="text-secondary-700 dark:text-secondary-300 mb-4">
                Especialista em crédito imobiliário com mais de 10 anos de experiência no mercado financeiro.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Crédito Imobiliário
                </span>
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Consultoria Financeira
                </span>
              </div>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="bg-white dark:bg-secondary-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="h-64 bg-gradient-to-r from-primary-700 to-primary-500 relative">
              {/* Add team member photo here if available */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold text-white/30">VA</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-secondary-900 dark:text-white">Melissa Alves</h3>
                  <p className="text-primary-700 dark:text-primary-400 font-medium">Diretora de Marketing</p>
                </div>
                <div className="bg-primary-100 dark:bg-primary-900/40 rounded-full p-2">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="text-secondary-700 dark:text-secondary-300 mb-4">
                Especializada em encontrar as melhores taxas e condições para cada perfil de cliente.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Análise de Crédito
                </span>
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Negociação Bancária
                </span>
              </div>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="bg-white dark:bg-secondary-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="h-64 bg-gradient-to-r from-primary-700 to-primary-500 relative">
              {/* Add team member photo here if available */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold text-white/30">VA</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-secondary-900 dark:text-white">Ronalde Suede</h3>
                  <p className="text-primary-700 dark:text-primary-400 font-medium">Diretor de Processos</p>
                </div>
                <div className="bg-primary-100 dark:bg-primary-900/40 rounded-full p-2">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="text-secondary-700 dark:text-secondary-300 mb-4">
                Especialista em planejamento financeiro e orientação para investimentos imobiliários.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Planejamento Financeiro
                </span>
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-400 rounded-full text-xs font-medium">
                  Investimentos
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Join the team section */}
        <div className="bg-gradient-to-r from-primary-700 to-primary-600 rounded-2xl p-8 md:p-12 text-center shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Junte-se à nossa equipe
          </h3>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Estamos sempre em busca de talentos apaixonados por ajudar pessoas a realizarem seus sonhos por meio de soluções financeiras inteligentes.
          </p>
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg shadow-md hover:bg-primary-50 transition-all duration-300 transform hover:-translate-y-1"
          >
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;