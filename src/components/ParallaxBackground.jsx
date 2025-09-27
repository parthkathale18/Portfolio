import React from 'react'
import { motion, useScroll,useSpring, useTransform } from 'motion/react';

const ParallaxBackground = () => {
  const {scrollYProgress} = useScroll();
  const x = useSpring(scrollYProgress, { damping: 50 })
  const mountain3Y = useTransform(x, [0,0.5], ["0%","70%"]);
  const planetX = useTransform(x, [0,0.5], ["0%","-20%"]);
  const mountain2Y = useTransform(x, [0,0.5], ["0%","30%"]);
  const mountain1Y = useTransform(x, [0,0.5], ["0%","0%"]);

  return (
    <section className='absolute inset-0 bg-black/40'>
        <div className='relative h-screen overflow-hidden'>
            {/*Background sky*/}
            <div className='absolute inset-0 w-full h-screen -z-50'
            style={{
                background: 'url(/images/newsky.png)',
                 backgroundPosition: 'bottom',
                backgroundSize: 'cover',
               }}
            />

             {/*mountain layer 3*/}
            <motion.div 
            className='absolute inset-0 -z-40'
            style={{
                background: 'url(/images/mountain-3.png)',
                 backgroundPosition: 'bottom',
                backgroundSize: 'cover',
                y: mountain3Y,
               }}
               />

             {/*planets*/}
            <motion.div 
            className='absolute inset-0 -z-30'
            style={{
                background: 'url(/images/planets.png)',
                 backgroundPosition: 'bottom',
                backgroundSize: 'cover',
                x: planetX,
               }}
            />

             {/*mountain layer 2*/}
            <motion.div 
            className='absolute inset-0 -z-20'
            style={{
                background: 'url(/images/mountain-2.png)',
                 backgroundPosition: 'bottom',
                backgroundSize: 'cover',
                y: mountain2Y,
               }}
            />

             {/*mountain layer 1*/}
            <motion.div 
            className='absolute inset-0 -z-10'
            style={{
                background: 'url(/images/mountain-1.png)',
                 backgroundPosition: 'bottom',
                backgroundSize: 'cover',
                y: mountain1Y,
               }} 
            />

        </div>
    </section>
  )
}

export default ParallaxBackground