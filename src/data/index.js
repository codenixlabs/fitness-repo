// Training programs data
export const programs = [
  {
    id: 1,
    title: 'Strength Training',
    subtitle: 'Build Raw Power',
    description: 'Heavy lifts, progressive overload, and muscle-building fundamentals. Transform your physique.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    icon: 'strength',
    color: 'neon',
    duration: '45-60 min',
    level: 'All Levels',
  },
  {
    id: 2,
    title: 'Cardio Burn',
    subtitle: 'Torch Calories',
    description: 'High-intensity cardio sessions designed to boost endurance and burn maximum calories.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80',
    icon: 'cardio',
    color: 'electric',
    duration: '30-45 min',
    level: 'Intermediate',
  },
  {
    id: 3,
    title: 'Personal Training',
    subtitle: '1-on-1 Coaching',
    description: 'Customized programs with dedicated trainers. Your goals, your pace, your results.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    icon: 'personal',
    color: 'hot-red',
    duration: 'Flexible',
    level: 'All Levels',
  },
  {
    id: 4,
    title: 'HIIT / Functional',
    subtitle: 'Maximum Impact',
    description: 'Explosive workouts combining strength and cardio for complete athletic performance.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&q=80',
    icon: 'hiit',
    color: 'hot-purple',
    duration: '30-40 min',
    level: 'Advanced',
  },
]

// Trainers data
export const trainers = [
  {
    id: 1,
    name: 'Marcus Chen',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting & Bodybuilding',
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
    certifications: ['NSCA-CSCS', 'USAW'],
    quote: 'Discipline is the bridge between goals and accomplishment.',
  },
  {
    id: 2,
    name: 'Sarah Rodriguez',
    role: 'HIIT Specialist',
    specialty: 'Functional Training & Conditioning',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    certifications: ['ACE-CPT', 'CrossFit L3'],
    quote: 'Push your limits. They exist only in your mind.',
  },
  {
    id: 3,
    name: 'James Williams',
    role: 'Athletic Performance',
    specialty: 'Sports Conditioning',
    experience: '10 years',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    certifications: ['NASM-PES', 'FMS'],
    quote: 'Champions train when others rest.',
  },
  {
    id: 4,
    name: 'Emma Thompson',
    role: 'Yoga & Mobility',
    specialty: 'Recovery & Flexibility',
    experience: '9 years',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    certifications: ['RYT-500', 'FRC'],
    quote: 'Flexibility is the key to stability.',
  },
]

// Why choose us features
export const features = [
  {
    id: 1,
    title: 'Elite Trainers',
    description: 'Certified professionals with proven track records in transforming lives.',
    icon: 'trainer',
    stat: '15+',
    statLabel: 'Expert Coaches',
  },
  {
    id: 2,
    title: 'Modern Equipment',
    description: 'State-of-the-art machines and free weights from premium brands.',
    icon: 'equipment',
    stat: '200+',
    statLabel: 'Machines',
  },
  {
    id: 3,
    title: 'Results Driven',
    description: 'Data-backed programs designed for measurable, lasting results.',
    icon: 'results',
    stat: '95%',
    statLabel: 'Success Rate',
  },
  {
    id: 4,
    title: '24/7 Access',
    description: 'Train on your schedule. Our doors are always open for you.',
    icon: 'access',
    stat: '24/7',
    statLabel: 'Open Hours',
  },
]

// Gallery images
export const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    alt: 'Weight training area',
    category: 'Training Floor',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
    alt: 'Cardio zone',
    category: 'Cardio Zone',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
    alt: 'Group training session',
    category: 'Group Classes',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
    alt: 'Free weights section',
    category: 'Free Weights',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80',
    alt: 'Boxing area',
    category: 'Boxing Ring',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
    alt: 'CrossFit zone',
    category: 'CrossFit Zone',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1571388208497-71bedc66e932?w=800&q=80',
    alt: 'Personal training',
    category: 'PT Sessions',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    alt: 'Gym overview',
    category: 'Overview',
  },
]

// Stats data
export const stats = [
  { id: 1, value: 5000, suffix: '+', label: 'Active Members' },
  { id: 2, value: 15, suffix: '+', label: 'Expert Trainers' },
  { id: 3, value: 50000, suffix: '+', label: 'Sessions Monthly' },
  { id: 4, value: 8, suffix: '', label: 'Years Strong' },
]

// Contact/Visit info
export const contactInfo = {
  address: {
    street: '420 Iron Street',
    area: 'Downtown Fitness District',
    city: 'Los Angeles, CA 90015',
    country: 'United States',
  },
  phone: '+1 (323) 555-PUMP',
  email: 'train@pulsefitness.com',
  hours: [
    { days: 'Monday - Friday', time: '5:00 AM - 11:00 PM' },
    { days: 'Saturday', time: '6:00 AM - 10:00 PM' },
    { days: 'Sunday', time: '7:00 AM - 9:00 PM' },
  ],
  social: {
    instagram: '@pulsefitness',
    twitter: '@pulsefitness',
    youtube: 'PulseFitnessOfficial',
    tiktok: '@pulsefitness',
  },
}

// Navigation links
export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]
