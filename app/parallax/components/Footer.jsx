import React from 'react'

export default function Footer() {
    return (
        <div className='bg-[#0B1D26] flex justify-center w-full'>    
            <div className='flex justify-between max-w-[1462px] w-full mb-[100px]'>
                <div className='flex flex-col justify-between'>
                    <div className='flex flex-col justify-between gap-6'>
                        <span className='text-[32px] font-bold capitalize leading-[0.32px]'>
                            MNTN
                        </span>
                        <div className='text-[18px] font-bold leading-8 max-w-[390px]'>
                            Get out there & discover your next slope, mountain & destination!
                        </div>
                    </div>
                    <div className='text-[18px] font-medium leading-8 opacity-50'>
                        Copyright 2019 MNTN, Inc. Terms & Privacy
                    </div>
                </div>
                <div className='flex gap-[200px]'>
                    <div className='flex flex-col gap-6'>
                        <div className='text-[24px] font-bold leading-8 text-[#fbd784]'>More on The Blog</div>
                        <div className='flex flex-col gap-4'>
                            <div className='text-[18px] font-medium leading-8'>About MNTN</div>
                            <div className='text-[18px] font-medium leading-8'>Contributors & Writers</div>
                            <div className='text-[18px] font-medium leading-8'>Write For Us</div>
                            <div className='text-[18px] font-medium leading-8'>Contact Us</div>
                            <div className='text-[18px] font-medium leading-8'>Privacy Policy</div>
                        </div>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div className='text-[24px] font-bold leading-8 text-[#fbd784]'>More on MNTN</div>
                        <div>
                            <div className='text-[18px] font-medium leading-8'>The Team</div>
                            <div className='text-[18px] font-medium leading-8'>Jobs</div>
                            <div className='text-[18px] font-medium leading-8'>Press</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
