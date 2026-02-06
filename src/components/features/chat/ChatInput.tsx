"use client"

import * as React from "react"
import { Send, Paperclip, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface ChatInputProps {
    onSend: (message: string) => void
    disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [input, setInput] = React.useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim()) {
            onSend(input)
            setInput("")
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Link href="/video">
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-purple-500 hover:text-purple-400 hover:bg-purple-500/10"
                    title="Generate Video"
                >
                    <Video className="h-5 w-5" />
                </Button>
            </Link>
            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
            >
                <Paperclip className="h-5 w-5" />
            </Button>
            <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-background"
                disabled={disabled}
            />
            <Button
                type="submit"
                size="icon"
                disabled={disabled || !input.trim()}
                className={cn(
                    "rounded-full transition-all",
                    input.trim() ? "bg-primary" : "bg-muted"
                )}
            >
                <Send className="h-4 w-4" />
            </Button>
        </form>
    )
}
