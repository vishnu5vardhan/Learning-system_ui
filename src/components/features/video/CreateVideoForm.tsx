"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Wand2 } from "lucide-react"

export function CreateVideoForm() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Generate New Video</CardTitle>
                <CardDescription>Turn your documents or prompts into educational videos.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Video Topic / Title</label>
                        <Input placeholder="e.g. Introduction to Quantum Physics" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Source Material (Optional)</label>
                        <select className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50">
                            <option>Select from Collections...</option>
                            <option>Physics_101.pdf</option>
                            <option>Research_Notes.md</option>
                        </select>
                    </div>
                    <Button className="w-full" variant="premium">
                        <Wand2 className="mr-2 h-4 w-4" /> Generate Video
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
