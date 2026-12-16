(() => {
    'use strict';

    // Teste: aparece no Console (F12). Pode apagar depois.
    console.log('script.js carregado ✅');

    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const temObserver = 'IntersectionObserver' in window;

    // ===== MENU MOBILE =====
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#main-nav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', isOpen);
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== ANIMAÇÃO AO ROLAR =====
    const itensAnimados = document.querySelectorAll('[data-reveal]');

    if (temObserver && !reduzirMovimento) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const posicao = [...el.parentElement.children].indexOf(el);
                setTimeout(() => el.classList.add('is-visible'), posicao * 150);

                observer.unobserve(el);
            });
        }, { threshold: 0.2 });

        itensAnimados.forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }

    // ===== CONTADORES (seção Sobre) =====
    const contadores = document.querySelectorAll('[data-count]');

    if (temObserver && !reduzirMovimento) {
        const observerContador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const alvo = Number(el.dataset.count);
                const duracao = 1500;
                const inicio = performance.now();

                const animar = (agora) => {
                    const progresso = Math.min((agora - inicio) / duracao, 1);
                    const suavizado = 1 - Math.pow(1 - progresso, 3);
                    el.textContent = Math.round(alvo * suavizado);
                    if (progresso < 1) requestAnimationFrame(animar);
                };

                requestAnimationFrame(animar);
                observerContador.unobserve(el);
            });
        }, { threshold: 0.6 });

        contadores.forEach(el => {
            el.textContent = '0';
            observerContador.observe(el);
        });
    }
})();

        // ===== ESTEIRA DE EQUIPAMENTOS =====
    const esteira = document.querySelector('#equip-marquee');

    if (esteira) {
        const trilho = esteira.querySelector('.equip-track');
        const cards = [...trilho.children];
        const SEGUNDOS_POR_CARD = 5; // quanto menor, mais rápido

        // Duplica os cards para a esteira nunca ter "buraco" no fim
        cards.forEach(card => {
            const copia = card.cloneNode(true);
            copia.setAttribute('aria-hidden', 'true');
            copia.querySelector('img').alt = '';
            trilho.append(copia);
        });

        trilho.style.animationDuration = `${cards.length * SEGUNDOS_POR_CARD}s`;
    }

    (() => {
    'use strict';

    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const temObserver = 'IntersectionObserver' in window;

    // ===== MENU MOBILE =====
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#main-nav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', isOpen);
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== ANIMAÇÃO AO ROLAR =====
    const itensAnimados = document.querySelectorAll('[data-reveal]');

    if (temObserver && !reduzirMovimento) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const posicao = [...el.parentElement.children].indexOf(el);
                setTimeout(() => el.classList.add('is-visible'), posicao * 150);

                observer.unobserve(el);
            });
        }, { threshold: 0.2 });

        itensAnimados.forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }

    // ===== CONTADORES (seção Sobre) =====
    const contadores = document.querySelectorAll('[data-count]');

    if (temObserver && !reduzirMovimento) {
        const observerContador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const alvo = Number(el.dataset.count);
                const duracao = 1500;
                const inicio = performance.now();

                const animar = (agora) => {
                    const progresso = Math.min((agora - inicio) / duracao, 1);
                    const suavizado = 1 - Math.pow(1 - progresso, 3);
                    el.textContent = Math.round(alvo * suavizado);
                    if (progresso < 1) requestAnimationFrame(animar);
                };

                requestAnimationFrame(animar);
                observerContador.unobserve(el);
            });
        }, { threshold: 0.6 });

        contadores.forEach(el => {
            el.textContent = '0';
            observerContador.observe(el);
        });
    }

    // ===== ESTEIRA DE EQUIPAMENTOS =====
    const esteira = document.querySelector('#equip-marquee');

    if (esteira) {
        const trilho = esteira.querySelector('.equip-track');
        const cards = [...trilho.children];
        const SEGUNDOS_POR_CARD = 5; // quanto menor, mais rápido

        // Duplica os cards para a esteira nunca ter "buraco" no fim
        cards.forEach(card => {
            const copia = card.cloneNode(true);
            copia.setAttribute('aria-hidden', 'true');
            copia.querySelector('img').alt = '';
            trilho.append(copia);
        });

        trilho.style.animationDuration = `${cards.length * SEGUNDOS_POR_CARD}s`;
    }

    // ===== FOTOS & VÍDEOS =====
    const secaoMidia = document.querySelector('#fotos');

    if (secaoMidia) {
        // --- Visualizador (lightbox) ---
        const lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Visualizador de fotos e vídeos');
        lb.innerHTML = `
            <button type="button" class="lightbox-btn lightbox-close" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
            <button type="button" class="lightbox-btn lightbox-prev" aria-label="Anterior"><i class="fa-solid fa-chevron-left"></i></button>
            <button type="button" class="lightbox-btn lightbox-next" aria-label="Próximo"><i class="fa-solid fa-chevron-right"></i></button>
            <figure class="lightbox-figure">
                <div class="lightbox-stage"></div>
                <figcaption class="lightbox-info">
                    <div class="lightbox-caption"></div>
                    <div class="lightbox-counter"></div>
                </figcaption>
            </figure>
        `;
        document.body.append(lb);

        const palco = lb.querySelector('.lightbox-stage');
        const legenda = lb.querySelector('.lightbox-caption');
        const contador = lb.querySelector('.lightbox-counter');

        let lista = [];
        let indice = 0;
        let cardOrigem = null;

        function mostrar(i) {
            indice = (i + lista.length) % lista.length;
            const card = lista[indice];

            palco.innerHTML = '';
            let midia;

                        if (card.dataset.type === 'video') {
                midia = document.createElement('video');
                midia.src = card.dataset.src;
                midia.controls = true;
                midia.autoplay = true;
                midia.playsInline = true;
                midia.muted = true;
                midia.defaultMuted = true;
                midia.setAttribute('controlslist', 'nodownload noremoteplayback');
                midia.disablePictureInPicture = true;

                // Se a pessoa tentar ligar o som, volta a ficar mudo
                midia.addEventListener('volumechange', () => {
                    if (!midia.muted || midia.volume > 0) {
                        midia.muted = true;
                    }
                });
            } else {
                midia = document.createElement('img');
                midia.src = card.dataset.src;
                midia.alt = card.dataset.caption || '';
            }
            palco.append(midia);

            legenda.textContent = card.dataset.caption || '';
            contador.textContent = `${indice + 1} / ${lista.length}`;
        }

        function abrir(card) {
            // Navega só pelos itens do mesmo bloco (fotos com fotos, vídeos com vídeos)
            const grade = card.closest('.media-grid');
            lista = [...grade.querySelectorAll('.media-card')];
            cardOrigem = card;
            mostrar(lista.indexOf(card));
            lb.classList.add('is-open');
            document.body.classList.add('lightbox-aberto');
            lb.querySelector('.lightbox-close').focus();
        }

        function fechar() {
            lb.classList.remove('is-open');
            document.body.classList.remove('lightbox-aberto');
            palco.innerHTML = ''; // para o vídeo ao fechar
            if (cardOrigem) cardOrigem.focus();
        }

        secaoMidia.querySelectorAll('.media-card').forEach(card => {
            card.addEventListener('click', () => abrir(card));
        });

        lb.querySelector('.lightbox-close').addEventListener('click', fechar);
        lb.querySelector('.lightbox-prev').addEventListener('click', () => mostrar(indice - 1));
        lb.querySelector('.lightbox-next').addEventListener('click', () => mostrar(indice + 1));

        // Clicar no fundo escuro fecha
        lb.addEventListener('click', (e) => {
            if (e.target === lb) fechar();
        });

        // Teclado
        document.addEventListener('keydown', (e) => {
            if (!lb.classList.contains('is-open')) return;
            if (e.key === 'Escape') fechar();
            if (e.key === 'ArrowLeft') mostrar(indice - 1);
            if (e.key === 'ArrowRight') mostrar(indice + 1);
        });

        // Arrastar com o dedo
        let inicioToque = null;
        palco.addEventListener('pointerdown', (e) => { inicioToque = e.clientX; });
        palco.addEventListener('pointerup', (e) => {
            if (inicioToque === null) return;
            const diferenca = e.clientX - inicioToque;
            inicioToque = null;
            if (Math.abs(diferenca) > 80) mostrar(indice + (diferenca < 0 ? 1 : -1));
        });
    }
})();