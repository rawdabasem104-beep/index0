// هذا المثال لا يتطلب كود JavaScript معقد
// ولكن يمكن استخدامه لإضافة وظائف مثل:
// - تأثيرات التمرير (scrolling effects)
// - قوائم منسدلة (dropdown menus)
// - التحقق من صحة النماذج (form validation)

// كمثال بسيط، يمكنك استخدام هذا الكود لإضافة فئة (class) عند التمرير
// لإظهار العناصر بشكل تدريجي

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .service-card').forEach(element => {
    element.classList.add('hidden');
    observer.observe(element);
});