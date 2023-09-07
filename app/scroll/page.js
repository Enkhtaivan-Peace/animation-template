'use client'
import { useScroll, useTransform, motion } from 'framer-motion'
import React, { useRef } from 'react'
import tw from 'tailwind-styled-components'
function ScrollPage() {
    const ref = useRef(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: [ "start end", "end start" ]
    })

    const opacity = useTransform(scrollYProgress, [0, .5], [1, 0])
  return (
    <main>
        <motion.div
            ref={ref}
            style={{opacity}}
            className='bg-slate-300 p-10'
        >
            <h1>Hi i am pade out text</h1>
            <Circle />
        </motion.div>

        <motion.div>
            
        </motion.div>
    </main>    
  )
}

const Circle =  tw.div`
    h-32
    w-32
    bg-green-900
    border
    border-gray-300
`
export default ScrollPage