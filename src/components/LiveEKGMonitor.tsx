import React, { useRef, useEffect, useState } from "react";
import { Patient } from "../types.js";
import { Heart, Activity, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

interface LiveEKGMonitorProps {
  selectedPatient: Patient | null;
}

export default function LiveEKGMonitor({ selectedPatient }: LiveEKGMonitorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pulseScale, setPulseScale] = useState(1);
  const [bpm, setBpm] = useState(72);
  const [spo2, setSpo2] = useState(98);
  const [temp, setTemp] = useState(36.8);
  const [respRate, setRespRate] = useState(16);

  // Sync vital stats with selected patient (or default placeholder)
  useEffect(() => {
    if (selectedPatient) {
      setBpm(Number(selectedPatient.heartRate) || 72);
      setSpo2(Number(selectedPatient.oxygenSaturation) || 98);
      setTemp(Number(selectedPatient.bodyTemperature) || 36.8);
      // fallback or derive respiratory rate
      setRespRate(Number(selectedPatient.respiratoryRate) || 16);
    } else {
      setBpm(72);
      setSpo2(98);
      setTemp(36.8);
      setRespRate(16);
    }
  }, [selectedPatient]);

  // Handle pulse scale animation timing on heartbeat peak
  useEffect(() => {
    // interval for heartbeat based on BPM
    const beatIntervalMs = (60 / bpm) * 1000;
    const interval = setInterval(() => {
      setPulseScale(1.15);
      setTimeout(() => setPulseScale(1), 180);
    }, beatIntervalMs);

    return () => clearInterval(interval);
  }, [bpm]);

  // Render EKG waveform in HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width;
    let height = canvas.height;

    // Use ResizeObserver to ensure responsive canvas dimensions without hardcoded values
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (canvas) {
          const w = entry.contentRect.width || 300;
          const h = entry.contentRect.height || 160;
          canvas.width = w * window.devicePixelRatio;
          canvas.height = h * window.devicePixelRatio;
          canvas.style.width = `${w}px`;
          canvas.style.height = `${h}px`;
          width = canvas.width;
          height = canvas.height;
          ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        }
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Wave parameters
    let x = 0;
    const points: { x: number; y: number }[] = [];
    const maxPoints = 500;
    let beatTime = 0;

    const draw = () => {
      if (!canvas || !ctx) return;
      const cssWidth = canvas.width / window.devicePixelRatio;
      const cssHeight = canvas.height / window.devicePixelRatio;

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      // 1. Draw grid background
      ctx.strokeStyle = "rgba(16, 185, 129, 0.08)";
      ctx.lineWidth = 1;
      const gridSize = 15;
      for (let i = 0; i < cssWidth; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, cssHeight);
        ctx.stroke();
      }
      for (let j = 0; j < cssHeight; j += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(cssWidth, j);
        ctx.stroke();
      }

      // 2. Generate EKG trace coordinate logic
      // Waveform mimics: Baseline -> P wave -> PR segment -> QRS complex -> ST segment -> T wave -> Baseline
      const centerY = cssHeight / 2;
      const speed = 2.4; // horizontal speed
      x = (x + speed) % cssWidth;

      // Heartbeat pulse calculation
      // Beat frequency is based on currently selected patient's bpm
      const frequency = bpm / 60; // beats per second
      beatTime += 0.016 * frequency; // normalise against 60fps frame delta

      let y = centerY;
      const phase = (beatTime % 1); // 0.0 to 1.0 cycle per heartbeat

      if (phase > 0.15 && phase < 0.22) {
        // P Wave (small bump)
        const localPhase = (phase - 0.15) / 0.07;
        y = centerY - Math.sin(localPhase * Math.PI) * 5;
      } else if (phase >= 0.22 && phase < 0.25) {
        // Flat baseline
        y = centerY;
      } else if (phase >= 0.25 && phase < 0.27) {
        // Q wave (small negative dip)
        const localPhase = (phase - 0.25) / 0.02;
        y = centerY + (localPhase * 7);
      } else if (phase >= 0.27 && phase < 0.31) {
        // R wave (major positive spike)
        const localPhase = (phase - 0.27) / 0.04;
        y = centerY + 7 - Math.sin(localPhase * Math.PI) * (centerY * 0.75 + 10);
      } else if (phase >= 0.31 && phase < 0.34) {
        // S wave (deep negative spike)
        const localPhase = (phase - 0.31) / 0.03;
        y = centerY + Math.sin(localPhase * Math.PI) * 18;
      } else if (phase >= 0.34 && phase < 0.42) {
        // Baseline ST segment
        y = centerY;
      } else if (phase >= 0.42 && phase < 0.52) {
        // T Wave (medium positive bump)
        const localPhase = (phase - 0.42) / 0.10;
        y = centerY - Math.sin(localPhase * Math.PI) * 9;
      } else {
        // Flat TP segment
        y = centerY;
      }

      // Add noise jitter for realism
      y += (Math.random() - 0.5) * 0.7;

      // Append point
      points.push({ x, y });
      if (points.length > maxPoints) {
        points.shift();
      }

      // Sort points so we draw them continuously, but we can also draw a sweeping line
      // Let's draw a sweeping trace with a leading scan glow
      ctx.beginPath();
      ctx.strokeStyle = "#10b981"; // Emerald green
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Draw sweeping line with transparency gradient near the scan point
      for (let i = 1; i < points.length; i++) {
        const p1 = points[i - 1];
        const p2 = points[i];

        // If sweep wraps around, don't draw bridging horizontal lines
        if (p2.x > p1.x) {
          const distToScan = Math.abs(p2.x - x);
          let alpha = 1;
          if (p2.x > x) {
            // behind sweep leading edge, fade out
            alpha = Math.max(0, 1 - (p2.x - x) / 100);
          } else {
            // ahead of sweep leading edge, fade in slightly
            alpha = Math.max(0.15, 1 - (x - p2.x) / cssWidth);
          }

          ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // 3. Draw scanning dot marker at leading edge
      ctx.beginPath();
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#34d399";
      ctx.shadowBlur = 15;
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Reset shadows for next frame draw to optimize CPU performance
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [bpm]);

  return (
    <div className="bg-slate-950 text-emerald-400 rounded-2xl border border-emerald-950 p-4 shadow-inner relative overflow-hidden font-mono text-xs select-none">
      
      {/* Background CRT Scanlines Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.02)_0%,rgba(0,0,0,0.45)_100%)] z-10" />
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] z-10" />
      
      {/* Upper Status Line */}
      <div className="flex items-center justify-between mb-3 border-b border-emerald-950/50 pb-2 z-20 relative">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="font-extrabold tracking-wider text-[11px] uppercase">
            {selectedPatient ? `Telemetry Unit: ${selectedPatient.id}` : "System Standby: Active Feed"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-emerald-500/80 font-bold">HIPAA SECURE PORTAL</span>
        </div>
      </div>

      {/* Primary Canvas Waveform Block */}
      <div ref={containerRef} className="h-32 w-full relative bg-slate-950 rounded-lg overflow-hidden border border-emerald-950/40">
        <canvas ref={canvasRef} className="block w-full h-full" />
        
        {/* Floating live badge */}
        <div className="absolute top-2 left-2 bg-slate-900/80 border border-emerald-950 px-2 py-0.5 rounded text-[9px] font-bold text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
          LIVE WAVEFORM
        </div>
      </div>

      {/* Numeric Live Feeds */}
      <div className="grid grid-cols-4 gap-2 mt-3 text-center border-t border-emerald-950/50 pt-3 z-20 relative">
        
        <div className="bg-slate-900/40 p-1.5 rounded border border-emerald-950/30 flex flex-col justify-center items-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Heart 
              className="w-3.5 h-3.5 text-red-500 fill-red-500 transition-transform duration-100"
              style={{ transform: `scale(${pulseScale})` }}
            />
            <span className="text-[9px] text-emerald-500/60 font-bold uppercase">HR</span>
          </div>
          <span className="text-lg font-extrabold text-white leading-none">
            {bpm}
          </span>
          <span className="text-[8px] text-emerald-500/40 font-bold mt-0.5">BPM</span>
        </div>

        <div className="bg-slate-900/40 p-1.5 rounded border border-emerald-950/30 flex flex-col justify-center items-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Zap className="w-3 h-3 text-cyan-400" />
            <span className="text-[9px] text-emerald-500/60 font-bold uppercase">SpO₂</span>
          </div>
          <span className="text-lg font-extrabold text-cyan-400 leading-none">
            {spo2}%
          </span>
          <span className="text-[8px] text-emerald-500/40 font-bold mt-0.5">OXYGEN</span>
        </div>

        <div className="bg-slate-900/40 p-1.5 rounded border border-emerald-950/30 flex flex-col justify-center items-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Activity className="w-3 h-3 text-amber-500" />
            <span className="text-[9px] text-emerald-500/60 font-bold uppercase">RESP</span>
          </div>
          <span className="text-lg font-extrabold text-amber-500 leading-none">
            {respRate}
          </span>
          <span className="text-[8px] text-emerald-500/40 font-bold mt-0.5">RPM</span>
        </div>

        <div className="bg-slate-900/40 p-1.5 rounded border border-emerald-950/30 flex flex-col justify-center items-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Shield className="w-3 h-3 text-emerald-400" />
            <span className="text-[9px] text-emerald-500/60 font-bold uppercase">TEMP</span>
          </div>
          <span className="text-lg font-extrabold text-emerald-300 leading-none">
            {temp}°C
          </span>
          <span className="text-[8px] text-emerald-500/40 font-bold mt-0.5">BODY</span>
        </div>

      </div>

      {/* Selected Patient Overview Bar */}
      {selectedPatient && (
        <div className="mt-3 bg-slate-900/50 border border-emerald-950/50 p-2 rounded-lg flex items-center justify-between text-[10px] text-emerald-500/80">
          <div>
            <span className="font-bold text-white uppercase mr-1">Triage Priority:</span>
            <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
              selectedPatient.urgency === "Critical" ? "bg-red-900/50 text-red-200 border border-red-800" :
              selectedPatient.urgency === "High" ? "bg-orange-900/50 text-orange-200 border border-orange-800" :
              selectedPatient.urgency === "Medium" ? "bg-yellow-900/40 text-yellow-200 border border-yellow-800" :
              "bg-green-900/40 text-green-200 border border-green-800"
            }`}>
              {selectedPatient.urgency}
            </span>
          </div>
          <span className="font-bold text-slate-400">SCORE: {selectedPatient.priorityScore}</span>
        </div>
      )}

    </div>
  );
}
