// Espera o conteúdo da página carregar completamente antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    const sections = document.querySelectorAll('section[id]');
    
    const navLinks = document.querySelectorAll('nav ul li a');

    const animatedSections = document.querySelectorAll('.animated-section');

    // --- LÓGICA PARA ANIMAÇÃO DE SURGIMENTO (SCROLL REVEAL) ---

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            
            if (entry.isIntersecting) {
                
                entry.target.classList.add('visible');
                
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 
    });

    // Pede ao observador para monitorar cada uma das seções animadas
    animatedSections.forEach(section => {
        revealObserver.observe(section);
    });


    // --- LÓGICA PARA O MENU ATIVO (SCROLLSPY) ---

    
    const activateMenuLink = (id) => {
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    };

    // Cria um observador para o menu ativo
    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                
                const currentSectionId = entry.target.id;
                
                activateMenuLink(currentSectionId);
            }
        });
    }, { 
        rootMargin: '-50% 0px -50% 0px' 
    });

    
    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });

});