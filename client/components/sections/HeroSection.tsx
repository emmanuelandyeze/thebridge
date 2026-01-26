'use client';

import { Button } from "@/components/ui/button";
import { MoveRight, MapPin, Wifi, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { BookingModal } from '@/components/sections/BookingModal';
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 bg-background overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Centered Content */}
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-medium mb-8 border border-primary/10"
                    >
                        <MapPin className="w-4 h-4" />
                        <span>Akoka, Yaba</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.1]"
                    >
                        The Premium Workspace for <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Creators & Builders.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light mb-10"
                    >
                        Coworking, Private Offices, Fashion Labs, and Podcast Studios.
                        All powered by <span className="text-foreground font-medium">24/7 electricity</span> and <span className="text-foreground font-medium">Starlink Internet.</span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <BookingModal>
                            <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                                Book Your Space
                            </Button>
                        </BookingModal>
                        <Link href="/fashion-lab">
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-primary/50">
                                Explore Our Fashion Lab
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                {/* Cinematic Image Reveal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-2xl"
                >
                    <Image
                        src="/landing.jpg"
                        alt="The Bridge Workspace Interior"
                        fill
                        className="object-cover"
                        priority
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Floating Info Cards */}
                    <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 flex flex-col md:flex-row justify-center gap-3 md:gap-6">
                        <div className="bg-black/60 md:bg-black/40 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-xl md:rounded-2xl flex items-center gap-3 md:gap-4 text-white flex-1 md:flex-none md:min-w-[200px]">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <Zap className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                            </div>
                            <div>
                                <div className="font-bold text-sm md:text-base">24/7 Power</div>
                                <div className="text-[10px] md:text-xs text-gray-300">Uninterrupted Supply</div>
                            </div>
                        </div>

                        <div className="bg-black/60 md:bg-black/40 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-xl md:rounded-2xl flex items-center gap-3 md:gap-4 text-white flex-1 md:flex-none md:min-w-[200px]">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <Wifi className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                            </div>
                            <div>
                                <div className="font-bold text-sm md:text-base">Starlink</div>
                                <div className="text-[10px] md:text-xs text-gray-300">High-Speed Internet</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-primary/5 to-transparent -z-10 pointer-events-none" />
        </section>
    );
}
