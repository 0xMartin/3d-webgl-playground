/**
 * ============================================================================
 * 3D WEBGL PLAYGROUND — SHARED CATALOG LOADER (./lib/catalog_loader.js)
 * ============================================================================
 * Loads the root index manifest (./index.json) and fetches each game's own
 * metadata file (<gameDir>/meta.json), normalizing `htmlPath` (<gameDir>/index.html)
 * and `imagePath` (<gameDir>/main.png) so both index.html and list.html share
 * one unified catalog pipeline.
 */

(function (global) {
    'use strict';

    function normalizeGameDir(rawPath) {
        if (!rawPath || typeof rawPath !== 'string') return '';
        let p = rawPath.trim().replace(/\\/g, '/');
        p = p.replace(/^\.\/+/, '').replace(/\/+$/, '');
        return p;
    }

    function normalizeGameItem(rawMeta, gameDir) {
        const cleanDir = normalizeGameDir(gameDir);
        const derivedId = cleanDir.split('/').pop() || rawMeta.id || 'game';
        const item = Object.assign({}, rawMeta);

        if (!item.id) item.id = derivedId;
        if (!item.title) item.title = item.id;

        item.gameDir = cleanDir;
        item.htmlPath = item.htmlPath || (cleanDir ? `./${cleanDir}/index.html` : `./data/${item.id}/index.html`);
        item.imagePath = item.imagePath || (cleanDir ? `./${cleanDir}/main.png` : `./data/${item.id}/main.png`);

        if (!/^(https?:\/\/|\/|\.)/.test(item.htmlPath)) {
            item.htmlPath = `./${item.htmlPath}`;
        }
        if (!/^(https?:\/\/|\/|\.)/.test(item.imagePath)) {
            item.imagePath = `./${item.imagePath}`;
        }

        return item;
    }

    async function loadSingleGameMeta(gameDir, fetchOpts) {
        const cleanDir = normalizeGameDir(gameDir);
        if (!cleanDir) return null;

        const metaUrl = `./${cleanDir}/meta.json`;
        try {
            const res = await fetch(metaUrl, fetchOpts);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const meta = await res.json();
            if (!meta || typeof meta !== 'object') return null;
            return normalizeGameItem(meta, cleanDir);
        } catch (err) {
            console.warn(`[catalog_loader] Failed to load ${metaUrl}:`, err.message);
            return null;
        }
    }

    async function loadPlaygroundCatalog(options) {
        const opts = Object.assign({
            indexUrl: './index.json',
            fallbackData: null
        }, options || {});

        const fetchOpts = { cache: 'no-cache' };
        let indexData = null;
        let fromIndexJson = false;

        try {
            const res = await fetch(opts.indexUrl, fetchOpts);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            indexData = await res.json();
            fromIndexJson = true;
        } catch (err) {
            console.warn(`[catalog_loader] Could not fetch ${opts.indexUrl}:`, err.message);
        }

        if (indexData && Array.isArray(indexData.games)) {
            const loaded = await Promise.all(
                indexData.games.map(dir => loadSingleGameMeta(dir, fetchOpts))
            );
            const items = loaded.filter(Boolean);
            return {
                siteTitle: indexData.siteTitle || '3D WebGL Playground',
                siteSubtitle: indexData.siteSubtitle || '',
                items,
                fromIndexJson: true
            };
        }

        const fb = opts.fallbackData || {};
        const fbItems = Array.isArray(fb.items)
            ? fb.items.map(it => normalizeGameItem(it, it.gameDir || `data/${it.id || ''}`))
            : [];

        return {
            siteTitle: (indexData && indexData.siteTitle) || fb.siteTitle || '3D WebGL Playground',
            siteSubtitle: (indexData && indexData.siteSubtitle) || fb.siteSubtitle || '',
            items: fbItems,
            fromIndexJson
        };
    }

    global.PlaygroundCatalog = {
        loadPlaygroundCatalog,
        loadSingleGameMeta,
        normalizeGameItem
    };
})(typeof window !== 'undefined' ? window : globalThis);
