"use client"

import * as React from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChatInput } from "./ChatInput"
import { MessageBubble, Message } from "./MessageBubble"
import { ToolEvent } from "./ToolEvent"

const initialMessages: Message[] = [
    {
        id: "1",
        role: "assistant",
        content: "Hello! I'm your AI Tutor. I can help you research topics, analyze documents, or generate educational videos. What would you like to do today?",
        timestamp: new Date().toISOString(),
    },
]

export function ChatWindow() {
    const [messages, setMessages] = React.useState<Message[]>(initialMessages)
    const [isTyping, setIsTyping] = React.useState(false)

    const handleSend = async (content: string) => {
        // Add user message
        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content,
            timestamp: new Date().toISOString(),
        }
        setMessages((prev) => [...prev, userMsg])
        setIsTyping(true)

        // Simulate agent response with tool events
        setTimeout(() => {
            setMessages((prev) => [...prev, {
                id: "tool-1",
                role: "assistant", // Using assistant role but rendering as tool event
                content: "",
                isTool: true,
                toolName: "Searching Knowledge Base",
                timestamp: new Date().toISOString(),
            } as Message])
        }, 1000)

        setTimeout(() => {
            setIsTyping(false)
            const agentMsg: Message = {
                id: (Date.now() + 1000).toString(),
                role: "assistant",
                content: "I found some relevant information in your collections. Based on 'Physics_101.pdf', the answer is related to Newton's Second Law.",
                timestamp: new Date().toISOString(),
                citations: ["Physics_101.pdf"],
            }
            // Remove tool event for cleaner demo or keep it as history? Usually nice to keep history.
            setMessages((prev) => [...prev, agentMsg])
        }, 3000)
    }

    return (
        <div className="flex flex-col h-full bg-card/30 backdrop-blur-sm">
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 max-w-3xl mx-auto">
                    {messages.map((msg) => (
                        msg.isTool ? (
                            <ToolEvent key={msg.id} name={msg.toolName || "Processing"} />
                        ) : (
                            <MessageBubble key={msg.id} message={msg} />
                        )
                    ))}
                    {isTyping && <ToolEvent name="Thinking..." />}
                </div>
            </ScrollArea>
            <div className="p-4 border-t border-border bg-background/50 backdrop-blur">
                <div className="max-w-3xl mx-auto">
                    <ChatInput onSend={handleSend} disabled={isTyping} />
                </div>
            </div>
        </div>
    )
}
