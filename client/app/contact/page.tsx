
'use client';

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocationSection } from "@/components/sections/LocationSection";
import { BookingModal } from "@/components/sections/BookingModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteMetadata } from "@/data/content";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />

            <section className="pt-32 pb-24 container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-8">Get in Touch</h1>
                        <p className="text-xl text-muted-foreground mb-12">
                            Have questions or want to host an event? We'd love to hear from you.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Email Us</h3>
                                    <a href={`mailto:${siteMetadata.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                                        {siteMetadata.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Call Us</h3>
                                    <a href={`tel:${siteMetadata.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                                        {siteMetadata.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Visit Us</h3>
                                    <p className="text-muted-foreground">
                                        {siteMetadata.address}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-8 bg-muted/30 rounded-3xl border border-border">
                            <h3 className="text-xl font-bold mb-2">Ready to join?</h3>
                            <p className="text-muted-foreground mb-6">Book a tour today and see why people love working here.</p>
                            <BookingModal />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card p-8 md:p-12 rounded-3xl border shadow-sm">
                        <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">First name</label>
                                    <Input placeholder="Jane" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Last name</label>
                                    <Input placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <Input type="email" placeholder="jane@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Message</label>
                                <Textarea placeholder="How can we help you?" className="min-h-[150px]" />
                            </div>
                            <Button className="w-full text-lg h-12">Send Message</Button>
                        </form>
                    </div>

                </div>
            </section>

            <LocationSection />
            <Footer />
        </main>
    );
}
