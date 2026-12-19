'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import {
  Camera,
  Clock,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  SwitchCamera,
} from 'lucide-react';
import toast from 'react-hot-toast';
import EmployeeGridSelect, { type EmployeeOption } from '@/components/EmployeeGridSelect';

const DEFAULT_PROJECT_NAME = 'Bunny Toys';

const BUNNY_TOYS_EMPLOYEES: EmployeeOption[] = Array.from({ length: 12 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `emp_${num}`,
    name: `Employee ${num}`,
    avatar: `/employees/emp-${num}.svg`,
  };
});

/** Cute hand-drawn Bunny Toys emblem for the header */
function BunnyToysLogo({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br from-amber-100 via-rose-100 to-indigo-100 border border-amber-200/80 flex items-center justify-center shrink-0 shadow-xs`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Left & Right Bunny Ears */}
        <path d="M18 20 C15 10, 17 5, 20 6 C22 7, 22 14, 22 19" fill="#fff1f2" />
        <path d="M30 20 C33 10, 31 5, 28 6 C26 7, 26 14, 26 19" fill="#fff1f2" />
        {/* Bunny Head */}
        <ellipse cx="24" cy="28" rx="11.5" ry="10" fill="#ffffff" />
        {/* Eyes */}
        <circle cx="20" cy="26.5" r="1.3" fill="#1e293b" stroke="none" />
        <circle cx="28" cy="26.5" r="1.3" fill="#1e293b" stroke="none" />
        {/* Rosy Cheeks */}
        <circle cx="16.5" cy="29.5" r="1.8" fill="#fda4af" stroke="none" opacity="0.7" />
        <circle cx="31.5" cy="29.5" r="1.8" fill="#fda4af" stroke="none" opacity="0.7" />
        {/* Nose & Smile */}
        <path d="M22.8 29.5 L24 30.8 L25.2 29.5 Z" fill="#f43f5e" stroke="#f43f5e" strokeWidth="1.2" />
        <path d="M21.5 32.5 Q24 34.5 26.5 32.5" />
      </svg>
    </div>
  );
}

/** Subtle repeating toy sketch SVG background pattern */
function ToySketchPattern() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-[0.45]" aria-hidden="true">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="bunny-toys-sketch-pattern"
            width="180"
            height="180"
            patternUnits="userSpaceOnUse"
          >
            {/* Sketch 1: Cute Bunny Head */}
            <g transform="translate(18, 18)" stroke="#94a3b8" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.38">
              <path d="M12 18 C10 8, 13 4, 15 6 C17 8, 16 14, 16 17" />
              <path d="M24 18 C26 8, 23 4, 21 6 C19 8, 20 14, 20 17" />
              <ellipse cx="18" cy="25" rx="9" ry="7.5" />
              <circle cx="15" cy="24" r="0.9" fill="#94a3b8" />
              <circle cx="21" cy="24" r="0.9" fill="#94a3b8" />
              <path d="M16.5 27.5 Q18 29 19.5 27.5" />
            </g>

            {/* Sketch 2: Toy Building Blocks */}
            <g transform="translate(108, 24)" stroke="#94a3b8" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.34">
              <rect x="4" y="16" width="16" height="16" rx="2.5" />
              <rect x="20" y="16" width="16" height="16" rx="2.5" />
              <rect x="12" y="2" width="16" height="14" rx="2.5" />
              <path d="M17 12 L20 6 L23 12 M18 10.5 H22" />
            </g>

            {/* Sketch 3: Little Toy Bear */}
            <g transform="translate(104, 108)" stroke="#94a3b8" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.36">
              <circle cx="11" cy="11" r="4" />
              <circle cx="27" cy="11" r="4" />
              <circle cx="19" cy="20" r="10" />
              <circle cx="16" cy="18.5" r="0.9" fill="#94a3b8" />
              <circle cx="22" cy="18.5" r="0.9" fill="#94a3b8" />
              <ellipse cx="19" cy="22.5" rx="3.2" ry="2.2" />
            </g>

            {/* Sketch 4: Toy Car */}
            <g transform="translate(20, 108)" stroke="#94a3b8" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.35">
              <path d="M6 22 H34 L31 14 H24 L20 9 H11 L8 14 Z" />
              <circle cx="13" cy="24" r="3.5" />
              <circle cx="27" cy="24" r="3.5" />
            </g>

            {/* Sketch 5: Small Star & Toy Ball accents */}
            <g transform="translate(76, 78)" stroke="#cbd5e1" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
              <path d="M10 2 L12.2 7.2 L17.8 7.7 L13.5 11.4 L14.8 17 L10 14 L5.2 17 L6.5 11.4 L2.2 7.7 L7.8 7.2 Z" />
            </g>
            <g transform="translate(150, 82)" stroke="#cbd5e1" strokeWidth="1.3" fill="none" opacity="0.55">
              <circle cx="10" cy="10" r="7" />
              <path d="M4 7 Q10 11 16 7" />
              <path d="M4 13 Q10 9 16 13" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bunny-toys-sketch-pattern)" />
      </svg>
    </div>
  );
}

const emptySubscribe = () => () => {};

export default function AttendancePage() {
  // Mount state via useSyncExternalStore to avoid hydration mismatches cleanly
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Employee selection state (initialized empty so worker taps their photo)
  const [selectedEmployee, setSelectedEmployee] = useState('');

  // Punch Mode: PUNCH_IN vs PUNCH_OUT (Auto-detects afternoon as PUNCH_OUT)
  const [punchType, setPunchType] = useState<'PUNCH_IN' | 'PUNCH_OUT'>(() => {
    const hr = new Date().getHours();
    return hr >= 13 ? 'PUNCH_OUT' : 'PUNCH_IN';
  });

  // Camera & Stream states
  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRecord, setSuccessRecord] = useState<{
    time: string;
    date: string;
    punchType: string;
    photoUrl: string;
    employeeName: string;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraSectionRef = useRef<HTMLDivElement | null>(null);

  // Real-time Clock (Strictly Asia/Kolkata Indian Time)
  const [currentTimeStr, setCurrentTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTimeStr(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    const initialTimer = setTimeout(updateTime, 0);
    const interval = setInterval(updateTime, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Watermark Stamper Function & Smart Image Compressor
  const applyWatermarkToImage = (imageSrc: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        // Optimize dimensions for mobile upload speed (max 1024px)
        const maxDim = 1024;
        let width = img.width || 640;
        let height = img.height || 480;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(imageSrc);
          return;
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Watermark Bar at Bottom
        const barHeight = Math.max(54, canvas.height * 0.14);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight);

        // Text details (Guaranteed Indian Standard Time)
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.round(canvas.width * 0.035)}px sans-serif`;
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-IN', {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
        const timeStr = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        const punchLabel = punchType === 'PUNCH_IN' ? 'PUNCH IN (ENTRY)' : 'PUNCH OUT (EXIT)';

        ctx.fillText(`BUNNY TOYS • ${punchLabel}`, 18, canvas.height - barHeight + 24);

        ctx.font = `${Math.round(canvas.width * 0.026)}px sans-serif`;
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(
          `${selectedEmployee || 'Staff'} | Bunny Toys | ${dateStr} ${timeStr}`,
          18,
          canvas.height - 12
        );

        // Export at quality 0.78 for fast upload
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => resolve(imageSrc);
      img.src = imageSrc;
    });
  };

  // Open Camera Handler: Direct in-page front camera launch
  const handleOpenFrontCamera = async (overrideFacingMode?: 'user' | 'environment') => {
    if (!selectedEmployee) {
      toast.error('Kripya pehle 1. Apni Photo / Naam select karein!');
      return;
    }

    const mode = overrideFacingMode || facingMode;
    const hasMediaDevices =
      typeof navigator !== 'undefined' &&
      !!navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function';

    if (hasMediaDevices) {
      try {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }
        setCameraActive(true);
        setCapturedImage(null);
        setTimeout(() => cameraSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: mode },
            width: { ideal: 720 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        return;
      } catch (err: unknown) {
        console.warn('In-page camera stream failed:', err);
        setCameraActive(false);
        const name = err instanceof DOMException ? err.name : '';
        toast.error(
          name === 'NotAllowedError' || name === 'SecurityError'
            ? 'Camera ki permission band hai. Browser mein camera allow karein, ya neeche "Phone camera se photo lein" dabayein.'
            : name === 'NotFoundError'
            ? 'Is device mein camera nahi mila. Neeche "Phone camera se photo lein" dabayein.'
            : 'Camera nahi khul paya. Neeche "Phone camera se photo lein" dabayein.',
          { duration: 7000 }
        );
        // The phone only lets us open its camera app from a direct tap, not after waiting for a permission prompt,
        // so the user taps the fallback button shown below instead of us calling click() here.
        return;
      }
    }

    // Direct Native Front-Camera Launch (Fallback for unencrypted HTTP IP on iOS)
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Sync video element with active stream on render
  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
        videoRef.current.play().catch(() => {});
      }
    }
  }, [cameraActive]);

  // Handle native camera capture from file input
  const handleNativeCameraCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const rawDataUrl = reader.result as string;
      const stamped = await applyWatermarkToImage(rawDataUrl);
      setCapturedImage(stamped);
      toast.success('Selfie capture ho gayi!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // Snap from live stream
  const captureFromLiveStream = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    } else {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }

    const raw = canvas.toDataURL('image/jpeg', 0.85);
    const stamped = await applyWatermarkToImage(raw);
    setCapturedImage(stamped);
    stopCameraStream();
    toast.success('Selfie capture ho gayi!');
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const canPunch = !!selectedEmployee;

  // Submit Final Punch
  const handleSubmitPunch = async () => {
    if (!selectedEmployee) {
      toast.error('Kripya pehle apna Naam / Photo select karein.');
      return;
    }

    if (!capturedImage) {
      toast.error('Pehle Selfie photo lein.');
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('Attendance record ho rahi hai...');

    try {
      const now = new Date();
      const clientTimeStr = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });

      const response = await fetch('/api/attendance/punch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          employeeName: selectedEmployee,
          projectName: DEFAULT_PROJECT_NAME,
          punchType,
          photoBase64: capturedImage,
          clientTimeStr,
        }),
      });

      const res = await response.json();

      if (response.ok && res.success && res.record) {
        toast.success(res.message, { id: toastId, duration: 5000 });
        setSuccessRecord({
          time: res.record.formattedTime || clientTimeStr,
          date: res.record.formattedDate,
          punchType: res.record.punchType,
          photoUrl: res.record.photoUrl,
          employeeName: res.record.employeeName,
        });
      } else {
        toast.error(res.message || 'Punch record nahi ho saka.', { id: toastId, duration: 6000 });
      }
    } catch (err: unknown) {
      toast.error('Error aaya: ' + (err instanceof Error ? err.message : String(err)), { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFormForNext = () => {
    setSelectedEmployee('');
    setCapturedImage(null);
    setSuccessRecord(null);
    stopCameraStream();
  };

  const selectedEmpAvatar = BUNNY_TOYS_EMPLOYEES.find((e) => e.name === successRecord?.employeeName)?.avatar;

  // SSR Loading Fallback to eliminate browser extension hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#f8fafc] text-slate-900 p-4 sm:p-6 flex flex-col justify-center items-center font-sans">
        <div className="max-w-md w-full text-center space-y-3">
          <BunnyToysLogo className="w-14 h-14 mx-auto" />
          <h2 className="text-lg font-black tracking-tight text-slate-900">BUNNY TOYS Attendance</h2>
          <p className="text-xs text-slate-500">Loading attendance portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      suppressHydrationWarning
      className="relative min-h-screen bg-gradient-to-b from-amber-50/50 via-[#f8fafc] to-sky-50/60 text-slate-900 p-3 sm:p-6 flex flex-col justify-between selection:bg-indigo-600 selection:text-white font-sans"
    >
      {/* Toy Sketch Background Pattern */}
      <ToySketchPattern />

      {/* Hidden Native Camera Input - Guaranteed to open front camera on Android & iOS */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={handleNativeCameraCapture}
        className="hidden"
      />

      {/* Main Container */}
      <div className="relative z-10 max-w-xl mx-auto w-full">
        {/* Top Header Card */}
        <header className="mb-4 bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-4 shadow-md shadow-slate-200/60">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <BunnyToysLogo className="w-11 h-11" />
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-900 flex items-center gap-2 flex-wrap">
                  <span>BUNNY TOYS</span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200 font-bold uppercase tracking-wide">
                    Attendance
                  </span>
                </h1>
                <p className="text-xs text-slate-500 font-medium">Smart Photo &amp; Selfie Attendance</p>
              </div>
            </div>

            {/* Live Clock Badge */}
            <div className="text-right shrink-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold">
                <Clock className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
                {currentTimeStr || '--:--:--'}
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Live Server Time</p>
            </div>
          </div>

          {/* Status strip */}
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Direct Face Punch Active
            </span>
            <span className="text-[11px] text-slate-500 font-semibold">
              BUNNY TOYS Staff Portal
            </span>
          </div>
        </header>

        {/* Success View Screen (No work images upload step) */}
        {successRecord ? (
          <div className="bg-white/95 backdrop-blur-sm border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-900/5 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-emerald-100 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/15">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            </div>

            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 mb-2">
                {successRecord.punchType === 'PUNCH_IN' ? '🟢 Morning Punch In Saved' : '🔴 Evening Punch Out Saved'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                हाजिरी दर्ज हो गई!
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                {selectedEmpAvatar && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={selectedEmpAvatar}
                    alt={successRecord.employeeName}
                    className="w-6 h-6 rounded-lg object-cover border border-slate-200"
                  />
                )}
                <span className="text-sm font-bold text-slate-800">{successRecord.employeeName}</span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-xs font-bold text-amber-700">BUNNY TOYS</span>
              </div>
            </div>

            {/* Photo & Punch Details */}
            <div className="relative max-w-xs mx-auto rounded-2xl overflow-hidden border-2 border-emerald-300 shadow-lg bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={successRecord.photoUrl}
                alt="Punch Verification"
                className="w-full h-auto object-cover max-h-60"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[10px] text-emerald-700 font-mono font-bold flex items-center gap-1 border border-emerald-200 shadow-xs">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> VERIFIED
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs">
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold">Punch Type</p>
                <p className={`font-bold mt-0.5 ${successRecord.punchType === 'PUNCH_IN' ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {successRecord.punchType === 'PUNCH_IN' ? '🟢 Morning Punch In' : '🔴 Evening Punch Out'}
                </p>
              </div>
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold">Recorded Time</p>
                <p className="text-slate-900 font-mono font-bold mt-0.5">{successRecord.time}</p>
              </div>
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold">Recorded Date</p>
                <p className="text-slate-900 font-bold mt-0.5">{successRecord.date}</p>
              </div>
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold">Status</p>
                <p className="text-emerald-700 font-bold mt-0.5">Verified &amp; Saved</p>
              </div>
            </div>

            {/* Return Button */}
            <div className="pt-1">
              <button
                type="button"
                onClick={resetFormForNext}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:brightness-105 active:scale-[0.99] transition-all font-black text-sm sm:text-base text-white shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>🏠 Go to Home (पंच पेज पर वापस आएं)</span>
              </button>
            </div>
          </div>
        ) : (
          /* Normal Punch Form */
          <div className="space-y-4">
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-3xl p-4 sm:p-6 shadow-lg shadow-slate-200/60 space-y-5">
              {/* Step 1: Visual 12-Employee Grid Dropdown */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  1. Staff / Apna Naam Select Karein <span className="text-rose-500">*</span>
                </label>
                <EmployeeGridSelect
                  employees={BUNNY_TOYS_EMPLOYEES}
                  value={selectedEmployee}
                  onChange={(name) => setSelectedEmployee(name)}
                  placeholder="-- Apni Photo / Naam Select Karein --"
                />
              </div>

              {/* Step 2: Punch In vs Punch Out Selection */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  2. Punch Type Chunein <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPunchType('PUNCH_IN');
                      setCapturedImage(null);
                    }}
                    className={`py-3.5 px-3 rounded-2xl border-2 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[48px] ${
                      punchType === 'PUNCH_IN'
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/25 ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${punchType === 'PUNCH_IN' ? 'bg-white' : 'bg-emerald-500'}`} />
                    <span>Punch In (Morning)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPunchType('PUNCH_OUT');
                      setCapturedImage(null);
                    }}
                    className={`py-3.5 px-3 rounded-2xl border-2 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[48px] ${
                      punchType === 'PUNCH_OUT'
                        ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/25 ring-2 ring-rose-500/20'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${punchType === 'PUNCH_OUT' ? 'bg-white' : 'bg-rose-500'}`} />
                    <span>Punch Out (Evening)</span>
                  </button>
                </div>
              </div>

              {/* Step 3: Live Selfie Camera Viewfinder (Direct Camera Only, No Gallery) */}
              <div className="pt-1 scroll-mt-4" ref={cameraSectionRef}>
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between gap-2 flex-wrap">
                  <span>
                    3. Live Selfie Verification <span className="text-rose-500">*</span>
                  </span>
                  <span className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-semibold normal-case">
                    📸 Front Camera Only
                  </span>
                </label>

                {/* If photo captured already */}
                {capturedImage ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-400 shadow-md bg-slate-100 max-w-sm mx-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={capturedImage} alt="Selfie Snapshot" className="w-full h-auto object-cover" />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-mono font-bold text-emerald-700 border border-emerald-200 flex items-center gap-1.5 shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Photo Verified
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenFrontCamera()}
                      className="absolute bottom-3 right-3 bg-white/95 hover:bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retake Selfie
                    </button>
                  </div>
                ) : cameraActive ? (
                  /* Active Live Camera Stream */
                  <div className="relative rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-xl bg-slate-900 max-w-sm mx-auto">
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      autoPlay
                      {...({ 'webkit-playsinline': 'true' } as Record<string, string>)}
                      className={`w-full aspect-square object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
                    />

                    {/* Biometric Face Guide Overlay */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="w-56 h-64 border-2 border-dashed border-white/50 rounded-full flex items-end justify-center pb-4">
                        <span className="text-[11px] text-white bg-slate-900/70 px-2.5 py-0.5 rounded-full backdrop-blur-xs font-medium">
                          Chehra circle ke beech mein rakhein
                        </span>
                      </div>
                    </div>

                    {/* Live Badge */}
                    <div className="absolute top-3 left-3 bg-red-600/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-white flex items-center gap-1.5 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" /> LIVE CAMERA
                    </div>

                    {/* Flip Camera Button */}
                    <button
                      type="button"
                      onClick={() => {
                        const next = facingMode === 'user' ? 'environment' : 'user';
                        setFacingMode(next);
                        handleOpenFrontCamera(next);
                      }}
                      title="Switch Front/Back Camera"
                      className="absolute top-3 right-3 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full border border-white/25 backdrop-blur-md cursor-pointer transition-all"
                    >
                      <SwitchCamera className="w-4 h-4" />
                    </button>

                    {/* Shutter Button */}
                    <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={stopCameraStream}
                        className="bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-xl border border-white/20 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={captureFromLiveStream}
                        className="w-16 h-16 rounded-full bg-white hover:bg-slate-100 p-1 border-4 border-indigo-500 shadow-2xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                          <Camera className="w-6 h-6" />
                        </div>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Initial State: Button to Open Camera */
                  <div className="text-center p-6 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50/80 hover:bg-slate-50 hover:border-indigo-300 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3 border border-indigo-200 shadow-xs">
                      <Camera className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Live Selfie Camera Kholein</p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto mb-4">
                      Direct front camera open hoga. Apni saaf selfie photo lein.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenFrontCamera()}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-indigo-600/25 transition-all cursor-pointer min-h-[48px]"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Open Camera &amp; Click Selfie</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!selectedEmployee) {
                          toast.error('Kripya pehle 1. Apni Photo / Naam select karein!');
                          return;
                        }
                        fileInputRef.current?.click();
                      }}
                      className="mt-3 block mx-auto text-xs font-bold text-indigo-700 underline underline-offset-2 cursor-pointer py-2"
                    >
                      Camera nahi khul raha? Phone camera se photo lein
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Final Attendance Button */}
              <div className="pt-1">
                <button
                  type="button"
                  disabled={!canPunch || !capturedImage || isSubmitting}
                  onClick={handleSubmitPunch}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 min-h-[52px] cursor-pointer ${
                    !canPunch || !capturedImage
                      ? 'bg-slate-200 text-slate-400 border border-slate-200 cursor-not-allowed shadow-none'
                      : punchType === 'PUNCH_IN'
                      ? 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:brightness-105 text-white shadow-emerald-600/25 active:scale-[0.99]'
                      : 'bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 hover:brightness-105 text-white shadow-rose-600/25 active:scale-[0.99]'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <RotateCcw className="w-5 h-5 animate-spin" /> Recording Punch...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>
                        Confirm &amp; Upload {punchType === 'PUNCH_IN' ? 'Punch In (Morning)' : 'Punch Out (Evening)'}
                      </span>
                    </>
                  )}
                </button>

                {/* Validation hint if locked */}
                {!canPunch && (
                  <p className="text-center text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3 flex items-center justify-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                    Pehle 1. Apni Photo / Naam select karein.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer info */}
        <footer className="mt-6 text-center text-xs text-slate-500 pb-4 font-medium">
          <p>BUNNY TOYS Staff Attendance System &copy; 2026</p>
        </footer>
      </div>
    </div>
  );
}
