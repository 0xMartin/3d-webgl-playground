/* ============================================================================
 * <script src="../lib/fps_limiter.js"></script> in your HTML head (game / animation) to enable FPS limiting
 * ============================================================================ */
(function initPlaygroundFPSCap(targetFPS = 60, maxDPR = 1.5) {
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

    // Small tolerance ensures stable 60 FPS even on typical 60Hz displays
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

        // Skip frame if the document is hidden to save resources
        if (document.hidden) return;

        // Skip frame if the required interval has not yet passed for the target FPS
        if (now - lastFrameTime < frameInterval) return;
        lastFrameTime = now;

        // Execute all scheduled callbacks for this frame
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

    // Override the global requestAnimationFrame / cancelAnimationFrame with throttled versions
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