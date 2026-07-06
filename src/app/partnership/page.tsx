import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Video,
  Mail,
  Newspaper,
  DollarSign,
  CheckCircle2,
  User,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partnership - Hacked Aging",
  description:
    "How the Hacked Aging partnership works: time investment, weekly deliverables, and what each person handles.",
};

export default function PartnershipPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-50/50 dark:to-gray-900/50">
      <div className="container mx-auto px-4 py-12 md:py-24">
        {/* Hero */}
        <div className="text-center mb-16 mt-8">
          <Badge variant="secondary" className="text-sm px-4 py-2 mb-6">
            How We Work
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Partnership Structure
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
            A lean model: science-backed content with a minimal time commitment.
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16">
          <Card>
            <CardContent className="pt-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <div className="text-2xl font-bold mb-1">30 min – 1 hr</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">per week</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Video className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <div className="text-2xl font-bold mb-1">6 reels</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">per week</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Video className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <div className="text-2xl font-bold mb-1">1 video</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">3–5 min · weekly</p>
            </CardContent>
          </Card>
          <Card className="border-emerald-300 bg-emerald-50/50 dark:bg-emerald-950/20">
            <CardContent className="pt-6 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <div className="text-2xl font-bold mb-1">$0</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">initial investment</p>
            </CardContent>
          </Card>
        </div>

        {/* Talia's Role */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            Talia's Role
          </h2>
          <Card className="border-emerald-200 dark:border-emerald-800 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-900 dark:text-emerald-100">
                <User className="h-6 w-6" />
                Weekly Commitment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Talia commits between <strong>30 minutes and 1 hour per week</strong>. The workflow is built
                around one job: <em>read what gets sent to her, then record</em>. Nothing else is expected of her.
              </p>

              {/* Workflow */}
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
                    Scripts and angles land in her inbox, ready to go.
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

              {/* What Talia does */}
              <div className="pt-2 border-t border-emerald-100 dark:border-emerald-900">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  What Talia does
                </h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>Reads the news and links delivered to her email.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>
                      Records <strong>6 short reels</strong> per week from pre-written scripts.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-1 text-emerald-600 flex-shrink-0" />
                    <span>
                      Records <strong>1 long-form video (3–5 minutes)</strong> per week.
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What Andrés handles */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            What Andrés Handles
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
                <strong>Andrés owns the entire pipeline.</strong> The rule is simple: Talia's only job is to read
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

        {/* Investment callout */}
        <div className="max-w-3xl mx-auto">
          <Card className="border-emerald-300 dark:border-emerald-700 shadow-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
            <CardContent className="pt-8 pb-8 text-center">
              <DollarSign className="h-12 w-12 mx-auto mb-4 text-emerald-600" />
              <h3 className="text-2xl font-bold mb-3">Initial Investment: $0</h3>
              <p className="text-gray-700 dark:text-gray-300 max-w-xl mx-auto">
                Talia does not invest any money upfront. All tools, software, and operational costs
                are covered by Andrés. Risk stays on the side that can absorb it.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}