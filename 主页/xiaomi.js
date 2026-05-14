document.addEventListener('DOMContentLoaded', function () {
    // 图片容器和幻灯片元素
    const boxWrapper = document.getElementById('box-wrapper');
    const slides = document.querySelectorAll('.box-wrapper a');
    const totalSlides = slides.length;
    let currentIndex = 0;

    // 点状按钮
    const dotButtons = document.querySelectorAll('#dot-buttons a');

    // 更新轮播图位置和点状按钮状态
    function updateCarousel() {
        boxWrapper.style.transform = `translateX(${-currentIndex * 100 / totalSlides}%)`;

        // 更新点状按钮的状态
        dotButtons.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // 移动到指定的幻灯片
    function moveSlide(step) {
        currentIndex = (currentIndex + step + totalSlides) % totalSlides;
        updateCarousel();
    }

    // 点击点状按钮跳转到对应的幻灯片
    dotButtons.forEach((dot, index) => {
        dot.addEventListener('click', (event) => {
            event.preventDefault();
            currentIndex = index;
            updateCarousel();
        });
    });

    // 自动播放功能
    let autoplayInterval;

    // 开始自动播放
    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(() => moveSlide(1), 3000); // 每3秒切换到下一张
    }

    // 停止自动播放
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    // 初始化自动播放
    startAutoplay();

    // 当鼠标悬停在轮播图上时暂停自动播放，移开后继续播放
    const carouselContainer = document.querySelector('.box');
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);

    // 添加左右按钮点击事件监听器
    var left = document.querySelector(".button-left");
    var right = document.querySelector(".button-right");

    left.addEventListener('click', () => {
        moveSlide(-1);
    });

    right.addEventListener('click', () => {
        moveSlide(1);
    });

    // 初始化轮播图的位置
    updateCarousel();
});




// 商品替换
document.addEventListener('DOMContentLoaded', function () {
    // 获取所有需要的DOM元素
    const tabs = document.querySelectorAll('.tab-item');
    const title = document.getElementById('categoryTitle');

    // 绑定点击事件到每个标签项上
    tabs.forEach(tab => {
        tab.addEventListener('mouseenter', function () {
            // 更新标题文字
            title.textContent = this.textContent;

            // 移除所有活动状态并设置当前标签为活动状态
            tabs.forEach(t => t.classList.remove('tab-active'));
            this.classList.add('tab-active');

            // 切换商品列表可见性
            const category = this.getAttribute('data-category');
            document.querySelectorAll('.category-items').forEach(items => {
                if (items.classList.contains(category)) {
                    items.style.display = 'block';
                } else {
                    items.style.display = 'none';
                }
            });
        });
    });

    // 初始化默认选中项
    const defaultTab = document.querySelector('.tab-item.tab-active');
    if (defaultTab) {
        defaultTab.dispatchEvent(new MouseEvent('mouseenter'));
    }
});













// 购物车
document.addEventListener('DOMContentLoaded', function () {
    // 获取DOM元素并缓存
    const cartLink = document.querySelector('.cart-link');
    const cartPopup = document.querySelector('.cart-popup');
    const submitOrderButton = document.getElementById('submitOrder');

    // 封装显示/隐藏弹出框的逻辑
    function togglePopup(visible) {
        if (visible) {
            cartPopup.classList.add('visible');
        } else {
            cartPopup.classList.remove('visible');
        }
    }

    // 当鼠标进入购物车链接或弹出框时显示弹出框
    function handleMouseEnter() {
        togglePopup(true);
    }

    // 当鼠标离开购物车链接或弹出框时延迟隐藏弹出框
    function handleMouseLeave(event) {
        const relatedTarget = event.relatedTarget;
        if (!cartPopup.contains(relatedTarget) && !cartLink.contains(relatedTarget)) {
            setTimeout(() => {
                if (!cartPopup.matches(':hover') && !cartLink.matches(':hover')) {
                    togglePopup(false);
                }
            }, 200); // 延迟一段时间再检查，确保用户体验平滑
        }
    }

    // 添加事件监听器
    [cartLink, cartPopup].forEach(element => {
        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);
    });

    // 提交订单按钮点击事件
    submitOrderButton.addEventListener('click', function (event) {
        event.preventDefault(); // 防止默认行为

        // 收集购物车中的商品信息
        const cartItems = Array.from(document.querySelectorAll('#cartItemsList .popup-order')).map(item => {
            const title = item.querySelector('.title').textContent;
            const priceText = item.querySelector('.price').textContent;
            const quantity = parseInt(item.querySelector('.quantity').value, 10);
            const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));

            return { name: title, price, quantity };
        });

        // 将购物车数据编码为URL参数
        const urlParams = new URLSearchParams();
        urlParams.set('cart', JSON.stringify(cartItems));

        // 跳转到order.html并传递购物车数据
        window.location.href = 'order.html?' + urlParams.toString();
    });
});