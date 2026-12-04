import React from "react"

const WHATSAPP_NUMBER = "919136132011"
const WHATSAPP_MESSAGE =
  "Hello! I'd like to know more about N Gandhi Advance Engineering Private Limited"

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.671 8.636 2.671 16c0 2.353.615 4.651 1.783 6.675L2.667 29.333l6.817-1.788A13.28 13.28 0 0 0 16.004 29.333c7.364 0 13.333-5.969 13.333-13.333S23.368 2.667 16.004 2.667zm0 24.253c-2.067 0-4.093-.555-5.859-1.605l-.42-.249-4.045 1.061 1.08-3.944-.273-.435a10.89 10.89 0 0 1-1.667-5.748c0-6.02 4.897-10.917 10.917-10.917 2.916 0 5.657 1.136 7.719 3.198a10.846 10.846 0 0 1 3.198 7.719c0 6.02-4.897 10.92-10.917 10.92zm5.988-8.177c-.328-.164-1.941-.958-2.242-1.068-.301-.11-.52-.164-.739.164-.219.328-.848 1.068-1.04 1.287-.191.219-.383.246-.711.082-.328-.164-1.386-.511-2.64-1.629-.976-.87-1.635-1.945-1.827-2.273-.191-.328-.02-.505.144-.669.148-.147.328-.383.492-.574.164-.191.219-.328.328-.547.11-.219.055-.41-.027-.574-.082-.164-.739-1.781-1.013-2.439-.267-.64-.538-.553-.739-.563-.191-.01-.41-.012-.629-.012-.219 0-.574.082-.875.41-.301.328-1.149 1.123-1.149 2.739s1.176 3.177 1.341 3.396c.164.219 2.315 3.535 5.609 4.957.783.338 1.395.54 1.872.691.787.25 1.503.215 2.069.13.631-.094 1.941-.793 2.215-1.56.274-.766.274-1.423.192-1.56-.082-.137-.301-.219-.629-.383z" />
      </svg>
    </a>
  )
}
