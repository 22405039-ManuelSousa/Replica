'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

export default function ProductSpinner() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    
    const [textState, setTextState] = useState({
        text: "REPLICA",
        link: "",
        showButton: false
    });

    const { scrollYProgress } = useScroll();

    // 1. Carregar as Imagens
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const frameCount = 64; 

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const filename = `ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
                img.src = `/assets/spin/${filename}`;
                await new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve;
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setIsLoaded(true);
        };
        loadImages();
    }, []);

    // 2. Render Loop
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const parentWidth = window.innerWidth;
        const parentHeight = window.innerHeight;
        const dpr = window.devicePixelRatio || 1;

        canvas.width = parentWidth * dpr;
        canvas.height = parentHeight * dpr;
        canvas.style.width = `${parentWidth}px`;
        canvas.style.height = `${parentHeight}px`;

        ctx.scale(dpr, dpr);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, parentWidth, parentHeight);

        const img = images[index];
        // Mantemos o zoom para esconder as bordas
        const scale = Math.max(parentWidth / img.width, parentHeight / img.height) * 1.15;
        
        const x = (parentWidth / 2) - (img.width / 2) * scale;
        const y = (parentHeight / 2) - (img.height / 2) * scale;

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // 3. Scroll Controller
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            Math.floor(latest * (images.length - 1)),
            images.length - 1
        );
        requestAnimationFrame(() => renderFrame(frameIndex));

        // Lógica do Texto
        let newText = "REPLICA";
        let newLink = "";
        let showButton = false;
        
        if (latest < 0.15) { 
            newText = "REPLICA";
            newLink = "";
            showButton = false;
        } else if (latest >= 0.15 && latest < 0.40) {
            newText = "CATALOG";
            newLink = "#catalog";
            showButton = true;
        } else if (latest >= 0.40 && latest < 0.75) {
            newText = "HISTORY";
            newLink = "#history";
            showButton = true;
        } else {
            newText = "REVIEWS";
            newLink = "#reviews";
            showButton = true;
        }

        if (newText !== textState.text) {
            setTextState({ text: newText, link: newLink, showButton });
        }
    });

    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    useEffect(() => {
        const handleResize = () => {
            if (isLoaded && images.length > 0) renderFrame(0);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, images]);

    return (
        <div className="relative h-[350vh] bg-white">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-white">
                
                {/* CONTENTOR DE TEXTO */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none px-4">
                    
                    <AnimatePresence mode="wait">
                        {textState.link ? (
                            // VERSÃO COM LINK (Catalog, History, Reviews)
                            <Link href={textState.link} key={textState.text} className="pointer-events-auto relative group flex flex-col items-center justify-center">
                                
                                {/* 1. O Texto Principal */}
                                <motion.h1 
                                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95, opacity: 0.7 }} // Animação do Dedo
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                    className="text-5xl md:text-9xl font-serif font-bold tracking-widest text-black/80 mix-blend-hard-light drop-shadow-lg text-center"
                                >
                                    {textState.text}
                                </motion.h1>

                                {/* 2. O Botão (Posicionado Absolute para não empurrar o texto) */}
                                {textState.showButton && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute -bottom-16 left-0 right-0 flex justify-center" // Posição fixa abaixo do texto
                                    >
                                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full border border-white/30 shadow-sm animate-bounce">
                                            <span className="text-xs font-mono font-medium text-gray-900">TAP TO VIEW</span>
                                        </div>
                                    </motion.div>
                                )}
                            </Link>
                        ) : (
                            // VERSÃO SEM LINK (REPLICA)
                            <motion.h1 
                                key="replica-title"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, filter: "blur(5px)" }}
                                className="text-5xl md:text-9xl font-serif font-bold tracking-widest text-black/80 mix-blend-overlay drop-shadow-md text-center"
                            >
                                {textState.text}
                            </motion.h1>
                        )}
                    </AnimatePresence>

                </div>

                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover bg-white"
                />
            </div>
        </div>
    );
}