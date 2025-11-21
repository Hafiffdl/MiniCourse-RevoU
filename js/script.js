/// Function to validate the message form (to be implemented)

const form = document.getElementById('msg-form');
const resultBox = document.getElementById('msg-result');
const currentTime = document.getElementById('current-time');
const resultNama = document.getElementById('result-nama');
const resultTgl = document.getElementById('result-tgl');
const resultJk = document.getElementById('result-jk');
const resultPesan = document.getElementById('result-pesan');
const welcomeSpeech = document.getElementById('welcome-speech');

// Saat halaman dibuka, prompt nama
if (welcomeSpeech) {
    let userName = prompt('Please enter your name:');
    if (!userName || userName.trim() === '') {
        userName = 'Guest';
    }
    welcomeSpeech.innerText = 'Hi ' + userName;
}

if(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const nama = document.getElementById('nama').value;
        const tgl = document.getElementById('tgl').value;
        const jk = form.querySelector('input[name="jk"]:checked')?.value || '';
        const pesan = document.getElementById('pesan').value;
        const now = new Date();
        currentTime.textContent = now.toString();
        resultNama.textContent = nama;
        resultTgl.textContent = tgl;
        resultJk.textContent = jk;
        resultPesan.textContent = pesan;
    });
}

// Hamburger menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('show');
        });
        
        // Close nav when clicking outside
        document.addEventListener('click', function(e) {
            if (!mainNav.contains(e.target) && !navToggle.contains(e.target) && window.innerWidth <= 800) {
                navToggle.classList.remove('active');
                mainNav.classList.remove('show');
            }
        });
        
        // Close nav on link click (mobile)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 800) {
                    navToggle.classList.remove('active');
                    mainNav.classList.remove('show');
                }
            });
        });
        
        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (window.innerWidth > 800) {
                    navToggle.classList.remove('active');
                    mainNav.classList.remove('show');
                }
            }, 250);
        });
    }
});