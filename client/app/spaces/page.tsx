
'use client';

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingSection } from "@/components/sections/PricingSection";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { motion } from "framer-motion";

export default function SpacesPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />

            <div className="pt-32 pb-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="container mx-auto px-4 text-center mb-10"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Plans & Pricing</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Flexible options for every stage of your journey.
                    </p>
                </motion.div>

                <PricingSection />
                <FeaturesGrid />
            </div>

            <Footer />
        </main>
    );
}
