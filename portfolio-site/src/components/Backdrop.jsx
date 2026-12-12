import React, { useContext, useEffect, useRef } from 'react';

import { AppContext } from '../providers/AppStateProvider';

// Distance in px under which two dots are joined by a line
const LINK = 150;

const COLORS = {
    dark: { line: '70,118,230', dots: ['112,152,240', '24,168,200'], lineAlpha: 0.3, dotAlpha: 0.85 },
    light: { line: '29,78,216', dots: ['29,78,216', '14,116,144'], lineAlpha: 0.2, dotAlpha: 0.6 },
};

// A light particle network on a canvas: slow drifting dots, lines between near ones, dots ease away from the
// pointer. Draws one still frame under reduced motion or while paused.
function startNetwork(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return { setDark() {}, setPaused() {}, stop() {} };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 1;
    let h = 1;
    let pts = [];
    let raf = 0;
    let dark = true;
    let paused = false;
    let alive = true;

    const spawn = () => {
        const a = Math.random() * Math.PI * 2;
        const v = 0.12 + Math.random() * 0.28;
        return {
            x: Math.random() * w,
            y: Math.random() * h,
            vx: Math.cos(a) * v,
            vy: Math.sin(a) * v,
            r: 0.8 + Math.random() * 1.6,
            c: Math.random() < 0.7 ? 0 : 1,
        };
    };

    const draw = () => {
        const c = dark ? COLORS.dark : COLORS.light;
        ctx.clearRect(0, 0, w, h);
        ctx.lineWidth = 1;
        for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            for (let j = i + 1; j < pts.length; j++) {
                const q = pts[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < LINK * LINK) {
                    ctx.strokeStyle = `rgba(${c.line},${((1 - Math.sqrt(d2) / LINK) * c.lineAlpha).toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }
        }
        for (const p of pts) {
            ctx.fillStyle = `rgba(${c.dots[p.c]},${c.dotAlpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    const step = () => {
        for (const p of pts) {
            if (fine) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < 14400 && d2 > 0.01) {
                    const d = Math.sqrt(d2);
                    const f = ((120 - d) / 120) * 0.9;
                    p.x += (dx / d) * f;
                    p.y += (dy / d) * f;
                }
            }
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > w) {
                p.vx *= -1;
                p.x = Math.min(w, Math.max(0, p.x));
            }
            if (p.y < 0 || p.y > h) {
                p.vy *= -1;
                p.y = Math.min(h, Math.max(0, p.y));
            }
        }
    };

    const loop = () => {
        raf = 0;
        if (!alive || paused || reduce) return;
        step();
        draw();
        raf = requestAnimationFrame(loop);
    };

    const kick = () => {
        if (!raf && alive && !paused && !reduce) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
        const r = canvas.getBoundingClientRect();
        w = Math.max(1, r.width);
        h = Math.max(1, r.height);
        // sharp on most screens, but never more than about 3.5 million canvas pixels
        const scale = Math.min(Math.min(window.devicePixelRatio || 1, 1.5), Math.sqrt(3500000 / (w * h)));
        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        // about one dot per 15,000 px², between 24 and 200
        const n = Math.max(24, Math.min(200, Math.round((w * h) / 15000)));
        while (pts.length < n) pts.push(spawn());
        pts.length = n;
        draw();
    };

    const onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
        mouse.x = -9999;
        mouse.y = -9999;
    };

    if (fine) {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('pointerleave', onLeave);
    }
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    return {
        setDark(d) {
            if (d === dark) return;
            dark = d;
            draw();
        },
        setPaused(p) {
            paused = p;
            kick();
        },
        stop() {
            alive = false;
            if (raf) cancelAnimationFrame(raf);
            ro.disconnect();
            window.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerleave', onLeave);
        },
    };
}

// The moving background: the particle network (fixed to the viewport) and soft colour glows that drift
// across the whole page. Both stop when the visitor pauses motion.
const Backdrop = () => {
    const canvasRef = useRef(null);
    const netRef = useRef(null);
    const { motionPaused } = useContext(AppContext);

    useEffect(() => {
        const net = startNetwork(canvasRef.current);
        netRef.current = net;

        const html = document.documentElement;
        const syncTheme = () => net.setDark(html.classList.contains('dark'));
        syncTheme();
        const observer = new MutationObserver(syncTheme);
        observer.observe(html, { attributes: true, attributeFilter: ['class'] });

        return () => {
            observer.disconnect();
            net.stop();
            netRef.current = null;
        };
    }, []);

    useEffect(() => {
        netRef.current?.setPaused(motionPaused);
    }, [motionPaused]);

    return (
        <>
            <canvas ref={canvasRef} className="net" aria-hidden="true" />
            <div className="atmo" aria-hidden="true">
                <span className="blob blob-1 loop" />
                <span className="blob blob-2 loop" />
                <span className="blob blob-3 loop" />
                <span className="blob blob-4 loop" />
            </div>
        </>
    );
};

export default Backdrop;
