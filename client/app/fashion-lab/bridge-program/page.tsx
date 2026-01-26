'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MoveLeft, CheckCircle2, BookOpen, Clock, Globe, ArrowRight, Upload } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function BridgeProgramPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans">
            {/* Nav */}
            <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-black/80 backdrop-blur-md border-b border-white/10">
                <Link href="/fashion-lab" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <MoveLeft className="w-4 h-4" />
                    <span className="text-sm font-medium">Back to Fashion Lab</span>
                </Link>
                <span className="font-bold text-lg hidden md:block">The Bridge Program</span>
                <Button variant="outline" className="rounded-full border-white/20 hover:bg-white/10 text-white" onClick={() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })}>
                    Apply Now
                </Button>
            </nav>

            {/* Hero */}
            <section className="relative pt-40 pb-20 px-4 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full -z-10" />

                <span className="inline-block py-1 px-3 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold tracking-widest uppercase mb-6">
                    6-Week Intensive Certification
                </span>
                <h1 className="text-5xl md:text-7xl font-black mb-6 max-w-4xl mx-auto leading-tight">
                    Become a Certified <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Fashion Professional.</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Equipping aspiring creatives with in-demand management skills, foundational knowledge, and certification to launch a successful career in the African fashion industry.
                </p>

                <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-300">
                    <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-purple-500" />
                        <span>6 Weeks Duration</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-purple-500" />
                        <span>Hybrid (Online + Physical)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-purple-500" />
                        <span>Professional Certification</span>
                    </div>
                </div>
            </section>

            {/* The Problem / Solution */}
            <section className="py-20 bg-white/5 border-y border-white/10">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Why The Bridge Program?</h2>
                        <div className="space-y-6 text-gray-400">
                            <p>
                                Traditional fashion school curricula often fall short, and international university placements have become increasingly scarce with tuition fees soaring above £9,000 per year.
                            </p>
                            <p>
                                Students seeking higher education in fashion face significant challenges in finding viable career pathways. Meanwhile, there is a growing demand for management skills tailored to Africa's fashion and creative industry.
                            </p>
                            <div className="p-6 bg-purple-500/10 border border-purple-500/20 rounded-2xl">
                                <h3 className="text-white font-bold mb-2">Our Solution</h3>
                                <p className="text-sm">
                                    An intensive program designed to bridge this gap, offering a practical, industry-relevant curriculum that gets you job-ready in just 6 weeks.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                        <Image src="/landing.jpg" alt="Students learning" fill className="object-cover" />
                    </div>
                </div>
            </section>

            {/* Tracks */}
            <section className="py-20 container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Available Tracks</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <TrackCard title="Apparel Production Management" desc="Master the technical and operational side of fashion manufacturing." />
                    <TrackCard title="Apparel Retail & Merchandising" desc="Learn the art of selling, inventory management, and buying strategies." />
                    <TrackCard title="Fashion Business Management" desc="Understand the business of fashion, from finance to operations." />
                    <TrackCard title="Fashion Business Intelligence" desc="Data-driven decision making and trend forecasting for the modern industry." />
                </div>
            </section>

            {/* Application Form */}
            <section id="apply" className="py-20 bg-white text-black">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black mb-4">Apply Now</h2>
                        <p className="text-gray-600">Please fill out the form below with accurate information. <br />Incomplete applications will not be processed.</p>
                    </div>

                    <ApplicationForm />
                </div>
            </section>
        </main>
    );
}

function TrackCard({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-gray-400 text-sm">{desc}</p>
        </div>
    )
}

function ApplicationForm() {
    return (
        <form className="space-y-8 bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-200 shadow-xl">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="Enter your first name" required className="bg-white border-gray-300" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Enter your last name" required className="bg-white border-gray-300" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="name@example.com" required className="bg-white border-gray-300" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">WhatsApp Number *</Label>
                    <Input id="phone" placeholder="+234..." required className="bg-white border-gray-300" />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="address">Full Address (State & Country) *</Label>
                <Input id="address" placeholder="e.g. Yaba, Lagos, Nigeria" required className="bg-white border-gray-300" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth *</Label>
                    <Input id="dob" type="date" required className="bg-white border-gray-300" />
                </div>
                <div className="space-y-2">
                    <Label>Gender *</Label>
                    <Select>
                        <SelectTrigger className="bg-white border-gray-300">
                            <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="prefer-not-say">Prefer not to say</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label>Current Status *</Label>
                <Select>
                    <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select current status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="self-employed">Self-employed</SelectItem>
                        <SelectItem value="employed">Employed</SelectItem>
                        <SelectItem value="business-owner">I run a fashion business</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label>Highest Level of Education Completed *</Label>
                <Select>
                    <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select education level" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="o-level">O-Level</SelectItem>
                        <SelectItem value="ond">National Diploma (ND)</SelectItem>
                        <SelectItem value="hnd">Higher National Diploma (HND)</SelectItem>
                        <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="post-grad">Post Graduate Diploma</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="dept">Department</Label>
                    <Input id="dept" placeholder="e.g. Arts" className="bg-white border-gray-300" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="matric">Matric No. (If Student)</Label>
                    <Input id="matric" placeholder="Optional" className="bg-white border-gray-300" />
                </div>
            </div>

            <div className="space-y-2">
                <Label>Which course are you interested in? *</Label>
                <Select>
                    <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="production">Apparel Production Management</SelectItem>
                        <SelectItem value="retail">Apparel Retail & Merchandising</SelectItem>
                        <SelectItem value="business">Fashion Business Management</SelectItem>
                        <SelectItem value="intelligence">Fashion Business Intelligence</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label>Are you available for hybrid learning (Online + Physical)? *</Label>
                <Select>
                    <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Confirm availability" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="yes">Yes, I'm available for both.</SelectItem>
                        <SelectItem value="no">No, I can only attend remotely.</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-200">
                <h3 className="font-bold text-lg">Short Essays</h3>
                <div className="space-y-2">
                    <Label htmlFor="why">Why do you want to join the Bridge Program? (Max 150 words) *</Label>
                    <Textarea id="why" className="bg-white border-gray-300 min-h-[100px]" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="expectations">What are your expectations from this program? (Max 150 words) *</Label>
                    <Textarea id="expectations" className="bg-white border-gray-300 min-h-[100px]" required />
                </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-200">
                <h3 className="font-bold text-lg">Document Uploads</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Professional Headshot *</Label>
                        <Input type="file" accept="image/*" className="bg-white border-gray-300 cursor-pointer" required />
                    </div>
                    <div className="space-y-2">
                        <Label>Resume / CV *</Label>
                        <Input type="file" accept=".pdf,.doc,.docx" className="bg-white border-gray-300 cursor-pointer" required />
                    </div>
                    <div className="space-y-2">
                        <Label>Certificates (Minimum O-Level) *</Label>
                        <Input type="file" accept=".pdf,.jpg,.png" className="bg-white border-gray-300 cursor-pointer" required />
                    </div>
                    <div className="space-y-2">
                        <Label>Portfolio (Optional)</Label>
                        <Input type="file" accept=".pdf" className="bg-white border-gray-300 cursor-pointer" />
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <p>
                    <strong>Next Steps:</strong> After submitting, you will be required to make payment, take an aptitude test, and upload a 3-minute video to Instagram tagging @ObsidianAdvisoryAfrica.
                </p>
            </div>

            <Button type="submit" size="lg" className="w-full h-14 text-lg bg-black hover:bg-black/90 text-white rounded-full">
                Submit Application
            </Button>
        </form>
    )
}
