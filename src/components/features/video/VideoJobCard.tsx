"use client"

import * as React from "react"
import { Play, Download, Clock, AlertCircle, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface VideoJob {
    id: string
    title: string
    status: "queued" | "rendering" | "completed" | "failed"
    progress: number
    thumbnailUrl?: string
    duration?: string
    createdAt: string
}

export function VideoJobCard({ job }: { job: VideoJob }) {
    const isRendering = job.status === "rendering" || job.status === "queued"

    return (
        <Card className="overflow-hidden">
            <div className="relative aspect-video bg-muted flex items-center justify-center group">
                {job.status === "completed" ? (
                    <>
                        {job.thumbnailUrl ? (
                            <img src={job.thumbnailUrl} alt={job.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-black" />
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button size="icon" className="rounded-full h-12 w-12 bg-white text-black hover:bg-white/90">
                                <Play className="h-5 w-5 ml-1" />
                            </Button>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        {job.status === "failed" ? (
                            <AlertCircle className="h-8 w-8 text-destructive" />
                        ) : (
                            <Clock className="h-8 w-8 text-primary animate-pulse" />
                        )}
                        <span className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                            {job.status}
                        </span>
                    </div>
                )}
            </div>

            <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold line-clamp-1" title={job.title}>{job.title}</h3>
                    {job.status === "completed" && (
                        <span className="text-xs text-muted-foreground bg-accent px-2 py-1 rounded">
                            {job.duration}
                        </span>
                    )}
                </div>

                {isRendering ? (
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Rendering...</span>
                            <span>{job.progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${job.progress}%` }}
                                className="h-full bg-primary"
                            />
                        </div>
                    </div>
                ) : job.status === "completed" ? (
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="w-full text-xs">
                            <Download className="mr-2 h-3 w-3" /> Download
                        </Button>
                    </div>
                ) : (
                    <div className="text-xs text-destructive">Job Failed</div>
                )}
            </CardContent>
        </Card>
    )
}
