const LocationMap = () => {
  return (
    <section id="location" className="py-16 bg-white dark:bg-secondary-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
            Nossa Localização
          </h2>
          <p className="mt-4 text-lg text-secondary-700 dark:text-secondary-300 max-w-3xl mx-auto">
            Venha nos visitar em nossa loja para uma consultoria personalizada
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="bg-secondary-50 dark:bg-secondary-900 p-8 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">Endereço</h3>
            
            <div className="flex items-start mb-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 dark:bg-primary-900/30">
                  <svg className="h-6 w-6 text-primary-700 dark:text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-secondary-800 dark:text-secondary-200">
                  R. Prof. Cardoso de Menezes, Qd 113 - Lt 23 Lj 108 e 109<br />
                  Itaipuaçu, Maricá - RJ, 24935-425
                </p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">Horário de Funcionamento</h3>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="text-secondary-800 dark:text-secondary-200">Segunda a Sexta: 9h às 18h</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="text-secondary-800 dark:text-secondary-200">Sábado: 9h às 13h</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-primary-700 dark:text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="text-secondary-800 dark:text-secondary-200">Domingo: Fechado</span>
              </li>
            </ul>

            <div className="mt-6">
              <a 
                href="https://maps.app.goo.gl/zbMpnF8iH1f2z31e9" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center text-primary-700 dark:text-primary-500 font-medium hover:text-primary-800 dark:hover:text-primary-400 transition-colors"
              >
                Ver no Google Maps
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg h-[400px] bg-secondary-100 dark:bg-secondary-800">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.281257039242!2d-42.96604732582044!3d-22.907849737515632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x99835ece5d209d%3A0x623db7c382a0f0e8!2sR.%20Prof.%20Cardoso%20de%20Menezes%20-%20Itaipu%2C%20Niter%C3%B3i%20-%20RJ!5e0!3m2!1spt-BR!2sbr!4v1719869033010!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização VA Soluções Financeiras"
              className="filter grayscale-[30%] hover:grayscale-0 transition-all duration-300"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;