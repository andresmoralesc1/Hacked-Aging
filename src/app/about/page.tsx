import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Linkedin, ExternalLink, Brain, Users, Lightbulb, Award, Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Hacked Aging",
  description: "Meet the founder of Hacked Aging: Dr. Talia Henkle, PhD — Johns Hopkins immunologist and American Cancer Society medical writer.",
  openGraph: {
    title: "About - Hacked Aging",
    description: "Dr. Talia Henkle, PhD brings evidence-based longevity science to life.",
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
    "name": "Dr. Talia Henkle, PhD",
    "jobTitle": "Founder & Chief Science Officer",
    "worksFor": {
      "@type": "Organization",
      "name": "American Cancer Society"
    },
    "alumniOf": [
      {
        "@type": "CollegeOrUniversity",
        "name": "Johns Hopkins University School of Medicine"
      },
      {
        "@type": "CollegeOrUniversity",
        "name": "University of Kentucky"
      }
    ],
    "knowsAbout": ["Cancer Research", "Immunology", "Virology", "Medical Writing"],
    "sameAs": "https://www.linkedin.com/in/talia-henkle-phd-10453b15b/",
    "award": "American Institute of Biological Sciences Emerging Public Policy Leader Award (2021)"
  }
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
              Evidence-based longevity science, translated for everyone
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
                  <strong>Hacked Aging was founded by Dr. Talia Henkle</strong>, a Johns Hopkins-trained immunologist and medical writer
                  at the American Cancer Society, where her peer-reviewed work has reached over 60 million patients.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  After translating complex cancer and immunology research for millions of readers,
                  <strong>Dr. Henkle identified a critical gap: medicine focused on treating disease rather than preventing it</strong>.
                  Her expertise in peer-reviewed research and evidence-based science communication provides the scientific foundation,
                  ensuring every Hacked Aging protocol is validated by rigorous studies from leading institutions.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Hacked Aging exists to make that preventive, longevity-focused research actionable for everyone
                  —not just elite biohackers— through clear, evidence-based guidance grounded in peer-reviewed medicine.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Founder */}
          <div className="max-w-3xl mx-auto">
            <Card className="border-emerald-200 dark:border-emerald-800 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 pb-6">
                {/* Profile Photo */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-emerald-200 dark:ring-emerald-700 shadow-lg">
                    <Image
                      src="/images/talia-henkle.jpeg"
                      alt="Dr. Talia Henkle, PhD - Founder & CSO of Hacked Aging"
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
                        <Brain className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-emerald-900 dark:text-emerald-100">
                          Dr. Talia Henkle, PhD
                        </CardTitle>
                        <p className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">
                          Founder & Chief Science Officer
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <a
                  href="https://www.linkedin.com/in/talia-henkle-phd-10453b15b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Dr. Talia Henkle on LinkedIn"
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
                {/* Summary */}
                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-emerald-600" />
                    About
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Johns Hopkins-trained PhD immunologist and science writer with <strong>60M+ medical content views</strong>
                    reaching millions of patients through the American Cancer Society. Expert in translating peer-reviewed
                    cancer and immunology research into accessible, evidence-based health guidance.
                  </p>
                </div>

                {/* Current Role */}
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-purple-600" />
                    Current Position
                  </h4>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>American Cancer Society</strong> - Copy Editor & Writer
                    </p>
                    <p className="text-xs text-gray-500">Since 2023 | Medical Content</p>
                  </div>
                </div>

                {/* Expertise */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Cancer Research</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Immunology</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Virology</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Vaccines</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Medical Writing</Badge>
                    <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950/30">Science Communication</Badge>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-green-600" />
                    Education
                  </h4>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                        PhD in Immunology
                      </p>
                      <p className="text-xs text-gray-500">Johns Hopkins University School of Medicine (2016-2021)</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                        BS in Biology
                      </p>
                      <p className="text-xs text-gray-500">University of Kentucky (2011-2014)</p>
                    </div>
                  </div>
                </div>

                {/* Awards */}
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-yellow-600" />
                    Recognition
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    🏆 AIBS Emerging Public Policy Leader Award (2021)
                  </p>
                </div>

                {/* Location */}
                <div>
                  <h4 className="font-semibold text-sm mb-2">Location:</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    📍 Washington DC-Baltimore Area
                  </p>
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