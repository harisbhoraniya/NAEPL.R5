"use client"

import React, { useState, useRef, useEffect } from "react"
import { ChevronDown, Search } from "lucide-react"
import { COUNTRY_CODES } from "@/data/countryCodes"

interface CountryPhoneInputProps {
  countryCode: string
  onCountryCodeChange: (code: string) => void
  phone: string
  onPhoneChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  placeholder?: string
}

export function CountryPhoneInput({
  countryCode,
  onCountryCodeChange,
  phone,
  onPhoneChange,
  required = false,
  placeholder = "00000 00000",
}: CountryPhoneInputProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setSearch("")
      setTimeout(() => searchInputRef.current?.focus(), 0)
    }
  }, [open])

  const filteredCountries = COUNTRY_CODES.filter((c) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return c.name.toLowerCase().includes(q) || c.code.includes(q)
  })

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex items-center w-full bg-white border border-[#e8e8e8] rounded transition-all duration-200 focus-within:border-[#004428] focus-within:ring-2 focus-within:ring-[#004428]/10">
        {/* Country Code Trigger (shows only code when closed) */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Select country code"
          aria-expanded={open}
          className="flex items-center gap-1.5 pl-3.5 pr-2.5 py-3 text-[14px] font-normal text-[#1a1a1a] border-r border-[#e8e8e8] hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
        >
          <span>{countryCode}</span>
          <ChevronDown
            size={14}
            className={`text-[#6b6b6b] transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Phone Number Input */}
        <input
          type="tel"
          name="phone"
          value={phone}
          onChange={onPhoneChange}
          required={required}
          placeholder={placeholder}
          className="w-full px-3.5 py-3 text-[14px] font-light text-[#1a1a1a] bg-transparent border-0 outline-none"
        />
      </div>

      {/* Dropdown List (shows Country Name (+Code)) */}
      {open && (
        <div className="absolute left-0 bottom-full mb-1.5 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-lg border border-[#e8e8e8] bg-white shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-[#e8e8e8] bg-slate-50">
            <Search size={14} className="text-[#6b6b6b] shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country or code..."
              className="w-full text-[13px] text-[#1a1a1a] bg-transparent outline-none placeholder:text-slate-400"
            />
          </div>
          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredCountries.length === 0 ? (
              <li className="px-3.5 py-2.5 text-[13px] text-slate-400">
                No country found
              </li>
            ) : (
              filteredCountries.map((c) => {
                const isSelected = c.code === countryCode
                return (
                  <li key={`${c.name}-${c.code}`}>
                    <button
                      type="button"
                      onClick={() => {
                        onCountryCodeChange(c.code)
                        setOpen(false)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-[13.5px] transition-colors cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-[#004428]/10 text-[#004428] font-medium"
                          : "text-[#1a1a1a] hover:bg-slate-50"
                      }`}
                    >
                      <span className="truncate pr-2">
                        {c.name} ({c.code})
                      </span>
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
