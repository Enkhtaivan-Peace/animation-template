'use client'
import React from 'react'
import {  motion, LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
function List() {
  return (
    <LazyMotion features={domAnimation}>
        <MotionConfig transition={{ duration: 1 }} reducedMotion='always'>
            <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1  }}
            >
                <li>1</li>
                <li>2</li>
                <li>3</li>
                <li>4</li>
                <li>5</li>
            </motion.ul>
        </MotionConfig>
    </LazyMotion>
  )
}

export default List