
import { useEffect, useRef } from "react";

export default function GoldenParticles() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let animationFrame;
        let particles = [];
        let width = 0;
        let height = 0;

        const PARTICLE_COUNT = 75;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const createParticle = (randomY = true) => ({
            x: Math.random() * width,
            y: randomY ? Math.random() * height : height + 10,
            radius: Math.random() * 2 + 0.5,
            speedY: Math.random() * 0.45 + 0.15,
            speedX: (Math.random() - 0.5) * 0.35,
            opacity: Math.random() * 0.6 + 0.2,
            twinkle: Math.random() * 0.025 + 0.005,
            phase: Math.random() * Math.PI * 2
        });

        const init = () => {
            particles = Array.from(
                { length: PARTICLE_COUNT },
                () => createParticle()
            );
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.x += particle.speedX;
                particle.y -= particle.speedY;
                particle.phase += particle.twinkle;

                const glow =
                    particle.opacity *
                    (0.65 + Math.sin(particle.phase) * 0.35);

                ctx.beginPath();
                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = `rgba(230, 190, 105, ${glow})`;
                ctx.shadowBlur = 12;
                ctx.shadowColor = "rgba(218, 172, 82, 0.9)";
                ctx.fill();

                if (
                    particle.y < -10 ||
                    particle.x < -10 ||
                    particle.x > width + 10
                ) {
                    Object.assign(particle, createParticle(false));
                }
            });

            ctx.shadowBlur = 0;
            animationFrame = requestAnimationFrame(animate);
        };

        resize();
        init();
        animate();

        window.addEventListener("resize", resize);

        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="golden-particles"
            aria-hidden="true"
        />
    );
}
