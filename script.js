// Müzik Kontrolleri
const music = document.getElementById('fbMusic');
const playBtn = document.getElementById('playBtn');
const volumeSlider = document.getElementById('volumeSlider');

playBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        playBtn.innerText = "⏸️"; // Duraklat ikonu
    } else {
        music.pause();
        playBtn.innerText = "▶️"; // Oynat ikonu
    }
});

// Ses seviyesini ayarla
volumeSlider.addEventListener('input', (e) => {
    music.volume = e.target.value;
});

// Sayı Sayacı Animasyonu
const counters = document.querySelectorAll('.counter');
const speed = 100; // Sayma hızı

const runCounter = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Sayfa kaydırıldığında sayaçların başlamasını sağla
let observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) {
        runCounter();
        observer.disconnect(); // Sadece bir kere çalışsın
    }
}, { threshold: 0.5 });

if(document.querySelector('#trophies')) {
    observer.observe(document.querySelector('#trophies'));
}