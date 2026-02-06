"use client"

import * as React from "react"
import { Upload, File } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

export function UploadZone() {
    const [isHovering, setIsHovering] = React.useState(false)
    const [files, setFiles] = React.useState<string[]>([])

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsHovering(false)
        // Mock processing
        const droppedFiles = Array.from(e.dataTransfer.files).map(f => f.name)
        setFiles(prev => [...prev, ...droppedFiles])
    }

    return (
        <div
            onDragOver={(e) => { e.preventDefault(); setIsHovering(true) }}
            onDragLeave={() => setIsHovering(false)}
            onDrop={handleDrop}
            className={cn(
                "border-2 border-dashed rounded-xl p-8 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-center cursor-pointer min-h-[200px]",
                isHovering
                    ? "border-primary bg-primary/5 scale-[1.02]"
                    : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/20"
            )}
        >
            <div className="p-4 bg-background rounded-full shadow-sm">
                <Upload className={cn("h-6 w-6 transition-colors", isHovering ? "text-primary" : "text-muted-foreground")} />
            </div>
            <div>
                <h3 className="font-semibold text-lg">Upload Documents</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    Drag & drop PDF, TXT, or MD files here to index.
                </p>
            </div>

            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="w-full space-y-2 mt-4"
                    >
                        {files.map((file, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm p-2 bg-background/50 rounded-md border border-border">
                                <File className="h-4 w-4 text-primary" />
                                <span className="flex-1 text-left truncate">{file}</span>
                                <span className="text-xs text-green-500">Indexing...</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
