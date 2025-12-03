document.addEventListener('DOMContentLoaded', function() {
    // 1. Array de Testemunhos para alternância (Exemplo de Interatividade)
    const depoimentos = [
        "\"Este produto superou minhas expectativas! Os resultados foram imediatos e impressionantes. Recomendo a todos.\" - Cliente Satisfeito 1",
        "\"Nunca pensei que seria tão fácil! O melhor investimento que fiz este ano. Compre sem medo.\" - Cliente Satisfeito 2",
        "\"Graças a esta solução, economizei tempo e dinheiro. É essencial para quem busca resultados de verdade.\" - Cliente Satisfeito 3"
    ];

    const quoteElement = document.getElementById('testimonial-quote');
    let currentIndex = 0;

    // Função para mudar o testemunho a cada 5 segundos
    function changeTestimonial() {
        quoteElement.style.opacity = 0; // Inicia a transição
        setTimeout(() => {
            quoteElement.innerHTML = depoimentos[currentIndex];
            quoteElement.style.opacity = 1; // Termina a transição
            currentIndex = (currentIndex + 1) % depoimentos.length;
        }, 500); // 500ms para a transição
    }

    // Chama a função a cada 5 segundos (5000ms)
    if (quoteElement) {
        changeTestimonial(); // Chama uma vez para iniciar
        setInterval(changeTestimonial, 5000);
    }

    // 2. Exemplo de Manipulação de Formulário (Simulação de um Botão)
    const ctaButtons = document.querySelectorAll('.btn-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // Impede o link de navegar imediatamente
            
            // Simula o envio de um evento de conversão ou clique
            console.log('Botão CTA clicado! Redirecionando para a página de Checkout...');
            
            // **IMPORTANTE:** Substitua o '#' pelo seu link de checkout real!
            // window.location.href = this.href; 
            
            alert('Você seria redirecionado para a página de checkout. Personalize o link de destino!');
        });
    });

    // 3. Exemplo de Contador Regressivo (Requer mais HTML, mas é um conceito comum em Vendas)
    // Se quiser adicionar um contador regressivo, você precisaria de um elemento no HTML
    // (ex: <div id="contador"></div>) e o código para calcular a diferença de tempo.
    /*
    const countdownElement = document.getElementById('contador');
    const deadline = new Date("Oct 30, 2025 23:59:59").getTime(); // Defina sua data de fim da oferta

    const x = setInterval(function() {
        // Lógica de contagem regressiva...
    }, 1000);
    */
});