import React from 'react'
import { PiUserCircleThin } from 'react-icons/pi';

export default function Navbar() {
    return (
        <div className='p-[34px_80px_30px_80px] fixed top-0 left-0 flex justify-between w-full bg-[#bdbdbd] bg-opacity-[30%] backdrop-blur-[15px] z-50 '>
            <div className='text-[32px] tracking-[0.32px] font-bold'>MNTN</div>
            <div className='flex gap-[40px] text-[18px] font-bold items-center'>
                <div>Equipment</div>
                <div>About Us</div>
                <div>Blog</div>
            </div>
            <div className='flex gap-[8px] items-center'>
                <PiUserCircleThin className='w-[24px] h-[24px] font-bold'/>
                <span className='text-[17px] font-bold'>
                    Account
                </span>
            </div>
        </div>
    )
}
