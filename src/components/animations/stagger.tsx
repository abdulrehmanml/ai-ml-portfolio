"use client"

import { motionDistance, motionDuration, motionStagger } from "@/lib/motion"
import { useEntrance } from "./use-entrance"

type StaggerProps = {
  children: React.ReactNode
  className?: string
}

export function StaggerContainer({
  children,
  className,
}: StaggerProps) {
  const ref = useEntrance<HTMLDivElement>({
    distance: motionDistance.enter,
    duration: motionDuration.enter,
    stagger: motionStagger.normal,
  })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export function StaggerItem({
  children,
  className,
}: StaggerProps) {
  return (
    <div data-stagger-item="" data-reduced-motion="visible" className={className}>
      {children}
    </div>
  )
}
