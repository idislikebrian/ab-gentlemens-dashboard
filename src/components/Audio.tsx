"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Audio.module.css";

type AudioProps = {
  src: string;
  autoPlay?: boolean;
};

export default function Audio({ src, autoPlay = true }: AudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [muted, setMuted] = useState(true);
  const [showControl, setShowControl] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.muted = muted;

    if (autoPlay) {
      audio.play().catch(() => {
        // Autoplay blocked — expected
      });
    }
  }, [muted, autoPlay]);

  useEffect(() => {
    let idleTimeout: NodeJS.Timeout;

    const handleActivity = () => {
      setShowControl(true);

      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => {
        setShowControl(false);
      }, 2500);
    };

    // Show once on mount
    handleActivity();

    window.addEventListener("mousemove", handleActivity);

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      clearTimeout(idleTimeout);
    };
  }, []);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setShowControl(true);

    if (muted) {
      audio.muted = false;
      await audio.play().catch(() => {});
      setMuted(false);
    } else {
      audio.muted = true;
      setMuted(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />

      <button
        className={`${styles.muteButton} ${showControl ? styles.visible : ""}`}
        onClick={toggleMute}
        aria-label={muted ? "Unmute audio" : "Mute audio"}
      >
        {muted ? "Sound Off" : "Sound On"}
      </button>
    </>
  );
}
