'use client';

import { Button } from "@/components/ui/button";
import { MoveLeft, Scissors, Briefcase, Users2, Calendar, Lightbulb, GraduationCap, ArrowRight, Instagram, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function FashionLabPage() {
    const [openModal, setOpenModal] = useState<"hiring" | "work" | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <main className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans">
            <InquiryModal
                isOpen={!!openModal}
                onClose={() => setOpenModal(null)}
                type={openModal}
            />
            {/* Custom Navigation */}
            <nav className={`fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${isScrolled ? 'bg-black/90 border-b border-white/10 py-4' : 'bg-gradient-to-b from-black/80 to-transparent py-6'}`}>
                <Link href="/" className="group inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                    <MoveLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    <span className="text-sm font-medium">Back to Main</span>
                </Link>
                <div className="hidden md:flex gap-1 text-sm font-medium text-white/50 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
                    <NavButton target="the-lab">The Lab</NavButton>
                    <NavButton target="academy">Academy</NavButton>
                    <NavButton target="bridge-program">The Bridge</NavButton>
                    <NavButton target="events">Events</NavButton>
                    <NavButton target="agency">Agency</NavButton>
                </div>
                <Button className="rounded-full bg-white text-black hover:bg-gray-200 font-semibold px-6">
                    Join Waitlist
                </Button>
            </nav>

            {/* Cinematic Hero */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/landing.jpg"
                        alt="Fashion Lab Runway"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                </div>

                <div className="container relative z-10 px-4 text-center mt-20 mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9]">
                            THE FASHION <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 animate-gradient bg-300%">LAB.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-xl mx-auto font-light leading-relaxed mb-10 tracking-wide">
                            The ecosystem for the next generation of African fashion moguls.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Button size="lg" className="h-14 px-10 rounded-full text-lg bg-white text-black hover:bg-gray-200 transition-all hover:scale-105">
                                Explore The Space
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Manifesto Section (Replaced Introduction Grid) */}
            <section className="py-32 bg-black border-b border-white/10">
                <div className="container px-4 max-w-5xl mx-auto text-center">
                    <span className="text-purple-500 font-mono text-sm tracking-widest uppercase mb-6 block">Our Manifesto</span>
                    <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                        "Bridging the gap between <span className="text-gray-500 italic font-serif">raw talent</span> and <span className="text-white italic font-serif">global success</span>."
                    </h2>
                    <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
                        The Bridge by Obsidian is Nigeria's premier fashion hub. We don't just provide space; we provide the
                        industrial machinery, the masterclass education, and the industry connections you need to scale your brand from a sketchbook to the runway.
                    </p>
                </div>
            </section>

            {/* The Lab - Bento Grid Layout */}
            <section id="the-lab" className="py-32 bg-black relative">
                <div className="container px-4 mx-auto">
                    <div className="flex justify-between items-end mb-16 px-2">
                        <div>
                            <h2 className="text-5xl md:text-7xl font-bold mb-2">The Lab</h2>
                            <p className="text-gray-400 text-lg">Industrial-grade infrastructure for your craft.</p>
                        </div>
                        <Button className="rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg w-full md:w-auto">
                            View Equipment List
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
                        {/* Large Main Feature */}
                        <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group bg-gray-900 border border-white/5">
                            <Image src="/landing.jpg" alt="Industrial Machines" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-8 flex flex-col justify-end">
                                <h3 className="text-3xl font-bold mb-2">Industrial Department</h3>
                                <p className="text-gray-300 max-w-md">Access to high-speed industrial sewing machines, overlockers, and buttonhole machines.</p>
                            </div>
                        </div>

                        {/* Top Right */}
                        <div className="relative rounded-3xl overflow-hidden group bg-gray-900 border border-white/5 min-h-[250px]">
                            <Image src="/landing.jpg" alt="Pattern Cutting" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors p-6 flex flex-col justify-end">
                                <h3 className="text-xl font-bold mb-1">Pattern Drafting</h3>
                                <p className="text-sm text-gray-300">Large format cork tables & dress forms.</p>
                            </div>
                        </div>

                        {/* Bottom Right */}
                        <div className="relative rounded-3xl overflow-hidden group bg-gray-900 border border-white/5 min-h-[250px]">
                            <Image src="/landing.jpg" alt="Photo Studio" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors p-6 flex flex-col justify-end">
                                <h3 className="text-xl font-bold mb-1">The Studio</h3>
                                <p className="text-sm text-gray-300">Photography space with seamless backdrops.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Academy - Dark Card List */}
            <section id="academy" className="py-20 md:py-32 bg-gray-950">
                <div className="container px-4 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                        <div className="md:sticky md:top-32 h-fit mb-12 md:mb-0">
                            <span className="text-purple-500 font-mono text-sm tracking-widest uppercase mb-4 block">The Academy</span>
                            <h2 className="text-3xl md:text-6xl font-bold mb-6">Master the Business of Fashion.</h2>
                            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-md">
                                From couture finishing to digital fashion, our curriculum is designed by industry veterans to make you market-ready.
                            </p>
                            <Button className="rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg w-full md:w-auto">
                                View Full Curriculum
                            </Button>
                        </div>

                        <div className="space-y-8 md:space-y-4">
                            <AcademyCard
                                number="01"
                                title="Pattern Making Masterclass"
                                desc="Advanced techniques in pattern drafting and manipulation for complex garments."
                                tags={["Intermediate", "4 Weeks"]}
                            />
                            <AcademyCard
                                number="02"
                                title="Fashion Business 101"
                                desc="Understanding pricing, sourcing, and building a sustainable fashion brand in Nigeria."
                                tags={["Beginner", "2 Days"]}
                            />
                            <AcademyCard
                                number="03"
                                title="Digital Fashion & CLO3D"
                                desc="Step into the future. Learn 3D garment visualization and digital prototyping."
                                tags={["All Levels", "3 Days"]}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* The Bridge Program - High Impact Section */}
            <section id="bridge-program" className="py-20 md:py-32 bg-black relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/10 blur-[100px] md:blur-[150px] rounded-full -z-0" />
                <div className="container px-4 mx-auto relative z-10">
                    <div className="bg-white/5 border border-white/10 rounded-3xl md:rounded-[3rem] p-6 md:p-16 flex flex-col md:flex-row items-center gap-10 md:gap-12">
                        <div className="flex-1 text-center md:text-left">
                            <span className="text-purple-500 font-mono text-sm tracking-widest uppercase mb-4 block">Flagship Initiative</span>
                            <h2 className="text-3xl md:text-6xl font-bold mb-6 leading-tight">The Bridge <br className="hidden md:block" />Program.</h2>
                            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-lg mx-auto md:mx-0">
                                An intensive certification program designed to equip the next generation of fashion founders with management skills and industry connections.
                            </p>
                            <Link href="/fashion-lab/bridge-program">
                                <Button size="lg" className="rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg group w-full md:w-auto">
                                    Learn More & Apply
                                    <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                        <div className="flex-1 relative w-full aspect-[4/3] md:aspect-auto md:h-[400px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="/landing.jpg" alt="The Bridge Program" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Events - Horizontal Scroll / distinct feel */}
            <section id="events" className="py-32 bg-black border-t border-white/10">
                <div className="container px-4 mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <h2 className="text-5xl md:text-7xl font-bold">Events</h2>
                        <Link href="#" className="text-white hover:text-purple-400 transition-colors flex items-center gap-2 mt-4 md:mt-0">
                            See all events <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1 bg-gradient-to-br from-purple-900/20 to-black border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="w-12 h-12 text-white" />
                            </div>
                            <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 inline-block">FEATURED</span>
                            <h3 className="text-3xl md:text-4xl font-bold mb-4">Lagos Fashion Tech Week Mixer</h3>
                            <p className="text-gray-400 max-w-md mb-8">Join 200+ designers, investors, and tech founders tailored for the fashion industry. Networking, panels, and cocktails.</p>

                            <div className="flex items-center gap-4 text-sm font-mono text-gray-500">
                                <span>12 OCT 2026</span>
                                <span>•</span>
                                <span>6:00 PM</span>
                            </div>
                        </div>

                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-center">
                                <span className="text-gray-500 text-sm font-mono mb-2">15 OCT</span>
                                <h4 className="text-xl font-bold">Sourcing Fabric in Yaba</h4>
                            </div>
                            <div className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-center">
                                <span className="text-gray-500 text-sm font-mono mb-2">22 OCT</span>
                                <h4 className="text-xl font-bold">Portfolio Review Session</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Agency - Bold Call to Action */}
            <section id="agency" className="min-h-[60vh] flex flex-col justify-center items-center mx-auto bg-white text-black py-20 px-4 text-center">
                <div className="container px-4 w-full text-center">
                    <div className="flex justify-center"><Briefcase className="w-16 h-16 mb-8 text-black" /></div>
                    <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">THE JOB CENTER.</h2>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mb-12 mx-auto">
                        We bridge the gap. Verified talent for brands. High-paying gigs for designers.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg mx-auto">
                        <button
                            onClick={() => setOpenModal("hiring")}
                            className="flex-1 py-6 px-8 rounded-full border-2 border-black hover:bg-black hover:text-white transition-all text-lg font-bold flex justify-between items-center group">
                            <span>I'm Hiring</span>
                            <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                        </button>
                        <button
                            onClick={() => setOpenModal("work")}
                            className="flex-1 py-6 px-8 rounded-full border-2 border-black hover:bg-black hover:text-white transition-all text-lg font-bold flex justify-between items-center group">
                            <span>I Need Work</span>
                            <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-black border-t border-white/10 text-center text-gray-500 text-sm">
                <div className="container px-4 text-center mx-auto">
                    <div className="flex justify-center gap-6 mb-8">
                        <Instagram className="w-5 h-5 text-white hover:text-purple-400 cursor-pointer" />
                        <Mail className="w-5 h-5 text-white hover:text-purple-400 cursor-pointer" />
                    </div>
                    <p>© {new Date().getFullYear()} Bridge by Obsidian.</p>
                </div>
            </footer>
        </main>
    );
}

// Components

function NavButton({ children, target }: { children: React.ReactNode, target: string }) {
    return (
        <button
            onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2 hover:bg-white/10 rounded-full transition-all hover:text-white"
        >
            {children}
        </button>
    );
}

function AcademyCard({ number, title, desc, tags }: { number: string, title: string, desc: string, tags: string[] }) {
    return (
        <div className="group border-b border-white/10 pb-8 hover:pl-4 transition-all cursor-pointer">
            <span className="text-gray-600 font-mono text-sm mb-2 block md:hidden">{number}</span>
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold group-hover:text-purple-400 transition-colors">{title}</h3>
                <ArrowUpRight className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
            </div>
            <p className="text-gray-400 mb-4 max-w-md">{desc}</p>
            <div className="flex gap-2">
                {tags.map((tag) => (
                    <span key={tag} className="border border-white/10 px-3 py-1 rounded-full text-xs text-gray-500 uppercase tracking-wider">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    )
}

function InquiryModal({ isOpen, onClose, type }: { isOpen: boolean, onClose: () => void, type: "hiring" | "work" | null }) {
    if (!type) return null;

    const isHiring = type === "hiring";
    const title = isHiring ? "Hire Top Fashion Talent" : "Join The Talent Pool";
    const description = isHiring
        ? "Tell us about your brand and what you're looking for. We'll match you with verified professionals."
        : "Apply to join our network of designers, pattern makers, and stylists.";

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] bg-background text-foreground animate-in fade-in zoom-in-95 duration-200">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        {description}
                    </DialogDescription>
                </DialogHeader>
                <form className="space-y-4 mt-4" onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll be in touch."); onClose(); }}>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Jane Doe" required />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="jane@example.com" required />
                    </div>
                    {isHiring && (
                        <div className="grid gap-2">
                            <Label htmlFor="company">Brand / Company Name</Label>
                            <Input id="company" placeholder="Fashion Brand Co." />
                        </div>
                    )}
                    <div className="grid gap-2">
                        <Label htmlFor="message">{isHiring ? "Role & Requirements" : "Your Expertise / Portfolio Link"}</Label>
                        <Textarea
                            id="message"
                            placeholder={isHiring ? "e.g. Looking for an experienced pattern maker for a bridal collection..." : "e.g. I specialize in streetwear. Link to portfolio: ..."}
                            className="min-h-[100px]"
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg rounded-full mt-2">
                        {isHiring ? "Submit Inquiry" : "Send Application"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
