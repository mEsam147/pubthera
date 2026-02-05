"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ScrollSmoother } from "gsap/dist/ScrollSmoother";
import { usePathname } from "next/navigation";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const smoother = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    // Initialize Smoother
    smoother.current = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.5, // Seconds it takes to "catch up" to the scroll
      effects: true, // Allows data-speed and data-lag attributes
      smoothTouch: 0.1, // Smooth scrolling on touch devices
    });

    return () => {
      // Clean up on unmount
      smoother.current?.kill();
    };
  }, []);

  // Reset scroll position on route change
  useEffect(() => {
    if (smoother.current) {
      smoother.current.scrollTop(0);
      ScrollTrigger.refresh();
    }
  }, [pathname]);

  return (
    <div ref={wrapperRef} id="smooth-wrapper">
      <div ref={contentRef} id="smooth-content">
        {children}
      </div>
    </div>
  );
}
