'use client'
import React, { useState, useRef, useEffect } from 'react'
import tw from 'tailwind-styled-components'

function IndicatorMenu() {
    const [indicatorPosition, setIndicatorPosition] = useState();
    const [indicatorWidth, setIndicatorWidth] = useState();
    const navElement = useRef();

    function handleClick(e) {
        const linkLeft = e.target.getBoundingClientRect().left
        const navLeft = navElement.current.getBoundingClientRect().left
        const linkWidth = e.target.getBoundingClientRect().width

        const singleLinkWidth = linkWidth
        const singleLinkLeft = linkLeft - navLeft

        setIndicatorPosition(singleLinkLeft);
        setIndicatorWidth(singleLinkWidth);
    }
  

    useEffect(() => {
        const menuUl = document.getElementById('menu-ul')
        const firstMenu = menuUl.children[0]
        if(firstMenu) {
            const navLeft = navElement.current.getBoundingClientRect().left
            const firstMenuWidth = firstMenu.getBoundingClientRect().width
            const firstMenuLeft = firstMenu.getBoundingClientRect().left
            const singleLinkLeft = firstMenuLeft - navLeft
            setIndicatorPosition(singleLinkLeft)
            setIndicatorWidth(firstMenuWidth)
        }
    },[])
  return (
    <Container>
        <Navigation ref={navElement}>
            <Ul id='menu-ul'>
                <Link onClick={handleClick}>Home</Link>
                <Link onClick={handleClick}>About</Link>
                <Link onClick={handleClick}>Contact</Link>
                <Link onClick={handleClick}>Log out</Link>
            </Ul>
            <Indicator 
                style={{ 
                    width:`${indicatorWidth}px`, 
                    left: `${indicatorPosition}px`,
                    transition: '0.5s ease all'  
                }}
            />
        </Navigation>
    </Container>
  )
}

const Container = tw.div`
    h-screen
    flex
    justify-center
    items-center
    text-white
`

const Navigation = tw.nav`
    bg-[#808080]
    relative
`

const Ul = tw.ul`
    relative
    list-none
    p-0
    text-center
    font-bold
`

const Link = tw.li`
    relative
    m-[20px]
    uppercase
    tracking-wide
    inline
    hover:cursor-pointer
    hover:opacity-50
`

const Indicator = tw.div`
    absolute
    bottom-0
    h-[3px]
    bg-red-300
`;

export default IndicatorMenu