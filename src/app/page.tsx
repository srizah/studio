"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Expand, Minimize } from "lucide-react";

export default function Home() {
  const [time, setTime] = useState<Date | null>(null);
  const [is24Hour, setIs24Hour] = useState(true);
  const [showSeconds, setShowSeconds] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setTime(new Date());
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleFullscreenToggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const formatTimeParts = () => {
    if (!time) {
      return { hours: "00", minutes: "00", seconds: "00", ampm: "" };
    }
    let hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");
    let ampm = "";
    if (!is24Hour) {
      ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
    }
    return {
      hours: is24Hour ? hours.toString().padStart(2, "0") : hours.toString(),
      minutes,
      seconds,
      ampm,
    };
  };

  const { hours, minutes, seconds, ampm } = formatTimeParts();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4 selection:bg-primary selection:text-primary-foreground">
      <div className="absolute top-4 right-4 z-10">
        <Button onClick={handleFullscreenToggle} variant="ghost" size="icon" aria-label="Toggle Fullscreen" className="text-foreground/50 hover:text-foreground">
          {isFullscreen ? <Minimize className="h-6 w-6" /> : <Expand className="h-6 w-6" />}
        </Button>
      </div>

      <div className="flex items-baseline tabular-nums font-headline tracking-tighter" aria-live="polite" aria-atomic="true">
        <span className="text-[24vw] md:text-[20vw] lg:text-[16vw] leading-none">
          {time ? hours : '00'}<span className={time ? "animate-pulse" : ""}>:</span>{time ? minutes : '00'}
        </span>
        <div className="ml-2 md:ml-4 flex flex-col w-[12vw] md:w-[10vw] lg:w-[8vw]">
            {showSeconds && (
                <span className="text-[10vw] md:text-[8vw] lg:text-[6.5vw] leading-none opacity-70">
                    {time ? seconds : '00'}
                </span>
            )}
            {!is24Hour && (
                <span className="text-[5vw] md:text-[4vw] lg:text-[3vw] leading-none opacity-90 mt-1 font-body">
                    {ampm}
                </span>
            )}
        </div>
      </div>
      
      {time && (
        <div className="absolute bottom-6 left-4 right-4 flex justify-center items-center gap-6 sm:gap-8 z-10">
          <div className="flex items-center space-x-2">
            <Switch id="seconds-toggle" checked={showSeconds} onCheckedChange={setShowSeconds} aria-label="Toggle seconds display" />
            <Label htmlFor="seconds-toggle" className="font-body text-sm text-foreground/80">Seconds</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="format-toggle" checked={!is24Hour} onCheckedChange={(checked) => setIs24Hour(!checked)} aria-label="Toggle 12 or 24 hour format"/>
            <Label htmlFor="format-toggle" className="font-body text-sm text-foreground/80">12-Hour</Label>
          </div>
        </div>
      )}
    </main>
  );
}
