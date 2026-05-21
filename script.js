// تأثير حركي عند الضغط على الكارت بالكامل للفساتين
function animateCard(card) {
    card.classList.add('clicked');
    // إزالة الكلاس بعد انتهاء الأنيميشن حتى يمكن تكراره
    setTimeout(() => {
        card.classList.remove('clicked');
    }, 400);
}

// التحكم بالسلة والتأثيرات الصوتية والبصرية
document.addEventListener('DOMContentLoaded', () => {
    const cartCount = document.getElementById('cart-count');
    const clickSound = document.getElementById('click-sound');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    let count = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // منع تداخل الضغط مع الكارت الأساسي
            e.stopPropagation();

            // 1. زيادة العداد الخاص بالسلة
            count++;
            cartCount.textContent = count;

            // 2. تشغيل صوت الكليك الرقمي الناعم
            clickSound.currentTime = 0; // لإعادة الصوت للبداية إذا تم الضغط بسرعة
            clickSound.play().catch(error => {
                console.log("تم حظر الصوت مؤقتاً من المتصفح حتى تتفاعل مع الصفحة أولاً.");
            });

            // 3. خلق تأثير تناثر النجوم المتفاعلة
            createStarBurst(e);
        });
    });
});

// دالة لتوليد تأثير النجوم المتناثرة مكان الضغط
function createStarBurst(e) {
    const button = e.target;
    
    // إنشاء 6 نجوم صغيرة تتطاير في اتجاهات مختلفة
    for (let i = 0; i < 6; i++) {
        const star = document.createElement('span');
        star.classList.add('star-particle');
        star.innerHTML = '✨';
        
        // تحديد مكان خروج النجمة بناءً على موضع مؤشر الفأرة
        star.style.left = e.clientX + 'px';
        star.style.top = e.clientY + 'px';
        star.style.position = 'fixed'; // لضمان ظهورها فوق كل العناصر الحالية

        // توليد زوايا عشوائية لحركة النجوم وث ثنائيات أبعاد عشوائية (X, Y)
        const x = (Math.random() - 0.5) * 100 + 'px';
        const y = (Math.random() - 0.5) * 100 - 50 + 'px'; // جعلها ترتفع للأعلى قليلاً
        
        star.style.setProperty('--x', x);
        star.style.setProperty('--y', y);
        
        document.body.appendChild(star);
        
        // مسح النجمة من الصفحة بعد انتهاء حركتها مباشرة
        setTimeout(() => {
            star.remove();
        }, 600);
    }
}