import { LucideIcon, Wifi, Zap, Monitor, Mic, Coffee, Users, Calendar, MapPin } from 'lucide-react';

export const siteMetadata = {
  title: 'Bridge by Obsidian | Premium Coworking Space in Akoka, Yaba',
  description: 'Work, create, and grow in the heart of Yaba. Bridge by Obsidian offers refined coworking spaces, 24/7 power, and high-speed internet for freelancers and startups.',
  address: 'Akoka, Yaba, Lagos, Nigeria',
  phone: '+234 800 000 0000', // Placeholder
  email: 'hello@bridgebyobsidian.com', // Placeholder
  socials: {
    instagram: 'https://instagram.com/bridgebyobsidian',
    twitter: 'https://twitter.com/bridgebyobsidian',
    linkedin: 'https://linkedin.com/company/bridgebyobsidian',
  },
};

// Note: All prices listed are VAT EXCLUSIVE
export const pricingCategories = [
  {
    id: 'coworking',
    title: 'Coworking Passes',
    description: 'Flexible access to our premium workspace.',
    image: '/landing.jpg',
    plans: [
      {
        name: 'Daily Pass',
        price: '₦5,500',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
      {
        name: 'Weekly Pass',
        price: '₦25,000',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
      {
        name: '2 Days Bundle', // Inferred from "2 times"
        price: '₦10,000',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
      {
        name: '3 Days Bundle', // Inferred from "3 times"
        price: '₦15,000',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
    ],
  },
  {
    id: 'monthly',
    title: 'Monthly Memberships',
    description: 'Dedicated access for consistent work.',
    image: '/landing.jpg',
    plans: [
      {
        name: 'Monthly Hot Desk',
        price: '₦65,000',
        schedule: 'Monday - Friday',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
        highlight: true,
        badge: 'Popular',
      },
      {
        name: '2 Months Bundle', // Inferred from "2 times Monthly"
        price: '₦35,000', // Wait, 35k for 2 months? That's cheaper than 1 month. Maybe it means "2 days a week monthly"? Or "2 times access per month"? Or "Bi-monthly"? 
        // "2 times Monthly" price 35k. "3 times Monthly" price 45k. 
        // 65k is full month.
        // It likely means "2 Days per Week Monthly" or just "2 Accesses per Month" (too expensive).
        // Let's stick to the text provided by user "2 times Monthly".
        name: '2 Times Monthly',
        price: '₦35,000',
        schedule: 'Monday - Friday',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
      {
        name: '3 Times Monthly',
        price: '₦45,000',
        schedule: 'Monday - Friday',
        details: ['Access to workspace', 'Power supply', 'Unlimited internet', 'Social community', 'Exclusive events', 'Security', 'Conducive environment'],
      },
    ],
  },
  {
    id: 'private-offices',
    title: 'Private Offices',
    description: 'Fully furnished private spaces for your team.',
    image: '/landing.jpg',
    plans: [
      {
        name: 'Private Office (Hourly)',
        price: '₦5,000',
        details: ['Power supply', 'Security', 'Unlimited internet', 'Conducive environment', 'Access to social community', '4-man workstation'],
      },
      {
        name: 'Private Office (Daily)',
        price: '₦20,000',
        details: ['Power supply', 'Security', 'Unlimited internet', 'Conducive environment', 'Access to social community', '4-man workstation'],
      },
      {
        name: 'Private Office (Monthly)',
        price: '₦200,000',
        schedule: 'Monday - Friday',
        details: ['Power supply', 'Security', 'Unlimited internet', 'Conducive environment', 'Access to social community', '4-man workstation'],
      },
      {
        name: 'Quarterly (3 Months)',
        price: '₦600,000',
        schedule: 'Monday - Friday',
        details: ['1 Boardroom use/month', 'Dedicated private office for 2', 'Unlimited internet', 'Power supply', 'Access to social community', 'Official business address', 'Mail handling', 'Security', 'Conducive environment'],
      },
    ],
  },
  {
    id: 'training',
    title: 'Training Rooms',
    description: 'Equipped spaces for workshops and seminars.',
    image: '/landing.jpg',
    plans: [
      {
        name: '30 Seater (Hourly)',
        price: '₦20,000',
        details: ['Internet for 2 users', '10 mins setup time', 'Power supply'],
      },
      {
        name: '50 Seater (Hourly)',
        price: '₦30,000',
        details: ['Internet for 2 users', '10 mins setup time', 'Power supply'],
      },
      {
        name: '100 Seater (Hourly)',
        price: '₦50,000',
        details: ['Internet for 2 users', '10 mins setup time', 'Power supply'],
      },
    ],
  },
  {
    id: 'studio',
    title: 'Boardroom & Studio',
    description: 'Professional spaces for meetings and content creation.',
    image: '/landing.jpg',
    plans: [
      {
        name: 'Boardroom (Hourly)',
        price: '₦18,000',
        details: ['Space for 10-15 people', 'Internet for 2 users', '10 mins setup time', 'Power supply'],
      },
      {
        name: 'Audio Recording (Hourly)',
        price: '₦50,000',
        details: ['Pro Microphones', 'Studio Headphones', 'Audio Monitor & Mixer', 'Soundproof environment'],
      },
      {
        name: 'Editing Services (30 mins)',
        price: '₦30,000',
        details: ['Professional audio editing'],
      },
    ],
  },
];

export const amenities = [
  {
    icon: Wifi,
    title: 'Starlink Internet',
    description: 'Blazing fast, low-latency internet for uninterrupted work.',
  },
  {
    icon: Zap,
    title: '24/7 Power Supply',
    description: 'Reliable electricity with heavy-duty backup generators.',
  },
  {
    icon: Monitor,
    title: 'Fashion Lab',
    description: 'Dedicated space for fashion designers with sewing machines & mannequins.',
  },
  {
    icon: Mic,
    title: 'Podcast Studio',
    description: 'Acoustically treated room with pro-grade microphones and mixers.',
  },
  {
    icon: Coffee,
    title: 'Premium Coffee',
    description: 'Unlimited coffee and tea to keep you fueled throughout the day.',
  },
  {
    icon: Users,
    title: 'Community Events',
    description: 'Weekly networking mixers, workshops, and tech talks.',
  },
];

export const testimonials = [
  {
    name: 'Chinedu O.',
    role: 'Software Engineer',
    quote: "The internet here is actually fast, which is rare in Yaba. It's the only place I can reliably take client calls without worry.",
    avatar: '/images/avatars/avatar-1.jpg',
  },
  {
    name: 'Amara K.',
    role: 'Fashion Designer',
    quote: "I love the Fashion Lab! Having access to industrial machines saved my collection launch. The vibe is just right.",
    avatar: '/images/avatars/avatar-2.jpg',
  },
  {
    name: 'David B.',
    role: 'Startup Founder',
    quote: "We moved our small team here and productivity shot up. The meeting rooms are professional and the location is central.",
    avatar: '/images/avatars/avatar-3.jpg',
  },
];

export const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Spaces & Pricing', href: '/spaces' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];
