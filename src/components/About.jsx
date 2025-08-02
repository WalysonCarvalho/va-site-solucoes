const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary-50 dark:bg-secondary-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
            Por que escolher a VA Soluções Financeiras?
          </h2>
          <p className="mt-4 text-lg text-secondary-800 dark:text-primary-300 max-w-3xl mx-auto">
            Somos especialistas em encontrar as melhores soluções financeiras para nossos clientes, com foco em resultados e excelência no atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white dark:bg-secondary-950 rounded-xl shadow-lg p-8 relative group hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="absolute -top-4 left-8 bg-primary-700 rounded-full w-12 h-12 flex items-center justify-center shadow-lg group-hover:bg-primary-600 transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mt-6">Expertise Comprovada</h3>
            <p className="mt-4 text-secondary-700 dark:text-secondary-300">
              Nossa equipe possui mais de 10 anos de experiência no mercado financeiro, garantindo as melhores condições para cada cliente.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-secondary-950 rounded-xl shadow-lg p-8 relative group hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="absolute -top-4 left-8 bg-primary-700 rounded-full w-12 h-12 flex items-center justify-center shadow-lg group-hover:bg-primary-600 transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mt-6">Melhores Taxas</h3>
            <p className="mt-4 text-secondary-700 dark:text-secondary-300">
              Parceria com os principais bancos do Brasil para oferecer as taxas mais competitivas do mercado para cada perfil de cliente.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-secondary-950 rounded-xl shadow-lg p-8 relative group hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="absolute -top-4 left-8 bg-primary-700 rounded-full w-12 h-12 flex items-center justify-center shadow-lg group-hover:bg-primary-600 transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mt-6">Agilidade</h3>
            <p className="mt-4 text-secondary-700 dark:text-secondary-300">
              Processos otimizados para garantir rapidez na aprovação e liberação do seu financiamento, sem burocracia excessiva.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white dark:bg-secondary-950 rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-4">Nossa Missão</h3>
              <p className="text-secondary-700 dark:text-secondary-300">
                Na VA Soluções Financeiras, nossa missão é proporcionar o melhor caminho para a realização dos sonhos de nossos clientes, oferecendo soluções financeiras personalizadas e atendimento de excelência.
              </p>
              <div className="mt-8">
                <a href="#contact" className="inline-flex items-center text-primary-700 dark:text-primary-400 font-medium">
                  Entre em contato
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-700 to-primary-600 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Valores</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary-200 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Transparência em todos os processos</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary-200 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Excelência no atendimento ao cliente</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary-200 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Inovação contínua em soluções financeiras</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary-200 mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Compromisso com resultados</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;