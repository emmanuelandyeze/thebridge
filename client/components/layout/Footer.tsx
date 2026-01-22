import Link from 'next/link';
import Image from 'next/image';
import { siteMetadata } from '@/data/content';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-background/20 pb-12">
                    <div className="col-span-1 md:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/brand-logo.jpg"
                                alt="Bridge by Obsidian"
                                width={140}
                                height={40}
                                className="object-contain h-10 w-auto brightness-0 invert"
                            />
                        </Link>
                        <p className="text-background/60 text-sm leading-relaxed max-w-xs">
                            {siteMetadata.description}
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a href={siteMetadata.socials.instagram} className="hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href={siteMetadata.socials.twitter} className="hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href={siteMetadata.socials.linkedin} className="hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Spaces</h4>
                        <ul className="space-y-3 text-sm text-background/60">
                            <li><Link href="#spaces" className="hover:text-accent transition-colors">Daily Pases</Link></li>
                            <li><Link href="#spaces" className="hover:text-accent transition-colors">Monthly Memberships</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Private Offices</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Meeting Rooms</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Amenities</h4>
                        <ul className="space-y-3 text-sm text-background/60">
                            <li><Link href="#amenities" className="hover:text-accent transition-colors">Starlink Internet</Link></li>
                            <li><Link href="#amenities" className="hover:text-accent transition-colors">Fashion Lab</Link></li>
                            <li><Link href="#amenities" className="hover:text-accent transition-colors">Podcast Studio</Link></li>
                            <li><Link href="#amenities" className="hover:text-accent transition-colors">Event Space</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-background/60">
                            <li>{siteMetadata.address}</li>
                            <li><a href={`mailto:${siteMetadata.email}`} className="hover:text-accent transition-colors">{siteMetadata.email}</a></li>
                            <li><a href={`tel:${siteMetadata.phone}`} className="hover:text-accent transition-colors">{siteMetadata.phone}</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-background/40 gap-4">
                    <p>&copy; {new Date().getFullYear()} Bridge by Obsidian. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-background transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-background transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
