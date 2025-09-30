"use client"

import { Briefcase, X } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function OpportunitiesBanner() {
  const [visible, setVisible] = useState(true)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed right-4 bottom-4 z-50 max-w-sm bg-green-800 text-white rounded-lg shadow-lg overflow-hidden"
        >
          <div className="relative p-4">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  We're Hiring! Check out our current openings and grow your career with us.
                </p>
                <a 
                  href="/job-openings" 
                  className="text-sm text-green-300 hover:text-green-200 underline mt-1 inline-block"
                >
                  Apply Now
                </a>
              </div>
            </div>
            
            <button
              onClick={() => setVisible(false)}
              aria-label="Dismiss banner"
              className="absolute right-2 top-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}