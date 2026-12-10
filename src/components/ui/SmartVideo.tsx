"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface SmartVideoProps {
  localSrc?: string;
  fallbackSrc: string;
  poster: string;
  alt: string;
  className?: string;
  autoPlayInView?: boolean;
  showToggle?: boolean;
}

export function SmartVideo({
  localSrc,
  fallbackSrc,
  poster,
  alt,
  className = "",
  autoPlayInView = true,
  showToggle = true,
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin: "120px 0px", threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || videoError) return;

    if (inView && autoPlayInView) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }, [inView, autoPlayInView, reducedMotion, videoError]);

  function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#053D42] ${className}`}
    >
      {/* Lightweight poster fallback */}
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className="object-cover"
      />

      {shouldLoad && !reducedMotion && !videoError && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          onError={() => setVideoError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {localSrc && <source src={localSrc} type="video/mp4" />}
          <source src={fallbackSrc} type="video/mp4" />
        </video>
      )}

      {showToggle && !reducedMotion && !videoError && (
        <button
          type="button"
          onClick={handleToggle}
          aria-label={playing ? "Pause video preview" : "Play video preview"}
          className="absolute bottom-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FEFFFF]/30 bg-[#053D42]/80 text-[#FEFFFF] backdrop-blur-md transition hover:bg-[#0A4145]"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5 text-[#D6C296]" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#D6C296]" />
          )}
        </button>
      )}
    </div>
  );
}
