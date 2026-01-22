
'use client';

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

// Placeholder images - in a real app these would be real assets
const galleryImages = [
    { src: "/landing.jpg", alt: "Main Workspace", span: "col-span-1 md:col-span-2 row-span-2" },
    { src: "/landing.jpg", alt: "Private Office", span: "col-span-1" },
    { src: "/landing.jpg", alt: "Meeting Room", span: "col-span-1" },
    { src: "/landing.jpg", alt: "Coffee Bar", span: "col-span-1 md:col-span-2" },
    { src: "/landing.jpg", alt: "Outdoor Terrace", span: "col-span-1" },
    { src: "/landing.jpg", alt: "Fashion Lab", span: "col-span-1" },
];

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />

            <section className="pt-32 pb-16 container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Space</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        A visual tour of where the magic happens. Designed for productivity, built for community.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                    {galleryImages.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative rounded-2xl overflow-hidden group ${img.span}`}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">{img.alt}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
