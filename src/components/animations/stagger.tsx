"use client"

import { motion } from "motion/react"
import { motionDistance, motionDuration, motionEase, motionStagger, motionViewport, } from "@/lib/motion"

type StaggerProps = {
  children: React.ReactNode
  className?: string
}

const containerVariants = {
  visible: {
    transition: {
      staggerChildren: motionStagger.normal,
    },
  },
}

const itemVariants = {
  visible: {
    opacity: [0, 1],
    y: [motionDistance.enter, 0],
    transition: {
      duration: motionDuration.enter,
      ease: motionEase,
    },
  },
}

export function StaggerContainer({
  children,
  className,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial={false}
      whileInView="visible"
      viewport={motionViewport}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: StaggerProps) {
  return (
    <motion.div
      data-reduced-motion="visible"
      className={className}
      variants={itemVariants}
    >
      {children}
    </motion.div>
  )
}
