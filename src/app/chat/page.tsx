import { ChatWindow } from "@/components/features/chat/ChatWindow"

export default function ChatPage() {
    return (
        <div className="h-screen p-4 flex flex-col">
            <h1 className="text-2xl font-bold mb-4 px-2">Tutor Agent</h1>
            <div className="flex-1 overflow-hidden border border-border rounded-xl bg-background shadow-sm">
                <ChatWindow />
            </div>
        </div>
    )
}
