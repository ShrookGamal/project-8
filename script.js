document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    // 1. القائمة المتنقلة للموبايل
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // 2. إغلاق القائمة عند الضغط على أي رابط
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
        });
    });

    // 3. تحديد السكشن النشط (Active Link) في الناف بار
    const changeActiveLink = () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // إزاحة للناف بار
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-links a[href*=' + sectionId + ']').classList.add('active-nav');
            } else {
                document.querySelector('.nav-links a[href*=' + sectionId + ']').classList.remove('active-nav');
            }
        });
    };

    // 4. أنميشن الظهور عند التمرير (Reveal on Scroll)
    const revealElements = () => {
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add("active");
            }
        });
    };

    // تشغيل الدوال عند التمرير
    window.addEventListener('scroll', () => {
        changeActiveLink();
        revealElements();
    });

    // تشغيل أولي عند تحميل الصفحة
    revealElements();
});
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');

    // 1. منيو الموبايل
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');
    });

    // 2. تفعيل الروابط عند التمرير (Active Link)
    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach((a) => {
            a.classList.remove("active-nav");
            if (a.getAttribute("href").includes(current)) {
                a.classList.add("active-nav");
            }
        });

        // 3. أنميشن الظهور (Reveal)
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) { // تم تقليل المسافة ليظهر بسرعة
                el.classList.add("active");
            }
        });
    });

    // إغلاق المنيو عند الضغط على رابط
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remove('fa-times');
        });
    });
});

// دالة إرسال الواتساب
function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const loc = document.getElementById('location').value;
    const msg = document.getElementById('msg').value;

    if(!name || !service || !loc) {
        alert("لطفاً أكمل البيانات الأساسية");
        return;
    }

    const phone = "966558095484";
    const text = `طلب خدمة جديد من الموقع:%0A- الاسم: ${name}%0A- الخدمة: ${service}%0A- الموقع: ${loc}%0A- ملاحظات: ${msg}`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}