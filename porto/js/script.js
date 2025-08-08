document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Ubah background navbar saat scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-dark');
            navbar.classList.add('shadow');
        } else {
            navbar.classList.remove('bg-dark');
            navbar.classList.remove('shadow');
        }
    });
    
    // Smooth scroll untuk link navbar (jika dibutuhkan, Bootstrap sudah handle sebagian)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Hapus class 'active' dari semua link
            navLinks.forEach(link => link.classList.remove('active'));
            // Tambah class 'active' ke link yang di-klik
            this.classList.add('active');
        });
    });

    // Highlight nav link saat scroll ke section tertentu
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
});