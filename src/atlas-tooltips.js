export function wireAtlasTooltips(tooltip, buttons) {
    const scope = new AbortController();
    const options = { signal: scope.signal };
    let target;
    let delay;
    let keepWarmUntil = 0;

    function dismiss() {
        clearTimeout(delay);
        tooltip.hidden = true;
        target = undefined;
    }

    function refresh() {
        if (target) tooltip.textContent = target.getAttribute('aria-label');
    }

    function show(button, wait) {
        clearTimeout(delay);
        target = button;
        if (wait) tooltip.hidden = true;
        delay = setTimeout(() => {
            refresh();
            tooltip.hidden = false;
            keepWarmUntil = performance.now() + 650;
        }, wait);
    }

    function leave(button) {
        if (target !== button || document.activeElement === button) return;
        const wasOpen = !tooltip.hidden;
        clearTimeout(delay);
        if (wasOpen) {
            keepWarmUntil = performance.now() + 650;
            delay = setTimeout(dismiss, 160);
        } else dismiss();
    }

    for (const button of buttons) {
        button.removeAttribute('title');
        button.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                show(button, performance.now() < keepWarmUntil ? 0 : 400);
            }
        }, options);
        button.addEventListener('pointerleave', () => leave(button), options);
        button.addEventListener('focus', () => {
            if (button.matches(':focus-visible')) show(button, 0);
        }, options);
        button.addEventListener('blur', () => {
            if (target === button) dismiss();
        }, options);
    }
    tooltip.addEventListener('pointerenter', () => clearTimeout(delay), options);
    tooltip.addEventListener('pointerleave', () => {
        if (target && document.activeElement !== target) dismiss();
    }, options);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') dismiss();
    }, options);

    return { refresh, dispose() { scope.abort(); dismiss(); } };
}
