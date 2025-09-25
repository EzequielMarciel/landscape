// Rolagem suave para as seções ao clicar nos links da navegação (opcional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Adicionar alguma animação sutil ao rolar (opcional - requer mais CSS)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Classe 'show' para disparar animações CSS
        } else {
            entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.benefit, .steps li, .testimonial, .features-list li, .pricing-plan');
hiddenElements.forEach((el) => observer.observe(el));

// parte adicionada

  // Executa quando DOM estiver pronto
  document.addEventListener('DOMContentLoaded', () => {

    const elementos = document.querySelectorAll('.animar');

    function revelar() {
      const limiar = window.innerHeight * 0.85;

      elementos.forEach(el => {
        const distanciaTopo = el.getBoundingClientRect().top;
        if (distanciaTopo < limiar) {
          el.classList.add('visivel');
        }
      });
    }

    // Checa no carregamento e a cada rolagem
    revelar();
    window.addEventListener('scroll', revelar);
  });
