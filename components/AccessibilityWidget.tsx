"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { usePathname } from "next/navigation"
import {
  Accessibility,
  X,
  RotateCcw,
  Plus,
  Minus,
  Contrast,
  Moon,
  Eye,
  Link2,
  Type,
  MoveHorizontal,
  MoveVertical,
  PauseCircle,
  MousePointer2,
  Volume2,
  Pause,
  Play,
  Square,
  ScanLine,
} from "lucide-react"

type ColorTheme = "default" | "yellow-black" | "dark" | "blue" | "green"

interface A11ySettings {
  fontScale: number // -1 to 3 (0 = 100%)
  colorTheme: ColorTheme
  highContrast: boolean
  darkMode: boolean
  grayscale: boolean
  highlightLinks: boolean
  dyslexiaFont: boolean
  textSpacing: boolean
  lineHeight: boolean
  pauseAnimations: boolean
  bigCursor: boolean
  readingGuide: boolean
}

const DEFAULT_SETTINGS: A11ySettings = {
  fontScale: 0,
  colorTheme: "default",
  highContrast: false,
  darkMode: false,
  grayscale: false,
  highlightLinks: false,
  dyslexiaFont: false,
  textSpacing: false,
  lineHeight: false,
  pauseAnimations: false,
  bigCursor: false,
  readingGuide: false,
}

const STORAGE_KEY = "naepl_a11y_settings_v2"

export function AccessibilityWidget() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState<A11ySettings>(DEFAULT_SETTINGS)
  const [guideY, setGuideY] = useState<number>(200)
  const [ttsEnabled, setTtsEnabled] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [speechRate, setSpeechRate] = useState<number>(1)
  const widgetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) })
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement

    // Font scale: -1 = 90%, 0 = 100%, 1 = 110%, 2 = 120%, 3 = 130%
    root.style.fontSize =
      settings.fontScale === 0 ? "" : `${100 + settings.fontScale * 10}%`

    root.classList.toggle("a11y-theme-yellow-black", settings.colorTheme === "yellow-black")
    root.classList.toggle("a11y-theme-dark", settings.colorTheme === "dark")
    root.classList.toggle("a11y-theme-blue", settings.colorTheme === "blue")
    root.classList.toggle("a11y-theme-green", settings.colorTheme === "green")
    root.classList.toggle("a11y-high-contrast", settings.highContrast)
    root.classList.toggle("a11y-dark-mode", settings.darkMode)
    root.classList.toggle("a11y-grayscale", settings.grayscale)
    root.classList.toggle("a11y-highlight-links", settings.highlightLinks)
    root.classList.toggle("a11y-dyslexia-font", settings.dyslexiaFont)
    root.classList.toggle("a11y-text-spacing", settings.textSpacing)
    root.classList.toggle("a11y-line-height", settings.lineHeight)
    root.classList.toggle("a11y-pause-animations", settings.pauseAnimations)
    root.classList.toggle("a11y-big-cursor", settings.bigCursor)
    root.classList.remove("a11y-hide-images")

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Ignore storage errors
    }
  }, [settings])

  useEffect(() => {
    if (!settings.readingGuide) return
    const handleMouseMove = (e: MouseEvent) => setGuideY(e.clientY)
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [settings.readingGuide])

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return
      const clean = text.trim()
      if (!clean) return

      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(clean)
      utterance.rate = speechRate
      utterance.onend = () => {
        setIsSpeaking(false)
        setIsPaused(false)
      }
      utterance.onerror = () => {
        setIsSpeaking(false)
        setIsPaused(false)
      }
      setIsSpeaking(true)
      setIsPaused(false)
      window.speechSynthesis.speak(utterance)
    },
    [speechRate]
  )

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return

    if (ttsEnabled) {
      window.speechSynthesis.cancel()
      setTtsEnabled(false)
      setIsSpeaking(false)
      setIsPaused(false)
      return
    }

    setTtsEnabled(true)
    const selectedText = window.getSelection()?.toString().trim()
    const mainEl = document.getElementById("main-content")
    const textToRead =
      selectedText ||
      mainEl?.innerText?.slice(0, 3000) ||
      document.body.innerText.slice(0, 3000)

    if (textToRead) speakText(textToRead)
  }

  const togglePauseResume = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    if (!isSpeaking) return
    if (isPaused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    } else {
      window.speechSynthesis.pause()
      setIsPaused(true)
    }
  }

  // Click-to-read when TTS is enabled
  useEffect(() => {
    if (!ttsEnabled) return
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (widgetRef.current?.contains(target)) return
      const selector =
        "p, h1, h2, h3, h4, h5, h6, li, a, button, td, th, label, blockquote"
      const readable = target.closest(selector) as HTMLElement | null
      if (!readable) return

      const container = document.getElementById("main-content") || document.body
      const allReadable = Array.from(
        container.querySelectorAll<HTMLElement>(selector)
      ).filter((el) => !widgetRef.current?.contains(el))

      const startIdx = allReadable.indexOf(readable)
      const text =
        startIdx !== -1
          ? allReadable
              .slice(startIdx)
              .map((el) => el.innerText?.trim())
              .filter(Boolean)
              .join(". ")
              .slice(0, 4000)
          : readable.innerText?.trim()

      if (text) {
        speakText(text)
      }
    }
    document.addEventListener("click", handleClick, true)
    return () => document.removeEventListener("click", handleClick, true)
  }, [ttsEnabled, speakText])

  // Auto-read new page when navigating to another route while TTS is ON
  useEffect(() => {
    if (!ttsEnabled) return
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
    }
    const timer = setTimeout(() => {
      const mainEl = document.getElementById("main-content")
      const textToRead =
        mainEl?.innerText?.slice(0, 3000) ||
        document.body.innerText.slice(0, 3000)
      if (textToRead) speakText(textToRead)
    }, 250)
    return () => clearTimeout(timer)
  }, [pathname, ttsEnabled, speakText])

  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS)
    setTtsEnabled(false)
    setSpeechRate(1)
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      setIsPaused(false)
    }
  }

  const hasActive =
    settings.fontScale !== 0 ||
    settings.colorTheme !== "default" ||
    settings.highContrast ||
    settings.darkMode ||
    settings.grayscale ||
    settings.highlightLinks ||
    settings.dyslexiaFont ||
    settings.textSpacing ||
    settings.lineHeight ||
    settings.pauseAnimations ||
    settings.bigCursor ||
    settings.readingGuide ||
    isSpeaking

  const toggleItems: {
    key: keyof Omit<A11ySettings, "fontScale" | "colorTheme">
    label: string
    icon: React.ComponentType<{ className?: string }>
  }[] = [
    { key: "highContrast", label: "High Contrast", icon: Contrast },
    { key: "darkMode", label: "Dark Mode", icon: Moon },
    { key: "grayscale", label: "Grayscale", icon: Eye },
    { key: "highlightLinks", label: "Highlight Links", icon: Link2 },
    { key: "dyslexiaFont", label: "Dyslexia Font", icon: Type },
    { key: "textSpacing", label: "Text Spacing", icon: MoveHorizontal },
    { key: "lineHeight", label: "Line Height", icon: MoveVertical },
    { key: "pauseAnimations", label: "Pause Animations", icon: PauseCircle },
    { key: "bigCursor", label: "Big Cursor", icon: MousePointer2 },
    { key: "readingGuide", label: "Reading Guide", icon: ScanLine },
  ]

  return (
    <>
      <style jsx global>{`
        html.a11y-theme-yellow-black,
        html.a11y-theme-yellow-black body,
        html.a11y-theme-yellow-black main,
        html.a11y-theme-yellow-black section,
        html.a11y-theme-yellow-black header,
        html.a11y-theme-yellow-black footer {
          background-color: #000000 !important;
          color: #ffff00 !important;
        }
        html.a11y-theme-yellow-black * {
          border-color: #ffff00 !important;
        }
        html.a11y-theme-yellow-black a,
        html.a11y-theme-yellow-black h1,
        html.a11y-theme-yellow-black h2,
        html.a11y-theme-yellow-black h3,
        html.a11y-theme-yellow-black p,
        html.a11y-theme-yellow-black span {
          color: #ffff00 !important;
        }
        html.a11y-theme-dark,
        html.a11y-theme-dark body {
          background-color: #0f172a !important;
          color: #f8fafc !important;
        }
        html.a11y-theme-dark body *:not(img):not(video):not(svg):not(path) {
          background-color: #0f172a !important;
          color: #f8fafc !important;
          border-color: #334155 !important;
        }
        html.a11y-theme-blue,
        html.a11y-theme-blue body {
          background-color: #0b2545 !important;
          color: #e0f2fe !important;
        }
        html.a11y-theme-blue body *:not(img):not(video):not(svg):not(path) {
          background-color: #0b2545 !important;
          color: #e0f2fe !important;
          border-color: #1d4ed8 !important;
        }
        html.a11y-theme-green,
        html.a11y-theme-green body {
          background-color: #022c22 !important;
          color: #d1fae5 !important;
        }
        html.a11y-theme-green body *:not(img):not(video):not(svg):not(path) {
          background-color: #022c22 !important;
          color: #d1fae5 !important;
          border-color: #047857 !important;
        }
        html.a11y-high-contrast {
          filter: contrast(1.25);
        }
        html.a11y-grayscale {
          filter: grayscale(100%);
        }
        html.a11y-dark-mode {
          filter: invert(0.92) hue-rotate(180deg);
          background-color: #111;
        }
        html.a11y-dark-mode img,
        html.a11y-dark-mode video {
          filter: invert(1) hue-rotate(180deg);
        }
        html.a11y-high-contrast.a11y-grayscale {
          filter: contrast(1.25) grayscale(100%);
        }
        html.a11y-highlight-links a {
          text-decoration: underline !important;
          text-underline-offset: 3px !important;
          background-color: rgba(250, 204, 21, 0.25) !important;
        }
        html.a11y-dyslexia-font body,
        html.a11y-dyslexia-font body * {
          font-family: "OpenDyslexic", "Comic Sans MS", Arial, sans-serif !important;
        }
        html.a11y-text-spacing body {
          letter-spacing: 0.05em !important;
          word-spacing: 0.14em !important;
        }
        html.a11y-line-height body,
        html.a11y-line-height p,
        html.a11y-line-height li {
          line-height: 1.9 !important;
        }
        html.a11y-pause-animations *,
        html.a11y-pause-animations *::before,
        html.a11y-pause-animations *::after {
          animation-duration: 0.001ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.001ms !important;
        }
        html.a11y-big-cursor,
        html.a11y-big-cursor * {
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 24 24'%3E%3Cpath fill='%23004428' stroke='%23ffffff' stroke-width='1.5' d='M5 3l14 9-6 1.5-3.5 5.5z'/%3E%3C/svg%3E") 4 4, auto !important;
        }
        html.a11y-hide-images img,
        html.a11y-hide-images picture,
        html.a11y-hide-images video {
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `}</style>

      {/* Reading Guide Horizontal Bar */}
      {settings.readingGuide && (
        <div
          aria-hidden="true"
          style={{ top: `${guideY - 18}px` }}
          className="pointer-events-none fixed inset-x-0 z-[90] h-9 border-y-2 border-[#004428]/70 bg-emerald-400/10"
        />
      )}

      {/* Floating Accessibility Trigger Button */}
      <div ref={widgetRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Accessibility Options"
        aria-expanded={open}
        title="Accessibility Options"
        className="fixed bottom-24 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#004428] text-white shadow-lg shadow-slate-950/20 transition-all duration-200 hover:scale-105 hover:bg-[#00331e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004428] focus-visible:ring-offset-2 cursor-pointer"
      >
        <Accessibility className="h-6 w-6" aria-hidden="true" />
        {hasActive && (
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white" />
        )}
      </button>

      {/* Accessibility Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Accessibility Settings"
          className="fixed bottom-40 right-6 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-[#004428] text-white">
            <div className="flex items-center gap-2">
              <Accessibility className="h-4 w-4" aria-hidden="true" />
              <span className="text-[13px] font-bold tracking-wide">
                Accessibility Menu
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
              className="rounded-md p-1 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 max-h-[65vh] overflow-y-auto text-[12px]">
            {/* Color Contrast Themes */}
            <div className="rounded-xl border border-slate-200 p-2.5">
              <span className="block font-semibold text-slate-700 mb-2">
                Color Contrast
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {(
                  [
                    { id: "default", label: "A", bg: "bg-white", text: "text-slate-900", title: "Default" },
                    { id: "yellow-black", label: "A", bg: "bg-black", text: "text-yellow-300", title: "Yellow on Black" },
                    { id: "dark", label: "A", bg: "bg-slate-900", text: "text-white", title: "Dark" },
                    { id: "blue", label: "A", bg: "bg-[#0b2545]", text: "text-sky-100", title: "Blue" },
                    { id: "green", label: "A", bg: "bg-[#022c22]", text: "text-emerald-100", title: "Green" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    title={t.title}
                    aria-label={t.title}
                    onClick={() =>
                      setSettings((s) => ({ ...s, colorTheme: t.id }))
                    }
                    className={`h-8 rounded-lg border text-[13px] font-bold transition-all cursor-pointer ${t.bg} ${t.text} ${
                      settings.colorTheme === t.id
                        ? "ring-2 ring-[#004428] ring-offset-1 border-[#004428]"
                        : "border-slate-300 hover:opacity-90"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Increase / Decrease Text Size */}
            <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
              <span className="font-semibold text-slate-700">
                Text Size ({100 + settings.fontScale * 10}%)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease text size"
                  disabled={settings.fontScale <= -1}
                  onClick={() =>
                    setSettings((s) => ({
                      ...s,
                      fontScale: Math.max(-1, s.fontScale - 1),
                    }))
                  }
                  className="h-7 w-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Increase text size"
                  disabled={settings.fontScale >= 3}
                  onClick={() =>
                    setSettings((s) => ({
                      ...s,
                      fontScale: Math.min(3, s.fontScale + 1),
                    }))
                  }
                  className="h-7 w-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* 2-Column Grid of Accessibility Toggles */}
            <div className="grid grid-cols-2 gap-2">
              {toggleItems.map(({ key, label, icon: Icon }) => {
                const active = settings[key]
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, [key]: !s[key] }))
                    }
                    aria-pressed={active}
                    className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                      active
                        ? "border-[#004428] bg-[#004428] text-white font-semibold"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="leading-tight">{label}</span>
                  </button>
                )
              })}

              {/* Text to Speech */}
              <button
                type="button"
                onClick={toggleSpeech}
                aria-pressed={ttsEnabled}
                className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                  ttsEnabled
                    ? "border-[#004428] bg-[#004428] text-white font-semibold"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span className="leading-tight">
                  {ttsEnabled ? "TTS: ON" : "Text to Speech"}
                </span>
              </button>
            </div>

            {/* TTS Controls (Pause/Resume, Stop & Speed) */}
            {ttsEnabled && (
              <div className="rounded-xl border border-[#004428]/25 bg-emerald-50/50 p-2.5 space-y-2">
                <div className="flex items-center justify-between gap-1.5">
                  <button
                    type="button"
                    onClick={togglePauseResume}
                    disabled={!isSpeaking}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#004428] text-white text-[11.5px] font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" /> Resume
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleSpeech}
                    className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-800 hover:bg-slate-300 text-[11.5px] font-semibold cursor-pointer"
                  >
                    <Square className="h-3 w-3" /> Stop
                  </button>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold text-slate-600">
                    Speed:
                  </span>
                  <div className="flex items-center gap-1">
                    {[0.75, 1, 1.25].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setSpeechRate(r)}
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                          speechRate === r
                            ? "bg-[#004428] text-white"
                            : "bg-white border border-slate-200 text-slate-700"
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-[10.5px] text-slate-500 leading-tight">
                  Tip: Click any text on the page to hear it.
                </p>
              </div>
            )}

            {/* Reset */}
            <button
              type="button"
              onClick={resetAll}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-[12px] font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Settings
            </button>
          </div>
        </div>
      )}
      </div>
    </>
  )
}
