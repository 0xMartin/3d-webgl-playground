/* ============================================================================
 * <script src="../fps_limiter.js"></script> in your HTML head (game / animation) to enable FPS limiting
 * ============================================================================ */
(function initPlaygroundFPSCap(targetFPS = 60, maxDPR = 1.5) {
    // Volitelné omezení Retina pixelRatio (1.5 místo 2.0 = o 44 % méně pixelů pro GPU,
    // obraz na MacBooku zůstane ostrý). Pokud nechcete DPR měnit, nastavte maxDPR = null.
    if (maxDPR && window.devicePixelRatio > maxDPR) {
        try {
            Object.defineProperty(window, 'devicePixelRatio', {
                get: () => maxDPR,
                configurable: true
            });
        } catch (err) {
            console.warn('Could not override devicePixelRatio:', err);
        }
    }

    const nativeRAF = window.requestAnimationFrame.bind(window);
    const nativeCancelRAF = window.cancelAnimationFrame.bind(window);

    // Malá tolerance 1.2 ms zajistí stabilních 60 FPS i na běžných 60Hz displejích
    const frameInterval = (1000 / targetFPS) - 1.2;

    let nextId = 1;
    let callbacks = new Map();
    let lastFrameTime = 0;
    let isLoopRunning = false;

    function masterTick(now) {
        if (callbacks.size === 0) {
            isLoopRunning = false;
            return;
        }

        nativeRAF(masterTick);

        // Pauza při přepnutí na jinou záložku
        if (document.hidden) return;

        // Přeskočit snímek, pokud ještě neuplynul interval pro 60 FPS
        if (now - lastFrameTime < frameInterval) return;
        lastFrameTime = now;

        // Bezpečně spustit všechny naplánované callbacky pro tento snímek
        const batch = Array.from(callbacks.values());
        callbacks.clear();

        for (let i = 0; i < batch.length; i++) {
            try {
                batch[i](now);
            } catch (err) {
                console.error('Error in throttled animation frame:', err);
            }
        }
    }

    // Přepsání globálního requestAnimationFrame / cancelAnimationFrame
    window.requestAnimationFrame = function (callback) {
        const id = nextId++;
        callbacks.set(id, callback);
        if (!isLoopRunning) {
            isLoopRunning = true;
            nativeRAF(masterTick);
        }
        return id;
    };

    window.cancelAnimationFrame = function (id) {
        if (!callbacks.delete(id)) {
            nativeCancelRAF(id);
        }
    };
})(60, 1.5);