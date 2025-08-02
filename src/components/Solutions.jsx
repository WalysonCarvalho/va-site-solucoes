const Solutions = () => {
  return (
    <section id="services" className="py-20 bg-white dark:bg-secondary-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
            Nossas Soluções
          </h2>
          <p className="mt-4 text-lg text-secondary-800 dark:text-primary-300 max-w-3xl mx-auto">
            Oferecemos diversas soluções financeiras personalizadas para atender às suas necessidades específicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Solution 1 */}
          <div className="bg-secondary-50 dark:bg-secondary-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="h-3 bg-gradient-to-r from-primary-700 to-primary-600"></div>
            <div className="p-8">
              <div className="flex items-center justify-center w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-5">
                <svg className="w-8 h-8 text-primary-700 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">Financiamento Imobiliário</h3>
              <p className="text-secondary-700 dark:text-secondary-300 mb-5">
                Oferecemos as melhores condições do mercado para financiamento de imóveis residenciais, comerciais e investimentos.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Taxas a partir de 8% ao ano</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Financiamento de até 90% do imóvel</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Prazo de até 35 anos para pagar</span>
                </li>
              </ul>
              <a href="#contact" className="inline-flex items-center text-primary-700 dark:text-primary-500 font-medium hover:text-primary-800 dark:hover:text-primary-400 transition-colors">
                Saiba mais
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Solution 2 */}
          <div className="bg-secondary-50 dark:bg-secondary-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="h-3 bg-gradient-to-r from-primary-700 to-primary-600"></div>
            <div className="p-8">
              <div className="flex items-center justify-center w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-5">
                <svg className="w-8 h-8 text-primary-700 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">Consultoria Financeira</h3>
              <p className="text-secondary-700 dark:text-secondary-300 mb-5">
                Auxílio no planejamento financeiro, análise de crédito e orientação para investimentos imobiliários.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Análise completa do seu perfil</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Planejamento financeiro personalizado</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Orientação para investimentos</span>
                </li>
              </ul>
              <a href="#contact" className="inline-flex items-center text-primary-700 dark:text-primary-500 font-medium hover:text-primary-800 dark:hover:text-primary-400 transition-colors">
                Saiba mais
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Solution 3 */}
          <div className="bg-secondary-50 dark:bg-secondary-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
            <div className="h-3 bg-gradient-to-r from-primary-700 to-primary-600"></div>
            <div className="p-8">
              <div className="flex items-center justify-center w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-5">
                <svg className="w-8 h-8 text-primary-700 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">Renegociação de Dívidas</h3>
              <p className="text-secondary-700 dark:text-secondary-300 mb-5">
                Soluções para renegociação de dívidas imobiliárias e melhoria do seu perfil de crédito.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Redução de taxas de juros</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Portabilidade de financiamento</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-secondary-800 dark:text-secondary-200">Recuperação de score de crédito</span>
                </li>
              </ul>
              <a href="#contact" className="inline-flex items-center text-primary-700 dark:text-primary-500 font-medium hover:text-primary-800 dark:hover:text-primary-400 transition-colors">
                Saiba mais
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 bg-gradient-to-r from-primary-700 to-primary-600 rounded-xl p-8 sm:p-10 md:p-12 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Precisando de soluções financeiras?
              </h3>
              <p className="text-primary-100 max-w-xl">
                Entre em contato agora para uma consultoria gratuita e conheça as melhores opções para o seu caso.
              </p>
            </div>
            <a 
              href="#contact" 
              className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg shadow-md hover:bg-primary-50 transition-all duration-300 whitespace-nowrap transform hover:-translate-y-1"
            >
              Agendar consulta gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;