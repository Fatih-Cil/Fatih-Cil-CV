document.querySelectorAll('.theme-btn').forEach(button => {
    button.addEventListener('click', () => {
        const theme = button.getAttribute('data-theme');
        document.documentElement.setAttribute('data-theme', theme);
        
        // Tercihi localStorage'a kaydet
        localStorage.setItem('preferred-theme', theme);
    });
});

// Sayfa yüklendiğinde son seçilen temayı uygula
const savedTheme = localStorage.getItem('preferred-theme') || 'dark-blue';
document.documentElement.setAttribute('data-theme', savedTheme); 