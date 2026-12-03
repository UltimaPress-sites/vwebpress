import React from 'react'

/** Admin login screen logo. */
export default function VWebPressLogo() {
  return (
    <div className="up-brand-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/vwebpress-mark.svg" alt="" width={49} height={49} />
      <span>VWebPress</span>
    </div>
  )
}

/** The square app icon, used in the admin header and on the dashboard. */
export function VWebPressMark({ size = 28 }: { size?: number }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/brand/vwebpress-mark.svg"
      alt="VWebPress"
      width={size}
      height={size}
      style={{ display: 'block', borderRadius: Math.round(size * 0.24) }}
    />
  )
}
