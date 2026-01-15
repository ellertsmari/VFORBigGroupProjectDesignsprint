document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentSlideEl = document.getElementById('current-slide');
    const totalSlidesEl = document.getElementById('total-slides');
    const progressBar = document.getElementById('progress-bar');
    const restartBtn = document.getElementById('restart-btn');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    // Initialize
    totalSlidesEl.textContent = totalSlides;
    updateProgress();

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i === index) {
                slide.classList.add('active');
            } else if (i < index) {
                slide.classList.add('prev');
            }
        });
        
        currentSlideEl.textContent = index + 1;
        updateProgress();
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    }

    function updateProgress() {
        const progress = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    restartBtn.addEventListener('click', () => {
        currentSlide = 0;
        showSlide(currentSlide);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        const keys = ['ArrowRight', 'ArrowLeft', ' '];
        
        if (keys.includes(e.key)) {
            // Don't prevent default for Konami code keys unless it's navigation
            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault();
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
            }
        }
    });

    // --- Background Animation (Subtle Shapes) ---
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const shapes = [];
    const colors = ['#4285f4', '#ea4335', '#fbbc04', '#34a853']; // Google colors

    class Shape {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 50 + 20;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.type = Math.random() > 0.5 ? 'circle' : 'square';
            this.rotation = 0;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            if (this.x < -100) this.x = canvas.width + 100;
            if (this.x > canvas.width + 100) this.x = -100;
            if (this.y < -100) this.y = canvas.height + 100;
            if (this.y > canvas.height + 100) this.y = -100;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = 0.1; // Very subtle
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            
            if (this.type === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            
            ctx.restore();
            ctx.globalAlpha = 1.0;
        }
    }

    function initShapes() {
        for (let i = 0; i < 15; i++) {
            shapes.push(new Shape());
        }
    }

    function animatebg() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        shapes.forEach(shape => {
            shape.update();
            shape.draw();
        });
        animationId = requestAnimationFrame(animatebg);
    }

    initShapes();
    animatebg();


    // --- Easter Egg: Konami Code ---
    // Up, Up, Down, Down, Left, Right, Left, Right, b, a
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateBlueprintMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0; // Reset if mistake
        }
    });

    function activateBlueprintMode() {
        document.body.classList.toggle('blueprint-mode');
        
        if (document.body.classList.contains('blueprint-mode')) {
            alert('🛠️ BLUEPRINT MODE ACTIVATED 🛠️\n\nDesign Sprint secrets unlocked!');
            startConfetti();
        } else {
            stopConfetti();
        }
    }

    // --- Confetti Logic ---
    let confettiCanvas;
    let confettiCtx;
    let confettiAnimId;
    let confettiPieces = [];

    function startConfetti() {
        if (!confettiCanvas) {
            confettiCanvas = document.createElement('canvas');
            confettiCanvas.id = 'confetti-canvas';
            confettiCanvas.style.position = 'absolute';
            confettiCanvas.style.top = '0';
            confettiCanvas.style.left = '0';
            confettiCanvas.style.pointerEvents = 'none';
            confettiCanvas.width = window.innerWidth;
            confettiCanvas.height = window.innerHeight;
            document.body.appendChild(confettiCanvas);
            confettiCtx = confettiCanvas.getContext('2d');
        }
        
        confettiPieces = [];
        for (let i = 0; i < 100; i++) {
            confettiPieces.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height - confettiCanvas.height,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 10 + 5,
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }
        
        animateConfetti();
    }

    function stopConfetti() {
        if (confettiCanvas) {
            cancelAnimationFrame(confettiAnimId);
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            document.body.removeChild(confettiCanvas);
            confettiCanvas = null;
        }
    }

    function animateConfetti() {
        if (!confettiCtx) return;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        confettiPieces.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            if (p.y > confettiCanvas.height) {
                p.y = -20;
                p.x = Math.random() * confettiCanvas.width;
            }

            confettiCtx.save();
            confettiCtx.translate(p.x, p.y);
            confettiCtx.rotate(p.rotation * Math.PI / 180);
            confettiCtx.fillStyle = p.color;
            confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            confettiCtx.restore();
        });

        confettiAnimId = requestAnimationFrame(animateConfetti);
    }
});