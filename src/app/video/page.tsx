"use client"

import { VideoJobCard, VideoJob } from "@/components/features/video/VideoJobCard"
import { CreateVideoForm } from "@/components/features/video/CreateVideoForm"

const sampleJobs: VideoJob[] = [
    {
        id: "1",
        title: "Understanding Newton's Laws",
        status: "completed",
        progress: 100,
        createdAt: "2024-02-05",
        duration: "3:42",
        thumbnailUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=600&auto=format&fit=crop" // Placeholder image
    },
    {
        id: "2",
        title: "Advanced Calculus: Limits",
        status: "rendering",
        progress: 45,
        createdAt: "2024-02-06",
    },
    {
        id: "3",
        title: "History of Rome",
        status: "queued",
        progress: 0,
        createdAt: "2024-02-06",
    }
]

export default function VideoPage() {
    return (
        <div className="p-8 h-screen overflow-y-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Video Studio</h1>
                <p className="text-muted-foreground">Generate and manage your educational content.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <CreateVideoForm />
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold">Recent Jobs</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        {sampleJobs.map(job => (
                            <VideoJobCard key={job.id} job={job} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
