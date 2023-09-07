import React, { useEffect } from 'react'

function Water() {

    useEffect(() => {
        if( typeof window !== 'undefined') {
            let water, ctx, tim, bai;
            water = document.getElementById('water')
            ctx = water.getContext('2d')
        }

    },[])

  return (
    <canvas id='water'></canvas>
  )
}

export default Water