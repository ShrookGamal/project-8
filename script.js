document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.replace('fa-bars', 'fa-times');
        } else {
            menuIcon.classList.replace('fa-times', 'fa-bars');
        }
    });

    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.replace('fa-times', 'fa-bars');
        });
    });

    const handleScroll = () => {
        let scrollY = window.pageYOffset;
        let current = "";

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 160;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active-nav');
            if (current && item.getAttribute('href').includes(current)) {
                item.classList.add('active-nav');
            }
        });

        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
});

function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const loc = document.getElementById('location').value;
    const msg = document.getElementById('msg').value;

    if (!name || !service || !loc) {
        alert("لطفاً أكمل البيانات الأساسية");
        return;
    }

    const phone = "966558095484";
    const text = `طلب خدمة جديد من الموقع:%0A- الاسم: ${name}%0A- الخدمة: ${service}%0A- الموقع: ${loc}%0A- ملاحظات: ${msg}`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}