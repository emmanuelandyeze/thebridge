'use client';

import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function LocationSection() {
    return (
        <section id="location" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            <MapPin className="w-4 h-4" />
                            Prime Location
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">The Pulse of Yaba</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Located just minutes from UNILAG and the main Yaba tech cluster.
                            We are in the center of the action, yet tucked away enough for deep work.
                        </p>

                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-4 p-4 border rounded-xl hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <span className="font-bold">05</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Minutes from UNILAG</h3>
                                    <p className="text-muted-foreground text-sm">Perfect for students and researchers.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 border rounded-xl hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <span className="font-bold">10</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Minutes from Yaba Tech</h3>
                                    <p className="text-muted-foreground text-sm">Close to the main tech ecosystem.</p>
                                </div>
                            </div>
                        </div>

                        <Button className="gap-2 mt-4" variant="outline">
                            <Navigation className="w-4 h-4" />
                            Get Directions
                        </Button>
                    </div>

                    <div className="h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border bg-muted relative group">
                        {/* Placeholder for Map - In a real app, use Google Maps API or a static map image */}
                        <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                            <p className="text-slate-400 font-medium">Map View Placeholder</p>
                        </div>

                        {/* Interactive Overlay Hint */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
