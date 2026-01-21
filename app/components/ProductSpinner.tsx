'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';

export default function ProductSpinner() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Estado para controlar o Texto Dinâmico
    const [textState, setTextState] = useState({
        text: "REPLICA",
        link: "", // Se tiver link, torna-se clicável
        opacity: 1
    });

    const { scrollYProgress } = useScroll();

    // 1. Carregar as 64 Imagens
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

        const parentWidth = canvas.parentElement?.clientWidth || window.innerWidth;
        const parentHeight = canvas.parentElement?.clientHeight || window.innerHeight;
        const dpr = window.devicePixelRatio || 1;

        canvas.width = parentWidth * dpr;
        canvas.height = parentHeight * dpr;
        canvas.style.width = `${parentWidth}px`;
        canvas.style.height = `${parentHeight}px`;

        ctx.scale(dpr, dpr);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, parentWidth, parentHeight);

        const img = images[index];
        // Mantemos o Math.min para não cortar o frasco, com margem 0.9
        const scale = Math.min(parentWidth / img.width, parentHeight / img.height) * 0.9;
        
        const x = (parentWidth / 2) - (img.width / 2) * scale;
        const y = (parentHeight / 2) - (img.height / 2) * scale;

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // 3. Lógica Mestra: Scroll controla Frames E Texto
  // 3. Lógica Mestra: Scroll controla Frames E Texto
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isLoaded || images.length === 0) return;

    // A. Controlar o Vídeo (Mantém-se igual)
    const frameIndex = Math.min(
        Math.floor(latest * (images.length - 1)),
        images.length - 1
    );
    requestAnimationFrame(() => renderFrame(frameIndex));

    // B. Controlar o Texto (Scrollytelling - NOVOS TEMPOS)
    let newText = "REPLICA";
    let newLink = "";
    
    // AJUSTE DE TEMPO AQUI:
    
    if (latest < 0.15) { 
        // 1. REPLICA: Agora dura apenas os primeiros 15% do scroll (muito rápido)
        newText = "REPLICA";
        newLink = ""; 
    } 
    else if (latest >= 0.15 && latest < 0.40) {
        // 2. CATALOG: Aparece logo a seguir (dos 15% aos 40%)
        newText = "CATALOG";
        newLink = "#catalog";
    } 
    else if (latest >= 0.40 && latest < 0.75) {
        // 3. HISTORY: Agora tem MUITO mais tempo de ecrã (dos 40% aos 75%)
        newText = "HISTORY";
        newLink = "#history";
    } 
    else {
        // 4. REVIEWS: O final (últimos 25%)
        newText = "REVIEWS";
        newLink = "#reviews";
    }

    if (newText !== textState.text) {
        setTextState({ text: newText, link: newLink, opacity: 1 });
    }
});

    // Render inicial
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    return (
        <div className="relative h-[350vh]">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-white">
                
                {/* Texto Dinâmico */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none">
                    {/* Usamos pointer-events-auto APENAS no link para ele ser clicável */}
                    <div className="pointer-events-auto transition-all duration-500 ease-in-out">
                        {textState.link ? (
                            <Link href={textState.link}>
                                <h1 className="text-6xl md:text-9xl font-serif font-bold tracking-widest text-black mix-blend-overlay opacity-80 hover:scale-105 hover:opacity-100 transition-transform cursor-pointer">
                                    {textState.text}
                                </h1>
                                <p className="text-center text-xs font-mono mt-2 text-gray-500 animate-bounce">↓ Click to view</p>
                            </Link>
                        ) : (
                            <h1 className="text-6xl md:text-9xl font-serif font-bold tracking-widest text-black mix-blend-overlay opacity-80">
                                {textState.text}
                            </h1>
                        )}
                    </div>
                </div>

                {/* Canvas do Vídeo */}
                <canvas
                    ref={canvasRef}
                    className="w-full h-full mix-blend-multiply"
                />
            </div>
        </div>
    );
}