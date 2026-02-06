"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Folder, FileText, Clock } from "lucide-react"

interface CollectionProps {
    title: string
    docsCount: number
    updatedAt: string
}

export function CollectionCard({ title, docsCount, updatedAt }: CollectionProps) {
    return (
        <Card className="hover:bg-accent/5 transition-colors group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform">
                    <Folder className="h-5 w-5" />
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <CardTitle className="text-lg mb-1">{title}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {docsCount} docs
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {updatedAt}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="ghost" className="w-full h-8 text-xs">View Documents</Button>
            </CardFooter>
        </Card>
    )
}
