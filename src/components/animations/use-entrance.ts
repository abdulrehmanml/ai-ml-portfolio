"use client"

import { useEffect, useRef } from "react"
import { motionEase } from "@/lib/motion"

type EntranceOptions = {
  distance?: number
  duration?: number
  stagger?: number
}

export function useEntrance<T extends HTMLElement>({
  distance = 0,
  duration = 0.6,
  stagger = 0,
}: EntranceOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const container = ref.current
    if (!container || typeof IntersectionObserver === "undefined" || !container.animate) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const activeAnimations = new Map<Element, Animation>()
    const observer = new IntersectionObserver((entries) => {
      let delay = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)

        // Skip elements that reached the screen before this callback ran.
        if (
          reducedMotion.matches ||
          target.getBoundingClientRect().top < document.documentElement.clientHeight ||
          target.contains(document.activeElement)
        ) continue

        const animation = target.animate(
          [
            { opacity: 0, ...(distance && { transform: `translateY(${distance}px)` }) },
            { opacity: 1, ...(distance && { transform: "translateY(0)" }) },
          ],
          {
            duration: duration * 1000,
            delay,
            easing: `cubic-bezier(${motionEase.join(", ")})`,
            fill: "backwards",
          },
        )
        activeAnimations.set(target, animation)
        animation.onfinish = () => activeAnimations.delete(target)
        delay += stagger * 1000
      }
    }, { rootMargin: "0px 0px 64px" })

    const targets = stagger
      ? container.querySelectorAll(":scope > [data-stagger-item]")
      : [container]
    for (const target of targets) observer.observe(target)

    const cancelAnimations = () => {
      for (const animation of activeAnimations.values()) animation.cancel()
      activeAnimations.clear()
    }
    const revealFocusedContent = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      for (const [target, animation] of activeAnimations) {
        if (!target.contains(event.target)) continue
        animation.cancel()
        activeAnimations.delete(target)
      }
    }
    reducedMotion.addEventListener("change", cancelAnimations)
    container.addEventListener("focusin", revealFocusedContent)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener("change", cancelAnimations)
      container.removeEventListener("focusin", revealFocusedContent)
      cancelAnimations()
    }
  }, [distance, duration, stagger])

  return ref
}
