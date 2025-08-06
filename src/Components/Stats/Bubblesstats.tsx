// Bubblesstats.tsx
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Bubblesstats() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const bubbleCount = 8;

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                const width = containerRef.current.offsetWidth || window.innerWidth;
                const height = containerRef.current.offsetHeight || 500;

                setDimensions({
                    width: width,
                    height: height
                });
            }
        };

        updateDimensions();

        const timeoutId = setTimeout(updateDimensions, 100);

        window.addEventListener('resize', updateDimensions);

        return () => {
            window.removeEventListener('resize', updateDimensions);
            clearTimeout(timeoutId);
        };
    }, []);

    const generateBubbles = () => {
        return Array.from({ length: bubbleCount }).map((_, i) => ({
            id: i,
            size: Math.random() * 60 + 20,
            x: Math.random() * (dimensions.width - 100),
            y: Math.random() * (dimensions.height - 100),
            z: Math.random() * 100,
            delay: Math.random() * 5,
            duration: Math.random() * 15 + 10,
            opacity: Math.random() * 0.5 + 0.2,
            xMovement: (Math.random() - 0.5) * 1.5,
            yMovement: (Math.random() - 0.5) * 1.5,
            zMovement: Math.random() * 0.2 - 0.1
        }));
    };

    const [bubbles, setBubbles] = useState(generateBubbles());

    useEffect(() => {
        if (dimensions.width > 0 && dimensions.height > 0) {
            setBubbles(generateBubbles());
        }
    }, [dimensions]);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 overflow-hidden pointer-events-none z-30"
        >
            {bubbles.map((bubble) => (
                <motion.div
                    key={bubble.id}
                    className="absolute rounded-full bg-gradient-to-br from-[#517AFF]/30 to-[#BECBFF]/30 backdrop-blur-[1px]"
                    style={{
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        left: `${bubble.x}px`,
                        top: `${bubble.y}px`,
                        opacity: bubble.opacity,
                        transform: `translateZ(${bubble.z}px)`,
                        boxShadow: `0 0 15px rgba(58, 88, 129, 0.5)`
                    }}
                    initial={{
                        x: 0,
                        y: 0,
                        z: 0
                    }}
                    animate={{
                        x: [0, bubble.xMovement * 100, 0],
                        y: [0, bubble.yMovement * 100, 0],
                        z: [0, bubble.z * 0.5, 0],
                        opacity: [bubble.opacity, bubble.opacity * 1.8, bubble.opacity],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        duration: bubble.duration,
                        delay: bubble.delay,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
}

export default Bubblesstats;
