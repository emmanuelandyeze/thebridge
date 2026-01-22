'use client';
import { amenities } from '@/data/content';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function FeaturesGrid() {
    return (
        <section id="amenities" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-3 block">Premium Amenities</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">excel</span></h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        We've curated every detail of our space to ensure you have the most productive and comfortable experience possible.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
                    {amenities.map((item, index) => {
                        // Bento Grid Logic: 
                        // Row 1: Span 2, Span 1 (Indices 0, 1)
                        // Row 2: Span 1, Span 2 (Indices 2, 3)
                        // Row 3: Span 1, Span 2 (Indices 4, 5)
                        const isWide = index === 0 || index === 3 || index === 5;

                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                key={item.title}
                                className={cn(
                                    "group p-8 rounded-[2rem] bg-secondary/30 hover:bg-secondary/50 border border-border/50 hover:border-primary/20 transition-all duration-500 relative overflow-hidden flex flex-col justify-between",
                                    isWide ? "md:col-span-2" : "md:col-span-1"
                                )}
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10 w-16 h-16 rounded-2xl bg-background shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <item.icon className="w-8 h-8 text-primary" />
                                </div>

                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{item.description}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
