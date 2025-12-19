// ===========================================
// NAVEGAÇÃO E MENU
// ===========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fechar menu mobile após clicar
                navMenu.classList.remove('active');
                
                // Atualizar link ativo
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Atualizar link ativo no scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('.section, .hero');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // Atualizar ano no footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // ===========================================
    // GALERIA DINÂMICA
    // ===========================================
    
    // Array de imagens da galeria
    // IMPORTANTE: Adicione suas imagens na pasta 'images' com estes nomes
    const galleryImages = [
        { src: 'images/lab-1.jpg', caption: 'Química Geral e Iorgaânica' },
        { src: 'images/lab-2.jpg', caption: 'Química Geral e Inorgânica' },
        { src: 'images/lab-3.jpg', caption: 'Química Geral e Inorgânica' },
        { src: 'images/lab-4.jpg', caption: 'Química Geral e Inorgânica' },
        { src: 'images/lab-5.jpg', caption: 'Biofísica e Física Farmacêutica' },
        { src: 'images/lab-6.jpg', caption: 'Biologia Celular' },
        { src: 'images/lab-7.jpg', caption: 'Matemática e Bioestatística' },
        { src: 'images/lab-8.jpg', caption: 'Anatomia e Histologia' },
        { src: 'images/lab-9.jpg', caption: 'Anatomia e Histologia' },
        { src: 'images/lab-10.jpg', caption: 'Biologia Celular' },
        { src: 'images/lab-11.jpg', caption: 'Biofísica e Física Farmacêutica' },
        { src: 'images/lab-12.jpg', caption: 'Anatomia e Histologia' }
    ];
    
    // Gerar galeria dinamicamente
    const galleryGrid = document.getElementById('galleryGrid');
    
    if (galleryGrid) {
        galleryImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-index', index);
            
            galleryItem.innerHTML = `
                <img src="${image.src}" alt="${image.caption}" onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\'><rect width=\\'400\\' height=\\'300\\' fill=\\'%23f0f0f0\\'/><text x=\\'50%\\' y=\\'50%\\' text-anchor=\\'middle\\' fill=\\'%23999\\' font-family=\\'Arial\\' font-size=\\'16\\'>Imagem ${index + 1}</text></svg>'">
                <div class="gallery-overlay">
                    <p>${image.caption}</p>
                </div>
            `;
            
            galleryGrid.appendChild(galleryItem);
            
            // Adicionar evento de clique para abrir modal
            galleryItem.addEventListener('click', function() {
                openGalleryModal(index);
            });
        });
    }
    
    // ===========================================
    // MODAL DA GALERIA
    // ===========================================
    
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.gallery-close');
    
    // Função para abrir modal
    function openGalleryModal(index) {
        modal.style.display = 'block';
        modalImg.src = galleryImages[index].src;
        modalCaption.textContent = galleryImages[index].caption;
        document.body.style.overflow = 'hidden';
    }
    
    // Função para fechar modal
    function closeGalleryModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Fechar modal ao clicar no X
    if (closeBtn) {
        closeBtn.addEventListener('click', closeGalleryModal);
    }
    
    // Fechar modal ao clicar fora da imagem
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeGalleryModal();
        }
    });
    
    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeGalleryModal();
        }
    });
    
    // ===========================================
    // ANIMAÇÕES DE ENTRADA
    // ===========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elementos a animar
    const animatedElements = document.querySelectorAll(
        '.about-card, .department-card, .course-card, .gallery-item, .reflection-card, .skill-item'
    );
    
    animatedElements.forEach(el => observer.observe(el));
    
    // ===========================================
    // PREVENÇÃO DE ERROS DE IMAGEM
    // ===========================================
    
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            if (!this.src.includes('data:image/svg+xml')) {
                this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="50%" y="50%" text-anchor="middle" fill="%23999" font-family="Arial" font-size="18">Imagem não disponível</text></svg>';
            }
        });
    });
    
    // ===========================================
    // SCROLL SUAVE PARA BOTÕES
    // ===========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignorar links vazios ou só com #
            if (href === '#' || href === '') {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ===========================================
    // LOADING DE IMAGENS OTIMIZADO
    // ===========================================
    
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback para navegadores que não suportam lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // ===========================================
    // PERFORMANCE: DEBOUNCE PARA SCROLL
    // ===========================================
    
    function debounce(func, wait = 10) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Aplicar debounce ao scroll
    const debouncedScroll = debounce(function() {
        // Código de scroll otimizado já está acima
    }, 10);
    
    window.addEventListener('scroll', debouncedScroll);
    
});

// ===========================================
// LOG DE INICIALIZAÇÃO
// ===========================================

console.log('%c ePortfolio FFUP Iniciado com Sucesso! ', 'background: #003d82; color: #fff; padding: 10px; font-size: 14px; font-weight: bold;');
console.log('📚 Desenvolvido para Farmacêutico e Sociedade');
console.log('🎓 Faculdade de Farmácia da Universidade do Porto');