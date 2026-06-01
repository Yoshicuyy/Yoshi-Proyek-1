document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ANIMASI KLIK: Ledakan Partikel Global (Click Burst)
    // ==========================================
    const particleContainer = document.getElementById('particle-container');

    window.addEventListener('click', (e) => {
        // Jangan picu jika yang diklik adalah tombol/kartu (agar tidak bertabrakan)
        if (e.target.classList.contains('btn') || e.target.closest('.card')) return;

        createParticleBurst(e.clientX, e.clientY);
    });

    function createParticleBurst(x, y) {
        const particleCount = 15; // Jumlah partikel per klik
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('click-particle');
            
            // Posisi awal partikel tepat di kursor mouse
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            // Menentukan arah ledakan acak menggunakan variabel CSS
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 80 + 40; // Jarak ledakan
            const mx = Math.cos(angle) * velocity;
            const my = Math.sin(angle) * velocity;

            particle.style.setProperty('--mx', `${mx}px`);
            particle.style.setProperty('--my', `${my}px`);

            // Variasi warna partikel (Cyan / Purple)
            particle.style.background = Math.random() > 0.5 ? '#00d2ff' : '#9d4edd';

            particleContainer.appendChild(particle);

            // Hapus partikel setelah animasi selesai
            particle.addEventListener('animationend', () => {
                particle.remove();
            });
        }
    }

    // ==========================================
    // 2. ANIMASI KLIK TOMBOL: Efek Ripple Internal
    // ==========================================
    const clickButtons = document.querySelectorAll('.btn-click-effect, .btn');
    
    clickButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            ripple.addEventListener('animationend', () => {
                ripple.remove();
            });
        });
    });

    // ==========================================
    // 3. ANIMASI SCROLL: Reveal & Parallax Elemen
    // ==========================================
    const scrollElements = document.querySelectorAll('.target-scroll');
    const glowBg = document.getElementById('glow');

    const handleScrollAnimation = () => {
        const triggerBottom = window.innerHeight * 0.85;

        scrollElements.forEach(el => {
            const boxTop = el.getBoundingClientRect().top;

            // Jika elemen masuk ke area pandang, tambahkan kelas .visible
            if (boxTop < triggerBottom) {
                el.classList.add('visible');
            } else {
                el.classList.remove('visible'); // Opsional: Animasi ulang saat scroll up
            }
        });

        // Efek Parallax pada background glow saat di-scroll
        const scrolled = window.scrollY;
        glowBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    };

    // Jalankan sekali saat load pertama
    handleScrollAnimation();
    // Jalankan setiap kali user melakukan scroll
    window.addEventListener('scroll', handleScrollAnimation);

    // ==========================================
    // 4. ANIMASI MOUSE MOVE: Efek Kursor Magnetik Latar Belakang
    // ==========================================
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX * 0.05;
        const y = e.clientY * 0.05;
        // Memberikan sedikit pergeseran pada latar cahaya mengikuti mouse
        glowBg.style.left = `calc(-20% + ${x}px)`;
        glowBg.style.top = `calc(-20% + ${y}px)`;
    });
});