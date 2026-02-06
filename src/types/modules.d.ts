/// <reference types="next" />
/// <reference types="next/image-types/global" />

declare module '@/components/features/chat/ChatWindow' {
    export function ChatWindow(): JSX.Element
}

declare module '@/components/features/chat/ChatInput' {
    export interface ChatInputProps {
        onSend: (message: string) => void
        disabled?: boolean
    }
    export function ChatInput(props: ChatInputProps): JSX.Element
}

declare module '@/components/features/chat/MessageBubble' {
    export interface Message {
        id: string
        role: 'user' | 'assistant' | 'system'
        content: string
        timestamp: string
        citations?: string[]
        isTool?: boolean
        toolName?: string
    }
    export function MessageBubble(props: { message: Message }): JSX.Element
}

declare module '@/components/features/chat/ToolEvent' {
    export function ToolEvent(props: { name: string }): JSX.Element
}
