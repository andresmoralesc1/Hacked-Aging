import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Video,
  Mail,
  Newspaper,
  DollarSign,
  CheckCircle2,
  Stethoscope,
  Wrench,
  Calendar,
  Send,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Position: Medical Partner — Hacked Aging",
  description:
    "We're hiring a general doctor (MD) to learn and co-host longevity science content on Hacked Aging. Remote, minimal time commitment, full pipeline support.",
};

export default function PartnershipPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50/50 dark:to-gray-900/50">
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Job Header */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Open Position
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              Remote · Part-time
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2 text-emerald-700 border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-300">
              <Sparkles className="h-3 w-3 mr-1" />
              Now Hiring
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Medical Partner &amp; On-Camera Doctor
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            <strong>Hacked Aging</strong> — Longevity science, translated for everyone
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            📍 Remote (Global) · Part-time contractor · Equity + revenue share
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="/contact">
              <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                <Send className="h-4 w-4 mr-2" />
                Apply Now
              </Button>
            </a>
            <a href="mailto:hello@hackedaging.com?subject=Medical%20Partner%20Application">
              <Button size="lg" variant="outline">
                <Mail className="h-4 w-4 mr-2" />
                hello@hackedaging.com
              </Button>
            </a>
          </div>
        </div>

        {/* Job Snapshot */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Job Snapshot
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <Clock className="h-7 w-7 mb-3 text-emerald-600" />
                <div className="text-2xl font-bold mb-1">30 min – 1 hr</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">per week</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Video className="h-7 w-7 mb-3 text-emerald-600" />
                <div className="text-2xl font-bold mb-1">6 reels</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">+ 1 long-form weekly</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <GraduationCap className="h-7 w-7 mb-3 text-emerald-600" />
                <div className="text-2xl font-bold mb-1">MD / MBBS</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">any specialty, GP welcome</p>
              </CardContent>
            </Card>
            <Card className="border-emerald-300 bg-emerald-50/50 dark:bg-emerald-950/20">
              <CardContent className="pt-6">
                <DollarSign className="h-7 w-7 mb-3 text-emerald-600" />
                <div className="text-2xl font-bold mb-1">$0</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">no upfront investment</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* About the Role */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            About the Role
          </h2>
          <Card className="border-emerald-200 dark:border-emerald-800 shadow-lg">
            <CardContent className="pt-6 space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Hacked Aging is a longevity platform that translates Medicine 3.0 research
                into actionable daily protocols for high-performance adults over 40.
                We publish video content, articles, and assessments across a growing audience.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We&apos;re hiring a <strong>licensed general doctor (MD or MBBS)</strong> to
                be the on-camera medical voice of the brand. You don&apos;t need a longevity
                background — we&apos;ll teach you. You do need a medical license, comfort
                on camera, and genuine curiosity about preventive medicine.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you&apos;re a general practitioner who&apos;s tired of treating disease
                after it shows up and wants to learn how to help people stay healthy
                longer, this is the role.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What You&apos;ll Do */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            What You&apos;ll Do
          </h2>
          <Card className="border-emerald-200 dark:border-emerald-800 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-900 dark:text-emerald-100">
                <Stethoscope className="h-6 w-6" />
                Weekly Workflow
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Your commitment is between <strong>30 minutes and 1 hour per week</strong>.
                The workflow is built around one job: <em>read what gets sent to you, then record</em>.
                Nothing else is expected of you.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                  <Newspaper className="h-8 w-8 text-emerald-600 mb-2" />
                  <h4 className="font-semibold mb-1">1. Read</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Curated research news arrives by email.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                  <Mail className="h-8 w-8 text-emerald-600 mb-2" />
                  <h4 className="font-semibold mb-1">2. Review</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Scripts and angles land in your inbox, ready to go.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                  <Video className="h-8 w-8 text-emerald-600 mb-2" />
                  <h4 className="font-semibold mb-1">3. Record</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    6 reels + 1 long-form video per week.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-100 dark:border-emerald-900">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Deliverables
                </h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Record <strong>6 short reels</strong> per week from pre-written scripts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Record <strong>1 long-form video (3–5 minutes)</strong> per week.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Light fact-checking on the research shared with you.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Optional: participate in monthly Q&amp;A livestreams.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What We Handle */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            What We Handle
          </h2>
          <Card className="border-blue-200 dark:border-blue-800 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
                <Wrench className="h-6 w-6" />
                Everything Else
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                <strong>We own the entire pipeline.</strong> Your only job is to read
                and record. Every other step is handled end-to-end.
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Research curation and news monitoring.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Script writing for reels and long-form.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Email delivery of scripts and angles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Video editing and post-production.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Publishing and scheduling.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Platform, website, growth and analytics.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>Affiliate and monetization setup.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>All tools, software, and operational costs.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Requirements */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Requirements
          </h2>
          <Card className="border-gray-200 dark:border-gray-800 shadow-lg">
            <CardContent className="pt-6 space-y-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Must Have
                </h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Active medical license (MD, MBBS, or equivalent).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Comfortable speaking on camera in English.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Willingness to learn longevity and preventive medicine fundamentals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Reliable internet and a quiet space to record.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  Nice to Have (Not Required)
                </h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                    <span>Existing social media presence.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                    <span>Background in internal medicine, family medicine, or endocrinology.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />
                    <span>Personal interest in fitness, nutrition, or biohacking.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What You Get */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            What You Get
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <DollarSign className="h-7 w-7 mb-3 text-emerald-600" />
                <h4 className="font-semibold mb-2">Revenue Share</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Percentage of platform revenue once we hit monetization milestones.
                  No salary to start — we grow together.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Sparkles className="h-7 w-7 mb-3 text-emerald-600" />
                <h4 className="font-semibold mb-2">Equity Stake</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Founding medical partner equity in the platform as we scale.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <GraduationCap className="h-7 w-7 mb-3 text-emerald-600" />
                <h4 className="font-semibold mb-2">Full Training</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Curated reading list, 1:1 onboarding, and access to all internal research.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Wrench className="h-7 w-7 mb-3 text-emerald-600" />
                <h4 className="font-semibold mb-2">Zero Overhead</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  No upfront investment. All tools, software, and production costs covered.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Apply */}
        <div className="max-w-3xl mx-auto">
          <Card className="border-emerald-300 dark:border-emerald-700 shadow-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
            <CardContent className="pt-8 pb-8 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-emerald-600" />
              <h3 className="text-2xl font-bold mb-3">Ready to Apply?</h3>
              <p className="text-gray-700 dark:text-gray-300 max-w-xl mx-auto mb-6">
                Send us a short note about who you are, your medical background,
                and why longevity medicine interests you. We read every application.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                    <Send className="h-4 w-4 mr-2" />
                    Apply via Contact Form
                  </Button>
                </a>
                <a href="mailto:hello@hackedaging.com?subject=Medical%20Partner%20Application">
                  <Button size="lg" variant="outline">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Us
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
