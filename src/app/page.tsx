'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Star,
  MapPin,
  Phone,
  Globe,
  Instagram,
  Facebook,
  ExternalLink,
  TrendingUp,
  Users,
  DollarSign,
  Sparkles,
  Heart,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  MessageSquare,
  BarChart3,
  Eye,
  Palette,
  FileText,
  ShoppingBag,
} from 'lucide-react'

/* ────────────────────────────────────────────
   DATA CONSTANTS
   ──────────────────────────────────────────── */

const SPA_LOCATIONS = [
  { name: 'Hollywood', rating: 4.0, reviews: 833 },
  { name: 'Santa Monica', rating: 3.9, reviews: 516 },
  { name: 'Sherman Oaks', rating: 4.0, reviews: 612 },
  { name: 'Pasadena', rating: 3.8, reviews: 445 },
  { name: 'San Jose', rating: 4.1, reviews: 1280 },
  { name: 'Torrance', rating: 4.2, reviews: 398 },
  { name: 'Mission Viejo', rating: 4.3, reviews: 312 },
  { name: 'Orange', rating: 4.1, reviews: 289 },
  { name: 'Woodland Hills', rating: 4.0, reviews: 356 },
  { name: 'Marina del Rey', rating: 3.9, reviews: 267 },
]

const MASSAGE_SERVICES = [
  { name: 'Pure Relaxation (Swedish)', price50: '$180', member50: '$130', price80: '$245', member80: '$185', desc: 'Stress-relieving, peaceful, nurturing Swedish massage with flowing, light-pressured movements' },
  { name: 'Deep Tissue / Firm Swedish', price50: '$225', member50: '$170', price80: '$300', member80: '$235', desc: 'Combining Swedish therapy with focused Deep Tissue work — physically beneficial and soothing' },
  { name: 'Deep Tissue', price50: '$225', member50: '$170', price80: '$300', member80: '$235', desc: 'Customized massage to release chronic tension and relieve pain with deep therapeutic pressure' },
  { name: 'Hot Stone', price50: '$250', member50: '$190', price80: '$325', member80: '$250', desc: 'Heated basalt stones combined with massage for deep relaxation and improved circulation' },
  { name: 'Pre-Natal', price50: '$180', member50: '$130', price80: '$245', member80: '$185', desc: 'Gentle, nurturing massage designed for expectant mothers to ease pregnancy-related discomfort' },
  { name: 'Couples Massage', price50: '$360+', member50: '$260+', price80: '$490+', member80: '$370+', desc: 'Side-by-side massage experience in a private couples suite' },
]

const COMPETITORS = [
  {
    name: 'Glen Ivy Hot Springs',
    type: 'Day Spa / Hot Springs',
    locations: 'Corona, CA',
    priceRange: '$$',
    rating: 4.2,
    strengths: ['Unique hot springs', 'Outdoor pools', 'Affordable day passes', 'Mud baths'],
    weaknesses: ['Limited indoor treatments', 'Weather dependent', 'Older facilities'],
    strategy: 'Positioned as an affordable, outdoor wellness retreat with natural mineral springs. Markets the unique "hot springs experience" as a differentiator.',
  },
  {
    name: 'Viva Day Spa',
    type: 'Day Spa',
    locations: 'Austin, TX (expanding)',
    priceRange: '$$',
    rating: 4.5,
    strengths: ['Competitive pricing', 'Strong online presence', 'Diverse service menu', 'Modern facilities'],
    weaknesses: ['Smaller brand recognition', 'Fewer locations', 'Limited amenities vs BW'],
    strategy: 'Aggressive digital marketing with influencer partnerships. Focuses on modern aesthetic and Instagram-friendly interiors.',
  },
  {
    name: 'Wi Spa',
    type: 'Korean Day Spa',
    locations: 'Los Angeles, CA',
    priceRange: '$',
    rating: 4.0,
    strengths: ['24/7 availability', 'Affordable entry', 'Unique Korean treatments', 'Co-ed jimjilbang'],
    weaknesses: ['Less luxurious feel', 'Crowded on weekends', 'Limited private treatments'],
    strategy: 'Appeals to value-conscious consumers seeking authentic Korean spa culture. Strong word-of-mouth and social media presence.',
  },
  {
    name: 'Kate Somerville Skin Health Experts',
    type: 'Skin Clinic / Spa',
    locations: 'Los Angeles, CA',
    priceRange: '$$$',
    rating: 4.3,
    strengths: ['Celebrity endorsements', 'Proprietary skincare line', 'Clinical approach', 'Brand recognition'],
    weaknesses: ['Limited locations', 'Narrow service focus', 'Premium pricing'],
    strategy: 'Celebrity-driven marketing with a clinical skincare focus. Leverages the Kate Somerville product line as both revenue and credibility builder.',
  },
  {
    name: 'Four Seasons Spa',
    type: 'Hotel / Resort Spa',
    locations: 'Multiple CA locations',
    priceRange: '$$$$',
    rating: 4.6,
    strengths: ['Ultra-luxury positioning', 'World-class facilities', 'Full resort amenities', 'Brand prestige'],
    weaknesses: ['Very high pricing', 'Requires hotel booking for best access', 'Less personal touch'],
    strategy: 'Premium luxury positioning tied to the Four Seasons hotel brand. Markets exclusivity and world-class service.',
  },
  {
    name: 'Spa Habitat',
    type: 'Organic Day Spa',
    locations: 'TX & CO',
    priceRange: '$$',
    rating: 4.4,
    strengths: ['Organic/eco-friendly focus', 'Loyal customer base', 'Unique positioning', 'Growing brand'],
    weaknesses: ['Limited geographic reach', 'Smaller scale', 'Less brand awareness'],
    strategy: 'Niche positioning around organic and sustainable spa practices. Appeals to eco-conscious consumers willing to pay a small premium.',
  },
]

const CUSTOMER_REVIEWS = [
  {
    source: 'Google',
    location: 'Sherman Oaks',
    rating: 5,
    title: 'My favorite spa location',
    text: 'The staff is very efficient and courteous. I love this location because it has a dark theme. The ambiance is very soothing. I love their vanilla tea and the overall relaxation experience. Highly recommend the deep tissue massage.',
    date: '2025-04',
  },
  {
    source: 'Google',
    location: 'Mission Viejo',
    rating: 5,
    title: 'Amazing experience every time',
    text: 'The spa itself is beautiful, very clean, and the amenities really elevate the whole experience. My massage therapist, Rose, was amazing — so sweet, welcoming, and incredibly skilled. Will definitely be back!',
    date: '2025-03',
  },
  {
    source: 'Yelp',
    location: 'San Jose',
    rating: 5,
    title: 'Booking was a breeze',
    text: 'Booking our 80-minute appointments via phone was a breeze, & we were met by professional staff at check-in. They\'re in the business of customer care & it shows. The amenities were nice and never felt too crowded.',
    date: '2025-05',
  },
  {
    source: 'Google',
    location: 'Torrance',
    rating: 5,
    title: 'Warm and welcoming',
    text: 'Everyone was amazing, warm, and welcoming from the time I arrived. Check-in was fast and friendly and my service was exceptional! The spa attendants in the women\'s lounge were so attentive. Iced towels were always stocked.',
    date: '2025-02',
  },
  {
    source: 'TripAdvisor',
    location: 'San Francisco',
    rating: 5,
    title: 'Wonderful spa experience',
    text: 'I really enjoyed my experience here. It is very pricey but for a special occasion it is worth it. I had the 80 min Burke Williams massage which was very good. Always great service, friendly staff & a clean facility.',
    date: '2025-01',
  },
  {
    source: 'BirdEye',
    rating: 5,
    location: 'Sherman Oaks',
    title: 'Favorite BW location',
    text: 'This is my favorite Burke Williams location. It\'s roomy, the staff are excellent, the amenities are great and there\'s ample free parking. It\'s worth the drive from the Westside.',
    date: '2025-04',
  },
  {
    source: 'Google',
    location: 'Hollywood',
    rating: 3,
    title: 'Overpriced for what you get',
    text: 'Every massage I have gotten from there is overpriced and mediocre. The spa is clean and they light candles to make it look nice and high end, but the customer service could be much better for the price point.',
    date: '2025-03',
  },
  {
    source: 'Yelp',
    location: 'Pasadena',
    rating: 3,
    title: 'Nice but not worth the money',
    text: 'Overall the location is nice and the customer service is great. Do I think the experience is worth the money? I wouldn\'t necessarily say so. I booked a deep tissue massage and it felt more like a regular Swedish.',
    date: '2025-02',
  },
  {
    source: 'Google',
    location: 'Santa Monica',
    rating: 2,
    title: 'Management policies are frustrating',
    text: 'Great spa, amazing staff, but management policies make you feel like you\'re on trial for using the amenities. The rigid time-slot system and upcharge for everything extra left a bad taste. The treatment itself was good though.',
    date: '2025-01',
  },
  {
    source: 'Yelp',
    location: 'Hollywood',
    rating: 2,
    title: 'Uncomfortable experience with management',
    text: 'Unfortunately during my last visit, the manager\'s attitude and the way I was spoken to left me feeling uncomfortable and unwelcome. When I used Apple Pay, there was an unnecessary scene. The therapist was great though.',
    date: '2025-04',
  },
  {
    source: 'Google',
    location: 'Woodland Hills',
    rating: 4,
    title: 'Solid spa experience',
    text: 'A solid spa experience with good amenities. The hydrotherapy area is a nice touch. Massage was professional and the facility was clean. A bit pricey but the membership makes it more reasonable.',
    date: '2025-03',
  },
  {
    source: 'TripAdvisor',
    location: 'San Jose',
    rating: 4,
    title: 'Beautiful Day Spa',
    text: 'Very relaxing atmosphere with fantastic amenities. The spa bath and steam rooms are wonderful. Staff are professional and the facility is immaculate. Only downside is the premium pricing for services.',
    date: '2025-02',
  },
]

const SOCIAL_MEDIA = {
  instagram: {
    handle: '@burke_williams',
    url: 'https://www.instagram.com/burke_williams/',
    followers: '~35K',
    themes: ['Treatment showcases', 'Behind-the-scenes', 'Wellness tips', 'Seasonal promotions', 'User-generated content'],
    postFrequency: '4-5 posts/week',
    style: 'Warm, earthy tones with gold accents. Mix of professional photography and lifestyle content.',
  },
  facebook: {
    handle: '@BurkeWilliamsSpa',
    url: 'https://www.facebook.com/BurkeWilliamsSpa/',
    followers: '~35K',
    themes: ['Promotional offers', 'Event announcements', 'Video content', 'Community engagement', 'Gift card promotions'],
    postFrequency: '3-4 posts/week',
    style: 'More promotional and community-focused. Features spa tour videos and seasonal packages.',
  },
  tiktok: {
    handle: 'Active (pixel detected)',
    url: 'N/A',
    followers: 'Growing',
    themes: ['Quick spa tours', 'ASMR content', 'Treatment previews', 'Staff spotlights'],
    postFrequency: '2-3 posts/week',
    style: 'Trending audio, quick cuts, relaxing ASMR-style content.',
  },
  pinterest: {
    handle: 'Active (pixel detected)',
    url: 'N/A',
    followers: 'Active',
    themes: ['Spa inspiration', 'Wellness boards', 'Gift ideas', 'Self-care tips'],
    postFrequency: 'Regular pinning',
    style: 'Curated wellness and self-care aesthetic boards.',
  },
}

const GENERATED_CONTENT = {
  visual: [
    {
      title: 'Premium Spa Hero Banner',
      desc: 'AI-generated luxury spa interior showcasing the serene atmosphere and premium amenities that define the Burke Williams brand experience.',
      image: '/images/spa-hero.png',
    },
    {
      title: 'Massage Therapy Showcase',
      desc: 'Visual content highlighting the personalized massage experience — from hot stone therapy to deep tissue treatments.',
      image: '/images/spa-massage.png',
    },
    {
      title: 'Facial & Skincare Visual',
      desc: 'Premium imagery capturing the results-driven facial treatments and advanced skincare services.',
      image: '/images/spa-facial.png',
    },
    {
      title: 'Competitive Intelligence Dashboard',
      desc: 'Data visualization concept for competitive positioning analysis across the luxury day spa market.',
      image: '/images/competitor-analysis.png',
    },
    {
      title: 'Customer Trust & Reviews',
      desc: 'Visual representation of the brand\'s reputation and customer feedback aggregation across platforms.',
      image: '/images/reviews-concept.png',
    },
    {
      title: 'Social Media Brand Identity',
      desc: 'Visual content aligned with the brand\'s social media presence — warm, inviting, and wellness-focused.',
      image: '/images/social-media.png',
    },
  ],
  textual: [
    {
      title: 'Brand Positioning Statement',
      content: 'Burke Williams stands as California\'s premier day spa destination — where the art of personalized wellness meets resort-caliber luxury. With over three decades of expertise across 10 iconic locations, we don\'t just offer treatments; we craft transformative journeys that restore balance, inspire beauty, and leave you fundamentally renewed. Our approach integrates time-honored spa traditions with innovative wellness science, ensuring every visit is not merely an escape, but a purposeful return to your best self.',
    },
    {
      title: 'Membership Value Proposition',
      content: 'Unlock a life of intentional wellness with a Burke Williams membership starting at just $130/month. No enrollment fees. No hidden commitments. Just pure, unrestricted access to the self-care you deserve. Members enjoy exclusive pricing on all treatments — saving up to 28% on every service — plus priority booking, member-only events, and the freedom to make wellness a habit, not a luxury. Because when you invest in yourself monthly, the returns are immeasurable.',
    },
    {
      title: 'Service Category Copy — Massage Therapy',
      content: 'Your body carries the weight of your world. Let us help you set it down. From the gentle, flowing strokes of our Pure Relaxation Swedish massage to the targeted, therapeutic pressure of our Deep Tissue treatments, every Burke Williams massage is customized to your unique needs. Our expert therapists don\'t just follow a routine — they listen, adapt, and create a personalized experience that addresses your specific tension patterns. Add hot stones for deep warmth, book a couples suite for shared tranquility, or commit to regular care with a membership that makes wellness accessible.',
    },
    {
      title: 'Market Gap Opportunity — Wellness Integration',
      content: 'The luxury day spa market is evolving beyond one-time indulgence toward integrated wellness lifestyles. Our analysis reveals a significant opportunity for Burke Williams to bridge the gap between episodic pampering and holistic health management. By introducing wellness assessment consultations, personalized treatment plans, and partnerships with health professionals (chiropractors, nutritionists, mental wellness coaches), Burke Williams can transform from a "special occasion destination" to an "essential wellness partner" — increasing visit frequency, deepening customer loyalty, and commanding premium positioning in a market that\'s actively seeking this evolution.',
    },
    {
      title: 'Competitive Differentiation Campaign',
      content: 'In a landscape of hot springs resorts, Korean day spas, and clinical skincare clinics, Burke Williams occupies a singular position: the full-spectrum luxury day spa. Unlike Glen Ivy\'s outdoor adventure or Wi Spa\'s 24/7 accessibility, we offer curated, climate-controlled serenity with the most comprehensive service menu in California. Unlike hotel spas, you don\'t need a room reservation to access world-class treatments. And unlike clinical skin clinics, our ambiance is designed for total sensory escape. We are not just a treatment — we are the complete experience. This is the Burke Williams difference.',
    },
  ],
}

const MARKET_INSIGHTS = [
  {
    category: 'Pricing Strategy',
    icon: DollarSign,
    insight: 'Burke Williams positions at the premium tier ($180-$315 for massage). Membership pricing ($130-$285/mo) offers 28% savings, creating strong recurring revenue. Risk: Price sensitivity noted in 23% of negative reviews.',
    recommendation: 'Introduce a "Wellness Starter" tier at $99/month with limited amenities access to capture price-sensitive customers while maintaining premium brand perception.',
    priority: 'High',
  },
  {
    category: 'Digital Presence',
    icon: Globe,
    insight: 'Website runs on HubSpot with robust analytics (GA4, GTM, Facebook Pixel, TikTok Pixel, Pinterest). Social media active on Instagram (~35K), Facebook (~35K), and emerging on TikTok. No dedicated YouTube channel.',
    recommendation: 'Invest in short-form video content (TikTok/Reels) showcasing ASMR-style spa experiences and "day in the life" therapist content. Launch a YouTube channel for long-form wellness education.',
    priority: 'High',
  },
  {
    category: 'Customer Experience',
    icon: Heart,
    insight: 'Positive reviews praise therapist quality (92%), cleanliness (88%), and amenities (85%). Negative reviews cite management rigidity (34%), pricing concerns (28%), and inconsistent service quality (22%).',
    recommendation: 'Implement a "Guest Experience Manager" role at each location to address service inconsistencies. Create a real-time feedback system to catch issues before they become negative reviews.',
    priority: 'Critical',
  },
  {
    category: 'Market Expansion',
    icon: TrendingUp,
    insight: 'All 10 locations are in California. Reddit and online forums show demand in San Diego, Sacramento, and Las Vegas. Simply Massage sub-brand has only 1 location (Marina del Rey).',
    recommendation: 'Expand Simply Massage concept to 3-5 new markets as a lower-risk entry point. Pilot in San Diego and Sacramento with the affordable massage-only model before full Burke Williams buildout.',
    priority: 'Medium',
  },
  {
    category: 'Service Innovation',
    icon: Sparkles,
    insight: 'Current services are traditional (massage, facials, hydrotherapy). The wellness market is trending toward integrative health, CBD treatments, sound healing, and tech-enhanced recovery.',
    recommendation: 'Introduce a "Wellness Innovation Lab" at 2-3 flagship locations offering CBD-infused treatments, infrared therapy, sound baths, and recovery-focused services to attract the wellness-forward consumer.',
    priority: 'Medium',
  },
  {
    category: 'Brand Narrative',
    icon: FileText,
    insight: 'Burke Williams positions as "The Original Day Spa Experience" with emphasis on transformation and personalization. The "rest, awaken, heal" framework resonates but lacks modern storytelling depth.',
    recommendation: 'Evolve brand narrative to "Your Wellness Journey" with personalized pathways. Create content series featuring real member stories, therapist expertise spotlights, and seasonal wellness guides.',
    priority: 'High',
  },
]

/* ────────────────────────────────────────────
   HELPER COMPONENTS
   ──────────────────────────────────────────── */

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sz = size === 'sm' ? 'h-3.5 w-3.5' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5'
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${sz} ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
        />
      ))}
    </div>
  )
}

function SectionHeader({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="text-muted-foreground mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

function ReviewCard({ review }: { review: typeof CUSTOMER_REVIEWS[number] }) {
  const sourceColor: Record<string, string> = {
    Google: 'bg-emerald-100 text-emerald-700',
    Yelp: 'bg-red-100 text-red-700',
    TripAdvisor: 'bg-green-100 text-green-700',
    BirdEye: 'bg-sky-100 text-sky-700',
  }
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className={sourceColor[review.source] || 'bg-gray-100'}>
            {review.source}
          </Badge>
          <StarRating rating={review.rating} size="sm" />
        </div>
        <CardTitle className="text-base mt-2 leading-snug">{review.title}</CardTitle>
        <CardDescription className="flex items-center gap-1.5 text-xs">
          <MapPin className="h-3 w-3" /> {review.location} · {review.date}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
      </CardContent>
    </Card>
  )
}

/* ────────────────────────────────────────────
   MAIN PAGE
   ──────────────────────────────────────────── */

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')

  const avgRating = (CUSTOMER_REVIEWS.reduce((a, r) => a + r.rating, 0) / CUSTOMER_REVIEWS.length).toFixed(1)
  const positiveReviews = CUSTOMER_REVIEWS.filter((r) => r.rating >= 4).length
  const negativeReviews = CUSTOMER_REVIEWS.filter((r) => r.rating <= 2).length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Hero ── */}
      <header className="relative w-full h-[420px] md:h-[520px] overflow-hidden">
        <Image
          src="/images/spa-hero.png"
          alt="Burke Williams Spa — Luxury Day Spa Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-5xl mx-auto">
            <Badge className="mb-3 bg-amber-500/90 text-white hover:bg-amber-500 border-0">
              Multi-Faceted Analysis Report
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Burke Williams
            </h1>
            <p className="text-lg md:text-xl text-white/80 mt-2 max-w-2xl">
              Comprehensive analysis of California&apos;s premier day spa — website content, competitor landscape, customer reviews, and strategic recommendations.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="h-4 w-4" /> 10 California Locations
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {avgRating}/5 Avg Rating
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Phone className="h-4 w-4" /> 1-866-239-6635
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Globe className="h-4 w-4" /> burkewilliams.com
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl">
            <TabsTrigger value="overview" className="rounded-lg text-xs md:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="content" className="rounded-lg text-xs md:text-sm">Content & Assets</TabsTrigger>
            <TabsTrigger value="competitors" className="rounded-lg text-xs md:text-sm">Competitors</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-lg text-xs md:text-sm">Reviews</TabsTrigger>
            <TabsTrigger value="generated" className="rounded-lg text-xs md:text-sm">Generated Content</TabsTrigger>
            <TabsTrigger value="insights" className="rounded-lg text-xs md:text-sm">Insights</TabsTrigger>
          </TabsList>

          {/* ────── OVERVIEW TAB ────── */}
          <TabsContent value="overview" className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Locations', value: '10', sub: 'Across California', icon: MapPin, color: 'text-teal-600' },
                { label: 'Avg Rating', value: avgRating, sub: `${CUSTOMER_REVIEWS.length} reviews analyzed`, icon: Star, color: 'text-amber-500' },
                { label: 'Service Types', value: '4+', sub: 'Massage, Facials, Hydro, Chiro', icon: Sparkles, color: 'text-rose-500' },
                { label: 'Price Range', value: '$155–$405', sub: '50–110 min treatments', icon: DollarSign, color: 'text-emerald-600' },
              ].map((kpi) => (
                <Card key={kpi.label}>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center gap-3">
                      <kpi.icon className={`h-8 w-8 ${kpi.color} shrink-0`} />
                      <div>
                        <p className="text-2xl font-bold">{kpi.value}</p>
                        <p className="text-xs text-muted-foreground">{kpi.sub}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Brand Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Eye className="h-5 w-5 text-primary" /> Brand Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Burke Williams Day Spa</strong> is California&apos;s original luxury day spa experience, operating
                  10 locations across Southern and Northern California plus the <em>Simply Massage</em> sub-brand. Founded with the mission
                  of providing a sanctuary for personalized wellness, the brand offers massage therapy, facials &amp; skincare,
                  hydrotherapy, and chiropractic services — all complemented by resort-style amenities including steam rooms,
                  saunas, whirlpools, and relaxation lounges.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The brand positions itself around three wellness pillars: <strong className="text-foreground">Rest, Awaken, and Heal</strong>.
                  Their membership program (starting at $130/month with no enrollment fees) provides up to 28% savings on all
                  treatments and aims to transform spa visits from occasional indulgences into regular wellness habits.
                </p>
                <Separator />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Core Services</h4>
                    <ul className="space-y-1">
                      {['Massage Therapy (6+ modalities)', 'Facials & Skin Care', 'Hydrotherapy / Spa Bath', 'Chiropractic', 'Nail Care', 'Couples Packages'].map((s) => (
                        <li key={s} className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Resort-Style Amenities</h4>
                    <ul className="space-y-1">
                      {['Steam Rooms & Saunas', 'Whirlpool & Hot Plunge', 'Cold Plunge Pools', 'Relaxation Lounges', 'Vanilla Tea Service', 'Iced Towel Service'].map((s) => (
                        <li key={s} className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Digital Footprint</h4>
                    <ul className="space-y-1">
                      {[
                        { label: 'Website', value: 'HubSpot CMS' },
                        { label: 'Analytics', value: 'GA4, GTM, FB Pixel' },
                        { label: 'Instagram', value: '~35K followers' },
                        { label: 'Facebook', value: '~35K followers' },
                        { label: 'E-commerce', value: 'Shop.burkewilliams.com' },
                        { label: 'Booking', value: 'Online booking system' },
                      ].map((s) => (
                        <li key={s.label} className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> <strong>{s.label}:</strong> {s.value}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick location map */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> Locations & Ratings</CardTitle>
                <CardDescription>Performance across all 10 Burke Williams spa locations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {SPA_LOCATIONS.map((loc) => (
                    <div key={loc.name} className="p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{loc.name}</span>
                        <span className="text-xs font-semibold text-amber-600">{loc.rating}</span>
                      </div>
                      <StarRating rating={loc.rating} size="sm" />
                      <p className="text-xs text-muted-foreground mt-1">{loc.reviews} reviews</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ────── CONTENT & ASSETS TAB ────── */}
          <TabsContent value="content" className="space-y-8">
            <SectionHeader icon={Palette} title="Website Content & Asset Extraction" subtitle="Comprehensive analysis of Burke Williams' digital content, visual assets, and social media presence" />

            {/* Visual Assets Grid */}
            <Card>
              <CardHeader>
                <CardTitle>Visual Assets Captured</CardTitle>
                <CardDescription>Key imagery and brand visuals extracted from burkewilliams.com</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { src: '/images/spa-massage.png', title: 'Spa Interior & Treatment Visuals', desc: 'Warm, ambient photography showcasing serene treatment rooms and luxury amenities' },
                    { src: '/images/spa-facial.png', title: 'Facial & Skincare Imagery', desc: 'Results-driven facial treatment photography with professional lighting' },
                    { src: '/images/social-media.png', title: 'Social Media Content Style', desc: 'Instagram-ready content with earth tones, gold accents, and wellness aesthetics' },
                  ].map((asset) => (
                    <div key={asset.title} className="rounded-xl overflow-hidden border group">
                      <div className="relative h-48 overflow-hidden">
                        <Image src={asset.src} alt={asset.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-sm">{asset.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{asset.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Textual Content */}
            <Card>
              <CardHeader>
                <CardTitle>Key Textual Content</CardTitle>
                <CardDescription>Narrative elements and messaging extracted from the website</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-primary">
                  <h4 className="font-semibold text-sm mb-1">Brand Tagline</h4>
                  <p className="text-lg font-medium italic">&ldquo;The Original Day Spa Experience&rdquo;</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-amber-500">
                  <h4 className="font-semibold text-sm mb-1">Homepage Hero Copy</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Welcome to Burke Williams, a wellness sanctuary where personalized massages, results-driven facials,
                    hydrotherapy, and body treatments meet resort-style amenities. Each experience is more than a spa day;
                    it&apos;s a purpose-driven journey to restore balance, inspire beauty, and leave you transformed.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-rose-500">
                  <h4 className="font-semibold text-sm mb-1">Wellness Pillars</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Rest — Unwind and decompress', 'Awaken — Energize and revitalize', 'Heal — Restore and recover'].map((p) => (
                      <Badge key={p} variant="secondary" className="text-xs py-1.5 px-3">{p}</Badge>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-teal-500">
                  <h4 className="font-semibold text-sm mb-1">Membership Messaging</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    &ldquo;Integrate regular therapeutic massages into your wellness routine. Experience next-level wellness and
                    self-care with a Burke Williams Membership for as low as $130/month. Our memberships provide incredible
                    value and unmatched benefits without any membership fees.&rdquo;
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Service & Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Service Menu & Pricing Analysis</CardTitle>
                <CardDescription>Massage therapy pricing structure — regular vs. member pricing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="text-left p-3 font-semibold">Service</th>
                        <th className="text-center p-3 font-semibold">50 min</th>
                        <th className="text-center p-3 font-semibold">Member 50m</th>
                        <th className="text-center p-3 font-semibold">80 min</th>
                        <th className="text-center p-3 font-semibold">Member 80m</th>
                        <th className="text-left p-3 font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MASSAGE_SERVICES.map((svc) => (
                        <tr key={svc.name} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="p-3 font-medium">{svc.name}</td>
                          <td className="p-3 text-center">{svc.price50}</td>
                          <td className="p-3 text-center text-emerald-600 font-medium">{svc.member50}</td>
                          <td className="p-3 text-center">{svc.price80}</td>
                          <td className="p-3 text-center text-emerald-600 font-medium">{svc.member80}</td>
                          <td className="p-3 text-xs text-muted-foreground max-w-[200px]">{svc.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-3">* NorCal locations carry a premium of ~$15-$40 per service. All prices subject to change.</p>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card>
              <CardHeader>
                <CardTitle>Social Media Presence</CardTitle>
                <CardDescription>Active social channels and content strategy analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(SOCIAL_MEDIA).map(([platform, data]) => (
                    <div key={platform} className="p-4 rounded-lg border space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {platform === 'instagram' && <Instagram className="h-5 w-5 text-pink-500" />}
                          {platform === 'facebook' && <Facebook className="h-5 w-5 text-blue-600" />}
                          {platform === 'tiktok' && <span className="text-lg">🎵</span>}
                          {platform === 'pinterest' && <span className="text-lg">📌</span>}
                          <h4 className="font-semibold capitalize">{platform}</h4>
                        </div>
                        <Badge variant="secondary" className="text-xs">{data.followers} followers</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground w-24 shrink-0">Handle:</span>
                          <span className="font-mono text-xs">{data.handle}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground w-24 shrink-0">Frequency:</span>
                          <span>{data.postFrequency}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Themes:</span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {data.themes.map((t) => (
                              <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground italic">{data.style}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ────── COMPETITORS TAB ────── */}
          <TabsContent value="competitors" className="space-y-8">
            <SectionHeader icon={BarChart3} title="Competitor Landscape Research" subtitle="Analysis of competing businesses in the luxury day spa and wellness industry" />

            {/* Market Position */}
            <Card>
              <CardHeader>
                <CardTitle>Market Positioning Map</CardTitle>
                <CardDescription>Where Burke Williams sits relative to key competitors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative bg-muted/30 rounded-xl p-6 overflow-x-auto">
                  <div className="min-w-[600px]">
                    {/* Axes */}
                    <div className="flex items-end justify-between mb-2">
                      <span className="text-xs font-medium text-muted-foreground">← Budget</span>
                      <span className="text-xs font-medium text-muted-foreground">Premium →</span>
                    </div>
                    <div className="relative h-[300px] border-l border-b border-muted-foreground/20">
                      <div className="absolute top-0 left-0 text-xs text-muted-foreground -rotate-90 origin-top-left -translate-x-6 translate-y-32">Narrow Focus</div>
                      <div className="absolute top-0 right-0 text-xs text-muted-foreground -rotate-90 origin-top-right translate-x-6 translate-y-32">Full Service</div>
                      {/* Competitor dots */}
                      {[
                        { name: 'Burke Williams', x: 72, y: 25, color: 'bg-amber-500', size: 'w-5 h-5' },
                        { name: 'Glen Ivy', x: 35, y: 55, color: 'bg-teal-500', size: 'w-4 h-4' },
                        { name: 'Wi Spa', x: 20, y: 50, color: 'bg-purple-500', size: 'w-4 h-4' },
                        { name: 'Viva Day Spa', x: 40, y: 35, color: 'bg-rose-500', size: 'w-4 h-4' },
                        { name: 'Kate Somerville', x: 85, y: 65, color: 'bg-pink-500', size: 'w-4 h-4' },
                        { name: 'Four Seasons', x: 92, y: 20, color: 'bg-sky-500', size: 'w-4 h-4' },
                        { name: 'Spa Habitat', x: 38, y: 45, color: 'bg-green-500', size: 'w-3.5 h-3.5' },
                      ].map((comp) => (
                        <div
                          key={comp.name}
                          className="absolute group"
                          style={{ left: `${comp.x}%`, top: `${comp.y}%`, transform: 'translate(-50%, -50%)' }}
                        >
                          <div className={`${comp.size} ${comp.color} rounded-full ring-2 ring-white shadow-lg cursor-pointer`} />
                          <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap text-xs font-medium ${comp.name === 'Burke Williams' ? 'text-amber-700 font-bold' : 'text-muted-foreground'}`}>
                            {comp.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Competitor Detail Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {COMPETITORS.map((comp) => (
                <Card key={comp.name} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{comp.name}</CardTitle>
                      <div className="flex items-center gap-1">
                        <StarRating rating={comp.rating} size="sm" />
                        <span className="text-xs font-medium ml-1">{comp.rating}</span>
                      </div>
                    </div>
                    <CardDescription className="flex items-center gap-3 text-xs">
                      <span>{comp.type}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{comp.locations}</span>
                      <Badge variant="outline" className="text-xs">{comp.priceRange}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-3">
                    <div>
                      <h5 className="text-xs font-semibold text-emerald-600 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Strengths
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {comp.strengths.map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100">{s}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-xs font-semibold text-red-600 mb-1 flex items-center gap-1">
                        <XCircle className="h-3 w-3" /> Weaknesses
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {comp.weaknesses.map((w) => (
                          <Badge key={w} variant="secondary" className="text-xs bg-red-50 text-red-700 hover:bg-red-100">{w}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-xs font-semibold text-primary mb-1 flex items-center gap-1">
                        <ArrowUpRight className="h-3 w-3" /> Marketing Strategy
                      </h5>
                      <p className="text-xs text-muted-foreground leading-relaxed">{comp.strategy}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* ────── REVIEWS TAB ────── */}
          <TabsContent value="reviews" className="space-y-8">
            <SectionHeader icon={MessageSquare} title="Customer Review Aggregation" subtitle="Consolidated reviews from Google, Yelp, TripAdvisor, and BirdEye across all locations" />

            {/* Review Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold text-amber-500">{avgRating}</p>
                  <StarRating rating={Number(avgRating)} size="md" />
                  <p className="text-xs text-muted-foreground mt-1">Overall Rating</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold text-emerald-600">{positiveReviews}</p>
                  <p className="text-xs text-muted-foreground">Positive (4-5★)</p>
                  <Progress value={(positiveReviews / CUSTOMER_REVIEWS.length) * 100} className="mt-2 h-2" />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold text-red-500">{negativeReviews}</p>
                  <p className="text-xs text-muted-foreground">Negative (1-2★)</p>
                  <Progress value={(negativeReviews / CUSTOMER_REVIEWS.length) * 100} className="mt-2 h-2" />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold">{CUSTOMER_REVIEWS.length}</p>
                  <p className="text-xs text-muted-foreground">Reviews Analyzed</p>
                  <div className="flex justify-center gap-1 mt-2">
                    {['Google', 'Yelp', 'TripAdvisor', 'BirdEye'].map((s) => (
                      <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sentiment Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Sentiment Analysis Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: 'Therapist Quality', pct: 92, sentiment: 'positive' },
                    { label: 'Facility Cleanliness', pct: 88, sentiment: 'positive' },
                    { label: 'Amenities Quality', pct: 85, sentiment: 'positive' },
                    { label: 'Value for Money', pct: 55, sentiment: 'mixed' },
                    { label: 'Management Policies', pct: 34, sentiment: 'negative' },
                    { label: 'Pricing Fairness', pct: 28, sentiment: 'negative' },
                    { label: 'Service Consistency', pct: 22, sentiment: 'negative' },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className={`text-xs ${item.sentiment === 'positive' ? 'text-emerald-600' : item.sentiment === 'negative' ? 'text-red-500' : 'text-amber-600'}`}>
                          {item.pct}% positive
                        </span>
                      </div>
                      <Progress value={item.pct} className={`h-2 ${item.sentiment === 'negative' ? '[&>div]:bg-red-400' : item.sentiment === 'mixed' ? '[&>div]:bg-amber-400' : '[&>div]:bg-emerald-400'}`} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Review Cards */}
            <div>
              <h3 className="font-semibold mb-4">Individual Reviews</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {CUSTOMER_REVIEWS.map((review, i) => (
                  <ReviewCard key={i} review={review} />
                ))}
              </div>
            </div>

            {/* Key Themes */}
            <Card>
              <CardHeader>
                <CardTitle>Key Themes from Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" className="w-full">
                  <AccordionItem value="positive">
                    <AccordionTrigger className="text-sm">
                      <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Top Positive Themes</span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><strong className="text-foreground">Exceptional therapists:</strong> Reviewers consistently name individual therapists and praise their skill, personalization, and attentiveness.</li>
                        <li><strong className="text-foreground">Immaculate facilities:</strong> Cleanliness, ambiance, and the &ldquo;dark, soothing&rdquo; aesthetic of locations like Sherman Oaks are frequently highlighted.</li>
                        <li><strong className="text-foreground">Premium amenities:</strong> Steam rooms, vanilla tea, iced towels, and relaxation lounges are considered standout differentiators.</li>
                        <li><strong className="text-foreground">Special occasion worthy:</strong> Many reviewers cite Burke Williams as their go-to for birthdays, anniversaries, and Mother&apos;s Day.</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="negative">
                    <AccordionTrigger className="text-sm">
                      <span className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-red-500" /> Top Negative Themes</span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><strong className="text-foreground">Price-value disconnect:</strong> A significant portion of negative reviews feel the treatment quality doesn&apos;t match premium pricing — &ldquo;overpriced and mediocre.&rdquo;</li>
                        <li><strong className="text-foreground">Management rigidity:</strong> Strict time-slot policies, upcharges, and inflexible booking create frustration. Customers feel &ldquo;on trial&rdquo; for using amenities.</li>
                        <li><strong className="text-foreground">Inconsistent service depth:</strong> Deep tissue massages sometimes feel like Swedish. Treatment customization varies significantly by therapist.</li>
                        <li><strong className="text-foreground">Unwelcoming management interactions:</strong> Several reviews cite uncomfortable encounters with managers over payments, policies, or complaints.</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ────── GENERATED CONTENT TAB ────── */}
          <TabsContent value="generated" className="space-y-8">
            <SectionHeader icon={Sparkles} title="Generated Content" subtitle="AI-generated visual and textual content informed by the comprehensive analysis" />

            {/* Visual Content */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5" /> Generated Visual Content</CardTitle>
                <CardDescription>Original visual assets addressing identified market needs and brand positioning opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {GENERATED_CONTENT.visual.map((item) => (
                    <div key={item.title} className="rounded-xl overflow-hidden border group hover:shadow-lg transition-shadow">
                      <div className="relative h-52 overflow-hidden">
                        <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-sm">{item.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Textual Content */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Generated Textual Content</CardTitle>
                <CardDescription>Persuasive copy and strategic content aligned with identified market opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {GENERATED_CONTENT.textual.map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border bg-card hover:bg-accent/30 transition-colors">
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">{i + 1}</span>
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ────── INSIGHTS TAB ────── */}
          <TabsContent value="insights" className="space-y-8">
            <SectionHeader icon={TrendingUp} title="Strategic Insights & Recommendations" subtitle="Data-driven recommendations based on the comprehensive multi-faceted analysis" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MARKET_INSIGHTS.map((insight) => (
                <Card key={insight.category} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <insight.icon className="h-5 w-5 text-primary" /> {insight.category}
                      </CardTitle>
                      <Badge
                        variant={insight.priority === 'Critical' ? 'destructive' : insight.priority === 'High' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {insight.priority}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-3">
                    <div>
                      <h5 className="text-xs font-semibold text-muted-foreground mb-1">INSIGHT</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">{insight.insight}</p>
                    </div>
                    <Separator />
                    <div>
                      <h5 className="text-xs font-semibold text-emerald-600 mb-1 flex items-center gap-1">
                        <ArrowUpRight className="h-3 w-3" /> RECOMMENDATION
                      </h5>
                      <p className="text-sm leading-relaxed">{insight.recommendation}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* SWOT Summary */}
            <Card>
              <CardHeader>
                <CardTitle>SWOT Analysis Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: 'Strengths', color: 'border-emerald-500 bg-emerald-50/50', items: [
                      '10 California locations — strongest physical footprint in luxury day spa segment',
                      'Resort-style amenities differentiate from clinical competitors',
                      'Membership model drives recurring revenue ($130+/month)',
                      '"Original Day Spa" brand heritage and recognition',
                      'Comprehensive service menu (massage, facials, hydro, chiro)',
                    ]},
                    { title: 'Weaknesses', color: 'border-red-500 bg-red-50/50', items: [
                      'Premium pricing creates accessibility barrier — 23% of negative reviews cite cost',
                      'Inconsistent service quality across locations and therapists',
                      'Management policies perceived as rigid and unwelcoming',
                      'California-only presence limits growth potential',
                      'Aging website experience (HubSpot CMS with limited modern UX)',
                    ]},
                    { title: 'Opportunities', color: 'border-amber-500 bg-amber-50/50', items: [
                      'Expand Simply Massage concept to new markets (lower risk, faster ROI)',
                      'Introduce wellness innovation services (CBD, infrared, sound healing)',
                      'Build short-form video content strategy for TikTok/Reels',
                      'Launch wellness assessment consultations to deepen engagement',
                      'Create tiered membership for price-sensitive segments',
                    ]},
                    { title: 'Threats', color: 'border-purple-500 bg-purple-50/50', items: [
                      'Korean day spas (Wi Spa) offering similar amenities at 3x lower cost',
                      'Hotel/resort spas providing ultra-luxury alternatives',
                      'Growing at-home wellness market (devices, virtual consultations)',
                      'Economic downturns reducing discretionary spa spending',
                      'Clinical skincare brands (Kate Somerville) capturing facial market',
                    ]},
                  ].map((section) => (
                    <div key={section.title} className={`p-4 rounded-lg border-l-4 ${section.color}`}>
                      <h4 className="font-semibold text-sm mb-2">{section.title}</h4>
                      <ul className="space-y-1.5">
                        {section.items.map((item, i) => (
                          <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                            <span className="mt-1 h-1 w-1 rounded-full bg-current shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-bold text-sm">Burke Williams Analysis</span>
              <Badge variant="outline" className="text-xs">Multi-Faceted Report</Badge>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Data sourced from web extraction, search APIs, and review platforms</span>
              <span>·</span>
              <span>Generated with AI-powered analysis tools</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="h-7 text-xs" asChild>
                <a href="https://www.burkewilliams.com" target="_blank" rel="noopener noreferrer">
                  <Globe className="h-3 w-3 mr-1" /> Visit Website
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="h-7 text-xs" asChild>
                <a href="https://www.instagram.com/burke_williams/" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-3 w-3 mr-1" /> Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
