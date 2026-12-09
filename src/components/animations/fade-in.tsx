"use client"

import { useEntrance } from "./use-entrance"

type FadeInProps = {
  children: React.ReactNode
  className?: string
}

export function FadeIn({ children, className }: FadeInProps) {
  const ref = useEntrance<HTMLDivElement>()

  return (
    <div ref={ref} data-reduced-motion="visible" className={className}>
      {children}
    </div>
  )
}
