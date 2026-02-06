import { CollectionCard } from "@/components/features/rag/CollectionCard"
import { UploadZone } from "@/components/features/rag/UploadZone"

const collections = [
    { title: "Physics Coursework", docsCount: 15, updatedAt: "2h ago" },
    { title: "Research Papers", docsCount: 124, updatedAt: "1d ago" },
    { title: "Meeting Notes", docsCount: 8, updatedAt: "30m ago" },
]

export default function CollectionsPage() {
    return (
        <div className="p-8 space-y-8 h-screen overflow-y-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold">Knowledge Base</h1>
                <p className="text-muted-foreground">Manage your RAG collections and indexed documents.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Upload Area */}
                <div className="md:col-span-2">
                    <UploadZone />
                </div>

                {collections.map((col) => (
                    <CollectionCard key={col.title} {...col} />
                ))}
            </div>
        </div>
    )
}
