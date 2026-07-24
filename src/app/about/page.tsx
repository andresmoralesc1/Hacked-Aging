import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Linkedin,
  ExternalLink,
  Cpu,
  Sparkles,
  Users,
  Lightbulb,
  Briefcase,
  GraduationCap,
  Stethoscope,
  Clock,
  Video,
  DollarSign,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Hacked Aging",
  description:
    "Meet the founder of Hacked Aging: Andrés Morales, AI & Automation expert building the platform that translates Medicine 3.0 into daily protocols.",
  openGraph: {
    title: "About - Hacked Aging",
    description:
      "Andrés Morales (AI & Automation) is building Hacked Aging with a medical partner. Learn about the mission and the open role.",
    url: "https://hacked-aging.vercel.app/about",
  },
};

const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Hacked Aging",
  "url": "https://hacked-aging.vercel.app",
  "founder": {
    "@type": "Person",
    "name": "Andrés Morales",
    "jobTitle": "Founder & AI/Automation Lead",
    "sameAs": "https://linkedin.com/in/andresmoralesc1",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="min-h-screen bg-gradient-to-b from-background to-gray-50/50 dark:to-gray-900/50">
        <div className="container mx-auto px-4 py-12 md:py-24">
          {/* Hero Section */}
          <div className="text-center mb-16 mt-8">
            <Badge variant="secondary" className="text-sm px-4 py-2 mb-6">
              Meet the Founder
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              The Founder Behind Hacked Aging
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
              AI-powered longevity science, translated for everyone
            </p>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>

          {/* Origin Story */}
          <div className="max-w-4xl mx-auto mb-16">
            <Card className="border-emerald-200 dark:border-emerald-800 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-emerald-900 dark:text-emerald-100 flex items-center gap-2">
                  <Lightbulb className="h-6 w-6" />
                  Our Story
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  <strong>Hacked Aging was founded by Andrés Morales</strong>, an AI &amp; automation
                  expert who spent years building data pipelines and intelligent systems for
                  businesses — and the same time watching the longevity science revolution
                  happen out of reach for most people.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  The breakthrough studies from Peter Attia, David Sinclair, and the broader
                  Medicine 3.0 movement were being published at record speed, but the actionable
                  translation — what to actually do Monday morning — was buried in dense papers
                  and gated by elite biohacker paywalls.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Hacked Aging exists to close that gap. Andrés built the platform, the
                  automation, and the editorial pipeline end-to-end. The next step is finding
                  a licensed <strong>medical partner</strong> to be the on-camera voice of the
                  brand — see the open role below.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Team: Founder + Open Role */}
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
            {/* Founder Card */}
            <Card className="border-emerald-200 dark:border-emerald-800 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 pb-6">
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-emerald-200 dark:ring-emerald-700 shadow-lg">
                    <Image
                      src="/images/andres-morales.jpeg"
                      alt="Andrés Morales - Founder of Hacked Aging"
                      fill
                      className="object-cover"
                      sizes="128px"
                      priority
                    />
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl">
                        <Cpu className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-emerald-900 dark:text-emerald-100">
                          Andrés Morales
                        </CardTitle>
                        <p className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">
                          Founder &amp; AI/Automation Lead
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <a
                  href="https://linkedin.com/in/andresmoralesc1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Andrés Morales on LinkedIn"
                  className="group relative inline-flex items-center gap-3 px-6 py-3 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/60 ring-1 ring-blue-400/30 hover:ring-blue-300/60 transition-all duration-300 hover:scale-105 text-sm font-semibold mt-4 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
                  />
                  <Linkedin className="h-5 w-5 relative z-10 transition-transform duration-300 group-hover:rotate-[8deg] group-hover:scale-110" />
                  <span className="relative z-10 tracking-wide">Connect on LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 relative z-10 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </a>
              </CardHeader>

              <CardContent className="pt-6 space-y-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-emerald-600" />
                    About
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    AI &amp; automation expert with a builder background. Owns the entire
                    Hacked Aging pipeline — research curation, scripts, video editing,
                    platform, and growth. Self-taught in longevity science and committed to
                    making Medicine 3.0 accessible to anyone over 40.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-3">Focus Areas:</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">AI &amp; Automation</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Product Engineering</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Editorial Pipeline</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Medicine 3.0 Research</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Content Strategy</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Growth &amp; Analytics</Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-purple-600" />
                    Role at Hacked Aging
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Founder</strong> — product, automation, content operations,
                    partnerships, and growth.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Mission
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Translate peer-reviewed longevity science into daily protocols anyone
                    over 40 can follow — no paywalls, no gatekeeping.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Looking for Partner Card */}
            <Card className="border-blue-200 dark:border-blue-800 shadow-xl bg-gradient-to-br from-blue-50/50 to-emerald-50/30 dark:from-blue-950/20 dark:to-emerald-950/10 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                    <Stethoscope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-blue-900 dark:text-blue-100">
                      Open Role
                    </CardTitle>
                    <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                      Medical Partner &amp; On-Camera Doctor
                    </p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-emerald-300">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Hiring
                  </Badge>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  We&apos;re looking for a licensed general doctor (MD or MBBS) to be the
                  on-camera medical voice of Hacked Aging. No longevity background required —
                  we&apos;ll teach you.
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">30 min – 1 hr / week</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Video className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">6 reels + 1 video</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <GraduationCap className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">MD / MBBS any specialty</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">$0 upfront</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-blue-100 dark:border-blue-900">
                  <h4 className="font-semibold text-sm mb-3">Why this role exists:</h4>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 text-blue-600 flex-shrink-0" />
                      <span>Translate research into trustworthy clinical guidance.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 text-blue-600 flex-shrink-0" />
                      <span>Bring real medical credibility to the brand.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 text-blue-600 flex-shrink-0" />
                      <span>Learn longevity medicine from a curated reading list.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 text-blue-600 flex-shrink-0" />
                      <span>Earn equity + revenue share as the platform grows.</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Link href="/partnership" className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700">
                      View Full Job Description
                    </Button>
                  </Link>
                  <Link href="/contact" className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Search className="h-4 w-4 mr-2" />
                      Apply
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-800">
              <CardContent className="pt-6 pb-6">
                <h3 className="text-2xl font-bold mb-4">Ready to Optimize Your Longevity?</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Start with our free assessment and get personalized protocols based on your biomarkers.
                </p>
                <a href="/assessment">
                  <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                    Take Free Assessment
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
