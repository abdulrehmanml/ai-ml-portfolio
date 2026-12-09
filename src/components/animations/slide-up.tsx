"use client"

import { motionDistance } from "@/lib/motion"
import { useEntrance } from "./use-entrance"

type SlideUpProps = {
  children: React.ReactNode
  className?: string
}

export function SlideUp({ children, className }: SlideUpProps) {
  const ref = useEntrance<HTMLDivElement>({ distance: motionDistance.enter })

  return (
    <div ref={ref} data-reduced-motion="visible" className={className}>
      {children}
    </div>
  )
}
