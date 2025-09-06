(function () {
    var overlay = document.getElementById('lightbox');
    var imgEl = document.getElementById('lightbox-img');
    if (!overlay || !imgEl) return;

    function openLightbox(src, alt) {
        imgEl.src = src;
        imgEl.alt = alt || '预览图片';
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        imgEl.src = '';
    }

    // 点击页面中可预览的图片
    document.addEventListener('click', function (e) {
        var target = e.target;
        if (!(target instanceof HTMLElement)) return;
        if (target.tagName === 'IMG') {
            // 只针对内容区域图片，避免logo或其他无关图
            // 可按需添加更具体的选择器，如 .content img
            openLightbox(target.src, target.alt);
        }
    });

    // 点击遮罩关闭
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
            closeLightbox();
        }
    });

    // 按 ESC 关闭
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
})();


