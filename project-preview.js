const animatePreview = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');

document.querySelectorAll('.site-preview').forEach((preview) => {
    let frame = 0;

    preview.addEventListener('pointerenter', (event) => {
        if (!animatePreview.matches || event.pointerType !== 'mouse') return;
        cancelAnimationFrame(frame);

        let lastTime;
        let position = preview.scrollTop;

        function step(time) {
            if (!animatePreview.matches) return;
            const bottom = preview.scrollHeight - preview.clientHeight;
            position = Math.min(bottom, position + Math.min(time - (lastTime ?? time), 40) * 0.19);
            preview.scrollTop = position;
            lastTime = time;
            if (position < bottom) frame = requestAnimationFrame(step);
        }

        frame = requestAnimationFrame(step);
    });

    preview.addEventListener('pointerleave', (event) => {
        cancelAnimationFrame(frame);
        if (event.pointerType === 'mouse' && animatePreview.matches) {
            preview.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    preview.addEventListener('wheel', () => cancelAnimationFrame(frame), { passive: true });
    preview.addEventListener('keydown', () => cancelAnimationFrame(frame));
});
