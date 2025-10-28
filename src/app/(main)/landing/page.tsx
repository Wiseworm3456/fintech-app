"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ChevronDown, 
  Smartphone, 
  TrendingUp, 
  Shield, 
  Target, 
  BarChart3,
  Star,
  ArrowRight,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Twitch,
  Mail,
  Phone,
  MessageCircle,
  HelpCircle,
  FileText,
  Lock,
  Eye,
  Users,
  Award,
  DollarSign
} from "lucide-react";

import { brand } from "@/lib/constants/brand";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigationItems = [
    {
      title: "Home",
      items: [
        { name: "Homepage", href: "#" },
        { name: "What is it?", href: "#what-is-it" },
        { name: "Reviews", href: "#reviews" }
      ]
    },
    {
      title: "Features",
      items: [
        { name: "Budgeting", href: "#" },
        { name: "Goals", href: "#" },
        { name: "Analyse", href: "#" },
        { name: "Security", href: "#" }
      ]
    },
    {
      title: "Resources",
      items: [
        { name: "About", href: "#" },
        { name: "Programs", href: "#" },
        { name: "Blog", href: "#" }
      ]
    },
    {
      title: "Contact",
      items: [
        { name: "Help Center", href: "#" },
        { name: "Agent", href: "#" },
        { name: "Contacts", href: "#" }
      ]
    }
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Freelance Designer",
      savings: "$2,400",
      rating: 5,
      review: "Flowbit helped me save $2,400 in just 3 months! The budgeting features are incredible."
    },
    {
      name: "Mike Chen",
      role: "Software Engineer",
      savings: "$5,200",
      rating: 5,
      review: "Finally found an app that actually works. My spending is down 40% since using Flowbit."
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Manager",
      savings: "$3,800",
      rating: 5,
      review: "The expense tracking is so detailed. I can see exactly where my money goes now."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">{brand.name}</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {navigationItems.map((item) => (
                <div key={item.title} className="relative group">
                  <button
                    className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors"
                    onMouseEnter={() => setActiveDropdown(item.title)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.title}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {activeDropdown === item.title && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/auth/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Master Your Money Flow
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Flowbit tracks your spending, builds smart budgets, and keeps your finances in rhythm.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Link href="/auth/signup">
                  Get Started Free
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#what-is-it">Learn More</Link>
              </Button>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Bank-level Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-500" />
                <span>10,000+ Users</span>
              </div>
            </div>
          </div>
          
          {/* iPhone Mockup */}
          <div className="relative">
            {/* iPhone Frame */}
            <div className="relative mx-auto w-72 h-[580px] bg-black rounded-[2.5rem] p-1 shadow-2xl">
              {/* iPhone Screen */}
              <div className="w-full h-full bg-black rounded-[2.2rem] p-1">
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                  {/* iPhone Status Bar */}
                  <div className="flex justify-between items-center px-6 py-2 bg-white">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold">9:41</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2 bg-black rounded-sm"></div>
                        <div className="w-6 h-3 border border-black rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Dynamic Island */}
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full"></div>
                  
                  {/* App Content */}
                  <div className="p-4 space-y-4 mt-2">
                    {/* App Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">F</span>
                        </div>
                        <span className="font-semibold text-gray-900">Flowbit</span>
                      </div>
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-xs">👤</span>
                      </div>
                    </div>
                    
                    {/* Balance Card */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 text-white">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm opacity-90">Total Balance</p>
                          <p className="text-2xl font-bold">$12,450</p>
                        </div>
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <Eye className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Chart Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Spending Trends</h3>
                        <span className="text-sm text-blue-600">This Month</span>
                      </div>
                      
                      {/* Mini Bar Chart */}
                      <div className="h-20 bg-gray-50 rounded-lg p-3">
                        <div className="flex items-end justify-between h-full gap-1">
                          {[40, 65, 45, 80, 60, 90, 75, 85, 70, 95, 80, 100].map((height, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-t from-blue-500 to-purple-500 rounded-sm animate-pulse"
                              style={{ height: `${height}%`, width: '6px' }}
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Categories */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-700">Categories</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <span className="text-sm text-gray-600">Food & Dining</span>
                          </div>
                          <span className="text-sm font-medium">$320</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-sm text-gray-600">Transportation</span>
                          </div>
                          <span className="text-sm font-medium">$180</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-gray-600">Entertainment</span>
                          </div>
                          <span className="text-sm font-medium">$120</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-2">
                      <div className="bg-gray-100 rounded-lg p-2 text-center">
                        <div className="w-6 h-6 bg-blue-500 rounded-full mx-auto mb-1"></div>
                        <span className="text-xs text-gray-600">Send</span>
                      </div>
                      <div className="bg-gray-100 rounded-lg p-2 text-center">
                        <div className="w-6 h-6 bg-green-500 rounded-full mx-auto mb-1"></div>
                        <span className="text-xs text-gray-600">Receive</span>
                      </div>
                      <div className="bg-gray-100 rounded-lg p-2 text-center">
                        <div className="w-6 h-6 bg-purple-500 rounded-full mx-auto mb-1"></div>
                        <span className="text-xs text-gray-600">Budget</span>
                      </div>
                      <div className="bg-gray-100 rounded-lg p-2 text-center">
                        <div className="w-6 h-6 bg-orange-500 rounded-full mx-auto mb-1"></div>
                        <span className="text-xs text-gray-600">Goals</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* iPhone Home Indicator */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
              <DollarSign className="h-4 w-4 text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-bounce delay-300">
              <TrendingUp className="h-3 w-3 text-white" />
            </div>
            <div className="absolute top-1/2 -right-8 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center animate-bounce delay-500">
              <BarChart3 className="h-3 w-3 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* What is it? Section */}
      <section id="what-is-it" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What is Flowbit?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flowbit is a comprehensive budgeting and expense tracking app designed to help you take control of your finances.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold">Smart Budgeting</h3>
                <p className="text-gray-600">Create personalized budgets and track your spending across different categories with intelligent insights.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold">Goal Tracking</h3>
                <p className="text-gray-600">Set financial goals and track your progress with visual indicators and milestone celebrations.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold">Secure & Private</h3>
                <p className="text-gray-600">Bank-level security protects your financial data with end-to-end encryption and privacy controls.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="bg-gradient-to-r from-blue-50 to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Real stories from people who've transformed their finances with Flowbit</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{review.review}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{review.name}</p>
                      <p className="text-sm text-gray-600">{review.role}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Saved {review.savings}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="#">
                Leave a Review
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Press</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Partnerships</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Programs</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Coming Soon</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Agent</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Contacts</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Terms</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Security</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Accessibility</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <span className="text-gray-400">© 2025 Flowbit. All rights reserved.</span>
              </div>
              
              <div className="flex items-center gap-4">
                <Link href={brand.social.github} className="text-gray-400 hover:text-white transition-colors">
                  <Github className="h-5 w-5" />
                </Link>
                <Link href={brand.social.linkedin} className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link href={brand.social.instagram} className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link href={brand.social.facebook} className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link href={brand.social.youtube} className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="h-5 w-5" />
                </Link>
                <Link href={brand.social.twitch} className="text-gray-400 hover:text-white transition-colors">
                  <Twitch className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
