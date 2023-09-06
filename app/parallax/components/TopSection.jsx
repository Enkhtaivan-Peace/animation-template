"use client";
import React, { useState } from "react";
import {
    PiArrowDownLight,
    PiInstagramLogoLight,
    PiTwitterLogoFill,
} from "react-icons/pi";

export default function TopSection() {
    const [isActiveIndex, setIsActiveIndex] = useState(0);
    const sliderData = [
    {
        index: "Start",
    },
    {
        index: "01",
    },
    {
        index: "02",
    },
    {
        index: "03",
    },
    ];

    return (
        <div className="bg-gradient-to-b flex justify-between p-24 pt-[300px] z-10 mb-[950px]">
            <div className="flex flex-col gap-[24px] z-10">
                <div className="vertical_word text-[18px] font-bold">Follow us</div>
                <PiInstagramLogoLight fontSize="1.5em" />
                <PiTwitterLogoFill fontSize="1.5em" />
            </div>
            <div className="flex flex-col gap-[32px] z-10">
                <div className="text-[#FBD784] text-[18px] font-extrabold custom_hyphen">
                A HIKING GUIDE
                </div>
                <div className="text-[80px] font-semibold leading-[100px] max-w-[950px] capitalize">
                Be prepared for the Mountains and beyond!
                </div>
                <div className="flex gap-4">
                <span className="text-[18px] font-bold">scroll down</span>
                <PiArrowDownLight fontSize="1.5em" />
                </div>
            </div>
            <div className="z-10">
                {sliderData.map((item, index) => {
                return (
                    <div
                    key={"key" + index}
                    onClick={() => setIsActiveIndex(index)}
                    className={`p-[20px_32px_20px_0px] text-end border-r-[3px] border-r-gray cursor-pointer  ${
                        index === isActiveIndex ? "border-r-[4px] border-[#fff]" : ""
                    }`}
                    >
                    {item.index}
                    </div>
                );
                })}
            </div>
        </div>
    );
    }
