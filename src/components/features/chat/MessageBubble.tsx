"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { User, Sparkles, FileText } from "lucide-react"

export interface Message {
    id: string
    role: "user" | "assistant" | "system"
    content: string
    timestamp: string
    citations?: string[]
    isTool?: boolean
    toolName?: string
}

export function MessageBubble({ message }: { message: Message }) {
    const isUser = message.role === "user"

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
                "flex w-full gap-4",
                isUser ? "justify-end" : "justify-start"
            )}
        >
            {!isUser && (
                <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-4 w-4" />
                </div>
            )}

            <div className={cn("flex max-w-[80%] flex-col gap-2", isUser && "items-end")}>
                <div
                    className={cn(
                        "rounded-2xl px-4 py-3 text-sm shadow-sm",
                        isUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                    )}
                >
                    <div className="whitespace-pre-wrap leading-relaxed">
                        {message.content}
                    </div>
                </div>

                {message.citations && message.citations.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                        {message.citations.map((cite, i) => (
                            <div key={i} className="flex items-center gap-1 text-xs text-muted-foreground bg-accent/50 px-2 py-1 rounded-md border border-border/50">
                                <FileText className="h-3 w-3" />
                                <span>{cite}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {isUser && (
                <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full bg-muted">
                    <User className="h-4 w-4 text-muted-foreground" />
                </div>
            )}
        </motion.div>
    )
}
