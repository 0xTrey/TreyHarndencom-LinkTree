const arc = 120;

export function wireAtlasCompass(input, readAngle, turn, min, max, home) {
    const scope = new AbortController();
    const options = { signal: scope.signal };
    const dial = input.parentElement;
    let lastAngle;

    function update() {
        const angle = readAngle();
        if (angle === lastAngle) return;
        lastAngle = angle;
        const position = (angle - min) / (max - min);
        input.value = String(Math.round(position * 100));
        dial.style.setProperty('--compass-angle', `${(position * 2 - 1) * arc}deg`);
        const degrees = Math.round((angle - home) * 180 / Math.PI);
        input.setAttribute('aria-valuetext', degrees === 0 ? 'Centered' :
            `${Math.abs(degrees)} degrees ${degrees < 0 ? 'left' : 'right'}`);
    }

    input.addEventListener('input', () => turn(min + (max - min) * input.valueAsNumber / 100), options);

    function turnAtPointer(event) {
        const rect = dial.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        if (Math.hypot(x, y) < 6) return;
        const degrees = Math.atan2(x, -y) * 180 / Math.PI;
        if (Math.abs(degrees) > 155) return;
        const position = (Math.max(-arc, Math.min(arc, degrees)) + arc) / (2 * arc);
        turn(min + (max - min) * position);
    }

    input.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.preventDefault();
        input.focus({ preventScroll: true });
        input.setPointerCapture(event.pointerId);
        turnAtPointer(event);
    }, options);
    input.addEventListener('pointermove', event => {
        if (input.hasPointerCapture(event.pointerId)) turnAtPointer(event);
    }, options);

    return { update, dispose() { scope.abort(); } };
}
