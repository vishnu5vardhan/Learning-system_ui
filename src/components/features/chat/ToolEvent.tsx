"use client"

import { motion } from "framer-motion"
import { Loader2, Wrench } from "lucide-react"

export function ToolEvent({ name }: { name: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 py-2 px-4 ml-12"
        >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                {name === "Thinking..." ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                    <Wrench className="h-3 w-3" />
                )}
            </div>
            <span className="text-xs font-medium text-muted-foreground animate-pulse">
                {name}
            </span>
        </motion.div>
    )
}
