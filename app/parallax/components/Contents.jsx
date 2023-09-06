"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { motion, useAnimation, useInView, useScroll } from "framer-motion";

const Contents = () => {
    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const mainControl1 = useAnimation();
    const mainControl2 = useAnimation();
    const mainControl3 = useAnimation();

    const contentData = [
        {
        index: "01",
        ref: ref1,
        mainControll:mainControl1,
        photo: "/sec1.png",
        subTitle: "Get started",
        title: "What level of  hiker are you?",
        text: "Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?",
        },
        {
        index: "02",
        ref: ref2,
        mainControll: mainControl2,
        photo: "/sec2.png",
        subTitle: "Hiking Essentials",
        title: "Picking the right Hiking Gear!",
        text: "The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have. Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.",
        },
        {
        index: "03",
        ref: ref3,
        mainControll: mainControl3,
        photo: "/sec3.png",
        subTitle: "where you go is the key",
        title: "Understand Your Map & Timing",
        text: "To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction..",
        },
    ];

    const isInView1 = useInView(ref1, { once: true });
    const isInView2 = useInView(ref2, { once: true });
    const isInView3 = useInView(ref3, { once: true });
    

    useEffect(() => {
        console.log(isInView1);
        console.log(isInView2);
        console.log(isInView3);
        if(isInView1){
            mainControl1.start("vissible")
        }
        if(isInView2){
            mainControl2.start("vissible")
        }
        if(isInView3){
            mainControl3.start("vissible")
        }
    }, [isInView1, isInView2, isInView3]);

    function isOdd(number) {
        return number % 2 !== 0;
    }

    return (
        <div className="flex justify-center w-full  bg-[#0B1D26] ">
        <div className="flex flex-col gap-[200px] mb-[200px] w-full max-w-[1462px] z-40">
            {contentData.map((item, index) => {
            if (!isOdd(index)) {
                return (
                <div
                    key={index}
                    className="relative flex justify-between items-center"
                    ref={item.ref}
                >
                    <div className="absolute text-[240px] font-bold leading-[240px] opacity-[0.1] top-0 left-0">
                    {item.index}
                    </div>
                    <motion.div 
                        className="flex flex-col gap-[27px] max-w-[632px] ml-[150px]"
                        variants={{
                            hidden: { opacity: 0, x: -75 },
                            vissible: { opacity: 1, x: 0 },
                        }}
                        initial="hidden"
                        animate={item.mainControll}
                        transition={{ duration: 0.5, delay: 0.25}}
                    >
                    <div className="text-[18px] font-extrabold uppercase text-[#FBD784] tracking-[6px]">
                        {item.subTitle}
                    </div>
                    <div className="max-w-[555px] text-[64px] font-semibold">
                        {item.title}
                    </div>
                    <div className="text-[18px] font-bold leading-[32px]">
                        {item.text}
                    </div>
                    <div className="text-[18px] font-bold text-[#FBD784] flex items-center gap-2">
                        read more <FiArrowRight style={{ color: "#FBD784" }} />
                    </div>
                    </motion.div>
                    <motion.div 
                        className="w-[566px] h-[720px] relative"
                        variants={{
                            hidden: { opacity: 0, x: 75 },
                            vissible: { opacity: 1, x: 0 },
                        }}
                        initial="hidden"
                        animate={item.mainControll}
                        transition={{ duration: 0.5, delay: 0.25}}
                    >
                    <Image
                        src={item.photo}
                        alt="photo"
                        layout="fill"
                        objectFit="fill"
                    />
                    </motion.div>
                </div>
                );
            } else {
                return (
                <div
                    key={index}
                    className="relative flex justify-between items-center"
                    ref={item.ref}
                >
                    <motion.div
                    className="w-[566px] h-[720px] relative"
                    variants={{
                        hidden: { opacity: 0, x: -75 },
                        vissible: { opacity: 1, x: 0 },
                    }}
                    initial="hidden"
                    animate={item.mainControll}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    >
                    <Image
                        src={item.photo}
                        alt="photo"
                        layout="fill"
                        objectFit="fill"
                    />
                    </motion.div>
                    <motion.div 
                        className="relative flex flex-col gap-[27px] max-w-[632px] ml-[264px]"
                        variants={{
                            hidden: { opacity: 0, x: 75 },
                            vissible: { opacity: 1, x: 0 },
                        }}
                        initial="hidden"
                        animate={item.mainControll}
                        transition={{ duration: 0.5, delay: 0.25}}
                    >
                    <div className="absolute text-[240px] font-bold leading-[240px] opacity-[0.1] -top-[120px] -left-[160px]">
                        {item.index}
                    </div>
                    <div className="text-[18px] font-extrabold uppercase text-[#FBD784] tracking-[6px]">
                        {item.subTitle}
                    </div>
                    <div className="max-w-[555px] text-[64px] font-semibold">
                        {item.title}
                    </div>
                    <div className="text-[18px] font-bold leading-[32px]">
                        {item.text}
                    </div>
                    <div className="text-[18px] font-bold text-[#FBD784] flex items-center gap-2">
                        read more <FiArrowRight style={{ color: "#FBD784" }} />
                    </div>
                    </motion.div>
                </div>
                );
            }
            })}
        </div>
        </div>
    );
};

export default Contents;
