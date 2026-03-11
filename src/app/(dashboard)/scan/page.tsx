"use client";

import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraReady(true);
        }
      } catch {
        setError("Camera access denied");
      }
    }

    startCamera();

    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function handleGallery() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      // Handle QR from image - placeholder
    };
    input.click();
  }

  return (
    <div className="fixed inset-0 z-40 bg-black flex flex-col max-w-[430px] mx-auto">
      {/* Camera feed */}
      <div className="relative flex-1 overflow-hidden">
        {error ? (
          <div className="flex-1 flex items-center justify-center h-full">
            <p className="text-white/60 text-sm">{error}</p>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Viewfinder overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Dim overlay with cutout */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Viewfinder frame */}
          <div className="relative w-[260px] h-[260px]">
            {/* Clear center */}
            <div className="absolute inset-0 bg-transparent" />

            {/* Top-left corner */}
            <svg className="absolute -top-1 -left-1 w-[60px] h-[60px]" viewBox="0 0 60 60" fill="none">
              <path d="M4 48V12C4 7.58 7.58 4 12 4H48" stroke="#18181b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* Top-right corner */}
            <svg className="absolute -top-1 -right-1 w-[60px] h-[60px]" viewBox="0 0 60 60" fill="none">
              <path d="M56 48V12C56 7.58 52.42 4 48 4H12" stroke="#18181b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* Bottom-left corner */}
            <svg className="absolute -bottom-1 -left-1 w-[60px] h-[60px]" viewBox="0 0 60 60" fill="none">
              <path d="M4 12V48C4 52.42 7.58 56 12 56H48" stroke="#18181b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* Bottom-right corner */}
            <svg className="absolute -bottom-1 -right-1 w-[60px] h-[60px]" viewBox="0 0 60 60" fill="none">
              <path d="M56 12V48C56 52.42 52.42 56 48 56H12" stroke="#18181b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Choose from gallery button */}
      <div className="absolute bottom-[140px] left-0 right-0 flex justify-center z-50">
        <button
          onClick={handleGallery}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#27272a]/70 backdrop-blur-sm active:opacity-80 transition-opacity"
        >
          <ImageIcon className="w-[18px] h-[18px] text-white" />
          <span className="text-[14px] font-medium text-white">
            Choose from gallery
          </span>
        </button>
      </div>
    </div>
  );
}
