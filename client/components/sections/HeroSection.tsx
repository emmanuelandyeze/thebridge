'use client';

import { Button } from "@/components/ui/button";
import { MoveRight, MapPin, Wifi, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { BookingModal } from '@/components/sections/BookingModal';
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
    return (
        <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-black">
            {/* Full Background Media */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/landing.jpg"
                    alt="The Bridge Workspace Interior"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                {/* Cinematic Overlay: Darker at bottom and top for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/80" />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-8 border border-white/20 backdrop-blur-md"
                    >
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>Akoka, Yaba, Lagos</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-8 leading-[1]"
                    >
                        PREMIUM WORKSPACE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">FOR CREATORS.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 max-w-3xl font-light mb-12 leading-relaxed"
                    >
                        Experience Lagos' most refined creative hub. 24/7 Power, Starlink Internet, and a community of ambitious builders.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-6 mb-20"
                    >
                        <BookingModal>
                            <Button size="lg" className="h-16 px-10 text-xl rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all">
                                Book Your Space
                            </Button>
                        </BookingModal>
                        <Link href="/fashion-lab">
                            <Button size="lg" variant="outline" className="h-16 px-10 text-xl rounded-full border-white/20 text-white hover:bg-white/10 backdrop-blur-md">
                                Explore Fashion Lab
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Floating Info Cards - Integrated Bottom */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full"
                    >
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex items-center gap-6 text-white group hover:bg-white/10 transition-all">
                            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Zap className="w-6 h-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-xl">24/7 Reliable Power</div>
                                <div className="text-sm text-gray-400">Zero downtime for your productivity</div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex items-center gap-6 text-white group hover:bg-white/10 transition-all">
                            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Wifi className="w-6 h-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-xl">Starlink Internet</div>
                                <div className="text-sm text-gray-400">High-speed global connectivity</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 48] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-primary"
                    />
                </div>
            </motion.div>
        </section>
    );
}
