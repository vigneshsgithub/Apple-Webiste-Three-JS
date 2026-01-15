// my-next-app/app/components/Hero.tsx
import React, { useEffect, useRef } from 'react'

const Hero = () => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(()=>{
        if(videoRef.current){
            videoRef.current.playbackRate= 2;
        }
    },[]);
  return (
    <section id='hero'>
        <div>
            <h1>MacBook Pro</h1>
            <img src="/title.png" alt="MacBook Pro" />
        </div>
        <video src="/videos/hero.mp4" autoPlay playsInline muted />

        <button>Buy</button>
        <p>From $1599 or $133/month for a year</p>
    </section>
  )
}

export default Hero