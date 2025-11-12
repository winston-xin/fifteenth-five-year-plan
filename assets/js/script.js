// 滚动动画效果
function animateOnScroll() {
    const goalItems = document.querySelectorAll('.goal-item');
    const statCards = document.querySelectorAll('.stat-card');
    
    goalItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            item.classList.add('visible');
        }
    });
    
    statCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 200);
        }
    });
}

// 初始化
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('resize', animateOnScroll);

// 初始加载时触发一次
setTimeout(animateOnScroll, 100);