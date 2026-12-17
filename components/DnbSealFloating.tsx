"use client"

import React from "react"

export function DnbSealFloating() {
  return (
    <div className="fixed bottom-24 left-6 z-40 origin-bottom-left scale-125">
      <iframe
        id="Iframe1"
        src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
        width="114"
        height="97"
        style={{ border: 0 }}
        scrolling="no"
        title="Dun & Bradstreet Registered Seal"
      />
    </div>
  )
}
