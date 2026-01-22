'use client';

import { useState } from 'react';
import { pricingCategories } from '@/data/content';
import { Button } from '@/components/ui/button';
import { Check, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { BookingModal } from './BookingModal';

export function PricingSection() {
    const [activeCategory, setActiveCategory] = useState(pricingCategories[0].id);

    const activeData = pricingCategories.find(c => c.id === activeCategory) || pricingCategories[0];

    return (
        <section id="spaces" className="py-24 relative overflow-hidden bg-muted/30">
            <div className="container mx-auto px-4 z-10 relative">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Flexible Plans for Everyone</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Whether you need a desk for a day or a private office for your team.
                    </p>
                    <p className="mt-4 text-xs font-bold tracking-widest text-destructive uppercase bg-destructive/10 inline-block px-3 py-1 rounded">
                        Note: All prices are VAT Exclusive
                    </p>
                </div>

                {/* Categories Navigation */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {pricingCategories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={cn(
                                "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border",
                                activeCategory === cat.id
                                    ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                                    : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
                            )}
                        >
                            {cat.title}
                        </button>
                    ))}
                </div>

                {/* Active Category Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid lg:grid-cols-12 gap-10"
                    >
                        {/* Image Side */}
                        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src={activeData.image}
                                    alt={activeData.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                    <h3 className="text-white text-2xl font-bold">{activeData.title}</h3>
                                </div>
                            </div>
                            <div className="p-6 bg-card rounded-3xl border shadow-sm">
                                <h4 className="font-bold text-lg mb-2">About this space</h4>
                                <p className="text-muted-foreground">{activeData.description}</p>
                            </div>
                        </div>

                        {/* Plans Grid */}
                        <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
                            {activeData.plans.map((plan: any, index: number) => (
                                <div
                                    key={index}
                                    className={cn(
                                        "group relative flex flex-col p-6 rounded-3xl border transition-all duration-300",
                                        plan.highlight
                                            ? "bg-primary text-primary-foreground shadow-xl ring-1 ring-primary/20"
                                            : "bg-background hover:shadow-lg hover:border-primary/20"
                                    )}
                                >
                                    {plan.highlight && (
                                        <div className="absolute top-4 right-4 bg-white/20 text-white text-xs font-bold px-2 py-1 rounded">
                                            {plan.badge}
                                        </div>
                                    )}

                                    <div className="mb-6">
                                        <h3 className={cn("text-lg font-bold mb-1", plan.highlight ? "text-primary-foreground" : "text-foreground")}>{plan.name}</h3>
                                        <div className="flex items-baseline gap-1">
                                            <span className={cn("text-2xl font-extrabold", plan.highlight ? "text-primary-foreground" : "text-foreground")}>{plan.price}</span>
                                            {plan.schedule && (
                                                <span className={cn("text-xs font-medium block mt-1", plan.highlight ? "text-primary-foreground/70" : "text-muted-foreground")}>
                                                    {plan.schedule}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <ul className="space-y-3 mb-8 flex-1">
                                        {plan.details.map((feature: string, i: number) => (
                                            <li key={i} className={cn("flex items-start gap-2 text-sm", plan.highlight ? "text-primary-foreground/90" : "text-muted-foreground")}>
                                                <Check className={cn("w-4 h-4 shrink-0 mt-0.5", plan.highlight ? "text-white" : "text-primary")} />
                                                <span className="text-xs">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <BookingModal defaultPlan={plan.name}>
                                        <Button
                                            variant={plan.highlight ? "secondary" : "outline"}
                                            className={cn("w-full", plan.highlight && "text-primary font-bold hover:bg-white/90")}
                                        >
                                            Book Now
                                        </Button>
                                    </BookingModal>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
