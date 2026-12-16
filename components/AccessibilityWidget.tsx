"use client"

import React, { useState, useEffect } from "react"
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
  ImageOff,
  ScanLine,
} from "lucide-react"

interface A11ySettings {
  fontScale: number // -1 to 3 (0 = 100%)
  highContrast: boolean
  darkMode: boolean
  grayscale: boolean
  highlightLinks: boolean
  dyslexiaFont: boolean
  textSpacing: boolean
  lineHeight: boolean
  pauseAnimations: boolean
  bigCursor: boolean
  hideImages: boolean
  readingGuide: boolean
}

const DEFAULT_SETTINGS: A11ySettings = {
  fontScale: 0,
  highContrast: false,
  darkMode: false,
  grayscale: false,
  highlightLinks: false,
  dyslexiaFont: false,
  textSpacing: false,
  lineHeight: false,
  pauseAnimations: false,
  bigCursor: false,
  hideImages: false,
  readingGuide: false,
}

const STORAGE_KEY = "naepl_a11y_settings_v2"

export function AccessibilityWidget() {
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState<A11ySettings>(DEFAULT_SETTINGS)
  const [guideY, setGuideY] = useState<number>(200)
  const [isSpeaking, setIsSpeaking] = useState(false)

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

    root.classList.toggle("a11y-high-contrast", settings.highContrast)
    root.classList.toggle("a11y-dark-mode", settings.darkMode)
    root.classList.toggle("a11y-grayscale", settings.grayscale)
    root.classList.toggle("a11y-highlight-links", settings.highlightLinks)
    root.classList.toggle("a11y-dyslexia-font", settings.dyslexiaFont)
    root.classList.toggle("a11y-text-spacing", settings.textSpacing)
    root.classList.toggle("a11y-line-height", settings.lineHeight)
    root.classList.toggle("a11y-pause-animations", settings.pauseAnimations)
    root.classList.toggle("a11y-big-cursor", settings.bigCursor)
    root.classList.toggle("a11y-hide-images", settings.hideImages)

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

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return

    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }

    const selectedText = window.getSelection()?.toString().trim()
    const mainEl = document.getElementById("main-content")
    const textToRead =
      selectedText || mainEl?.innerText?.slice(0, 3000) || document.body.innerText.slice(0, 3000)

    if (!textToRead) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(textToRead)
    utterance.rate = 0.95
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS)
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const hasActive =
    settings.fontScale !== 0 ||
    settings.highContrast ||
    settings.darkMode ||
    settings.grayscale ||
    settings.highlightLinks ||
    settings.dyslexiaFont ||
    settings.textSpacing ||
    settings.lineHeight ||
    settings.pauseAnimations ||
    settings.bigCursor ||
    settings.hideImages ||
    settings.readingGuide ||
    isSpeaking

  const toggleItems: {
    key: keyof Omit<A11ySettings, "fontScale">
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
    { key: "hideImages", label: "Hide Images", icon: ImageOff },
    { key: "readingGuide", label: "Reading Guide", icon: ScanLine },
  ]

  return (
    <>
      <style jsx global>{`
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

      {/* Floating Accessibility Trigger Button (above WhatsApp) */}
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
                aria-pressed={isSpeaking}
                className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                  isSpeaking
                    ? "border-[#004428] bg-[#004428] text-white font-semibold"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span className="leading-tight">
                  {isSpeaking ? "Stop Speech" : "Text to Speech"}
                </span>
              </button>
            </div>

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
    </>
  )
}
