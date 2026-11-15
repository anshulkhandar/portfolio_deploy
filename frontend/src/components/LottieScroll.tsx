"use client";
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react').then(mod => mod.Lottie), { ssr: false });

export function LottieScroll() {
  const [animationData, setAnimationData] = useState<any>(null);

  useEffect(() => {
    // If you have a local file, you can import it or fetch it like:
    // fetch('/lottie/scroll-down.json')
    //   .then(res => res.json())
    //   .then(setAnimationData)
    //   .catch(console.error);
    
    // For now, doing nothing to prevent the XML parsing error.
  }, []);

  if (!animationData) return <div style={{ height: 100 }} />;

  return (
    <div style={{ width: 100, height: 100, margin: '0 auto', opacity: 0.7 }}>
      <Lottie src={animationData} loop={true} autoplay={true} />
    </div>
  );
}
