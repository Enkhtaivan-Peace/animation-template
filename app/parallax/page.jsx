"use client";
import Contents from "./components/Contents";
import TopSection from "./components/TopSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const cloudY = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const bigMountainY = useTransform(scrollYProgress, [0, 1], [400, 800]);
    const smallMountainY = useTransform(
        scrollYProgress,
        [0.2, 0.9],
        [600, 400]
    );

    return (
        <main className="realtive w-full">
            <TopSection />
            <Contents />
            <div
                className="absolute inset-0 h-[2000px] w-full overflow-hidden"
                ref={ref}
            >
                <motion.div
                    className="absolute inset-0 z-0 bg-cover bg-top mt-[-600px] bg-no-repeat"
                    id="parallex1"
                    style={{ y: cloudY }}
                />
                <motion.div
                    className="absolute inset-0 z-20 bg-cover bg-top top-[313px] bg-no-repeat"
                    id="parallex2"
                    style={{ y: bigMountainY }}
                />
                <motion.div
                    className="absolute inset-0 z-30 bg-cover bg-top top-[613px] bg-no-repeat"
                    id="parallex3"
                    style={{ y: smallMountainY }}
                />
            </div>
        </main>
    );
}
