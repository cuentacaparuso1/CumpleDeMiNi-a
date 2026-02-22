document.addEventListener('DOMContentLoaded', () => {
    
    // --- VARIABLES ---
    const bgMusic = document.getElementById('bgMusic');
    let ytPlayer; // Variable para el reproductor de YouTube
    
    // Candado
    const dial1 = document.getElementById('dial1');
    const dial2 = document.getElementById('dial2');
    const dial3 = document.getElementById('dial3');
    const btnUnlock = document.getElementById('btn-unlock');
    const lockError = document.getElementById('lock-error');

    // Navegación
    const navIcons = document.querySelectorAll('.nav-icon');
    const tabs = document.querySelectorAll('.tab');

    // --- 1. LÓGICA DEL CANDADO (Clave: 10 - 02 - 26) ---
    btnUnlock.addEventListener('click', () => {
        if (dial1.value == 10 && dial2.value == 2 && dial3.value == 26) {
            // Desbloqueado
            document.getElementById('screen-lock').classList.add('hidden');
            animarRosa();
            
            // Iniciar música
            bgMusic.volume = 0.4;
            bgMusic.play().catch(e => console.log("Auto-play bloqueado por el navegador"));
        } else {
            lockError.classList.remove('hidden');
            setTimeout(() => lockError.classList.add('hidden'), 2000);
        }
    });

    // --- 2. ANIMACIÓN DE LA ROSA ---
    function animarRosa() {
        const screenRose = document.getElementById('screen-rose');
        const theRose = document.getElementById('the-rose');
        const roseMessage = document.getElementById('rose-message');
        const btnStart = document.getElementById('btn-start-journey');

        screenRose.classList.remove('hidden');
        
        setTimeout(() => {
            theRose.innerText = '🌹';
            theRose.classList.add('bloom');
            roseMessage.classList.remove('hidden');
        }, 1500);

        setTimeout(() => {
            btnStart.classList.remove('hidden');
        }, 3500);

        btnStart.addEventListener('click', () => {
            screenRose.classList.add('hidden');
            document.getElementById('screen-hub').classList.remove('hidden');
        });
    }

    // --- 3. NAVEGACIÓN INFERIOR ---
    navIcons.forEach(btn => {
        btn.addEventListener('click', () => {
            navIcons.forEach(b => b.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('hidden');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- 4. LÓGICA DE GALERÍA (DESBLOQUEAR CARTA) ---
    const galleryItems = document.querySelectorAll('.g-item');
    const progressBar = document.getElementById('gallery-progress');
    const photosViewedText = document.getElementById('photos-viewed');
    
    // Referencias a la Carta
    const letterLockScreen = document.getElementById('letter-lock-screen');
    const realLetter = document.getElementById('the-real-letter');

    let viewedCount = 0;
    const totalPhotos = 14;

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Si la foto no había sido vista, aumentamos contador
            if (!item.classList.contains('viewed')) {
                item.classList.add('viewed');
                viewedCount++;
                
                // Actualizar UI
                photosViewedText.innerText = viewedCount;
                let percent = (viewedCount / totalPhotos) * 100;
                progressBar.style.width = percent + "%";

                // Si llegó a 14, desbloqueamos la carta!
                if (viewedCount === totalPhotos) {
                    setTimeout(() => {
                        alert("¡Felicidades mi niña! 🤍 Has desbloqueado tu Carta Sorpresa. Ve a leerla.");
                        letterLockScreen.classList.add('hidden');
                        realLetter.classList.add('unlocked-letter');
                    }, 500);
                }
            }

            // Mostrar foto grande en modal
            const img = item.querySelector('img');
            modal.classList.remove('hidden');
            modalImg.src = img.src;
        });
    });

    // Modal de Fotos
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('expanded-img');
    const closeBtn = document.querySelector('.close-modal');

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

    // --- 5. PREGUNTA FINAL "ESCAPISTA" ---
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const giftBoxSection = document.getElementById('gift-box-section');
    const questionBox = document.getElementById('question-box');
    
    let moveCount = 0;

    btnYes.addEventListener('click', () => {
        questionBox.classList.add('hidden');
        giftBoxSection.classList.remove('hidden');
    });

    btnNo.addEventListener('mouseover', () => {
        if (moveCount < 6) {
            const x = Math.random() * 150 - 75; 
            const y = Math.random() * 100 - 50; 
            btnNo.style.transform = `translate(${x}px, ${y}px)`;
            moveCount++;
            
            const frases = ["¡Piénsalo bien!", "Nop", "¿Estás segura?", "Dale al Sí", "Obligada a decir Sí", "Último aviso jsjs"];
            btnNo.innerText = frases[moveCount-1];
        } else {
            btnNo.innerText = "Bueno, haz clic...";
            btnNo.addEventListener('click', () => {
                alert("¡Sabía que en el fondo querías decir que SÍ! 🤍");
                questionBox.classList.add('hidden');
                giftBoxSection.classList.remove('hidden');
            });
        }
    });

});

// --- 6. API DE YOUTUBE (Silenciar música de fondo al ver el video) ---
// Esta función es llamada automáticamente por la API de YouTube al cargar
function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('youtube-player', {
        events: {
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerStateChange(event) {
    const bgMusic = document.getElementById('bgMusic');
    // Si el video se está reproduciendo (estado 1)
    if (event.data == YT.PlayerState.PLAYING) {
        bgMusic.pause();
    }
    // Si el video se pausa (estado 2) o termina (estado 0)
    else if (event.data == YT.PlayerState.PAUSED || event.data == YT.PlayerState.ENDED) {
        bgMusic.play().catch(e => {});
    }
}