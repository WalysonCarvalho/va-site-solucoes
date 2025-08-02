const banks = [
  
  { name: 'Caixa Econômica', logo: '/assets/images/services/caixa_dourada_sem_fundo.png' },
  { name: 'Itaú', logo: '/assets/images/services/itau_dourado.png' },
  { name: 'Bradesco', logo: '/assets/images/services/bradesco_dourado.png' },
  { name: 'Santander', logo: '/assets/images/services/santander_dourado.png' },
  { name: 'Banco Inter', logo: '/assets/images/services/inter_dourado.png' },
];

const BankPartners = () => {
  return (
    <section className="py-16 bg-secondary-50 dark:bg-secondary-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
            Instituições Parceiras
          </h2>
          <p className="mt-4 text-secondary-700 dark:text-secondary-300">
            Trabalhamos com as principais instituições financeiras do mercado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {banks.map((bank, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <img
                src={bank.logo}
                alt={bank.name}
                className="h-16 md:h-20 object-contain"
                title={bank.name}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-secondary-700 dark:text-secondary-300 mb-5">
            Nossa parceria com os principais bancos do Brasil nos permite oferecer as melhores condições
            para você realizar seus objetivos.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center text-primary-700 dark:text-primary-500 font-medium hover:text-primary-800 dark:hover:text-primary-400 transition-colors"
          >
            Conheça nossas condições especiais
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BankPartners;

