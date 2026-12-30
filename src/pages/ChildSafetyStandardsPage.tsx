import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  ExternalLink,
  Flag,
  Lock,
  Mail,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/common/Logo';
import PageMeta from '@/components/common/PageMeta';

export default function ChildSafetyStandardsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative">
      <PageMeta
        title="Child Safety Standards — BondhuApp"
        description="Official Child Safety Standards Policy for BondhuApp (com.bondhuapp.mobile), detailing zero-tolerance prohibitions against CSAE and CSAM, moderation measures, and reporting channels."
      />

      <div className="container mx-auto px-4 py-8 relative z-10 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {/* Policy Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-primary/20 p-6 sm:p-10 text-slate-800">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Logo size="lg" />
          </div>

          {/* 1. Header & Effective Date */}
          <header className="text-center border-b border-slate-200 pb-8 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
              <ShieldCheck className="h-4 w-4" />
              Google Play Child Safety Policy Compliance
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Child Safety Standards — BondhuApp
            </h1>
            <p className="text-sm font-medium text-slate-500 mb-5">
              Effective Date: December 30, 2026
            </p>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl mx-auto">
              BondhuApp (Android package: <span className="font-mono font-semibold text-slate-800">com.bondhuapp.mobile</span>)
              is deeply committed to protecting minors and maintaining a safe, trustworthy, and lawful local task
              marketplace for all community members.
            </p>
          </header>

          <div className="space-y-9">
            {/* 2. Zero-Tolerance Policy Against CSAE & CSAM */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-sm flex-shrink-0">
                  <ShieldAlert className="h-4 w-4" />
                </span>
                Zero-Tolerance Policy Against CSAE & CSAM
              </h2>
              <div className="pl-0 sm:pl-10 space-y-3 text-slate-600 leading-relaxed">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-red-950 text-sm sm:text-base">
                  BondhuApp enforces a strict, zero-tolerance policy against{' '}
                  <strong>Child Sexual Abuse and Exploitation (CSAE)</strong> and{' '}
                  <strong>Child Sexual Abuse Material (CSAM)</strong> in any form.
                </div>
                <ul className="list-disc list-inside space-y-2 ml-1">
                  <li>
                    CSAE and CSAM are strictly prohibited across every surface of the BondhuApp platform, including{' '}
                    <strong>text messages, task listings, images, videos, files, user profiles, and external links</strong>.
                  </li>
                  <li>
                    BondhuApp is intended exclusively for <strong>adult users (18+)</strong> and does not knowingly
                    allow minors to create accounts, browse, post tasks, or participate in task fulfillment.
                  </li>
                  <li>
                    Any attempt to solicit, groom, exploit, depict, distribute, or link to content involving the sexual
                    exploitation or abuse of a minor will result in immediate enforcement action and legal reporting.
                  </li>
                </ul>
              </div>
            </section>

            {/* 3. Content Moderation & Prevention Measures */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                  <Lock className="h-4 w-4" />
                </span>
                Content Moderation & Prevention Measures
              </h2>
              <div className="pl-0 sm:pl-10 space-y-3 text-slate-600 leading-relaxed">
                <p>
                  We employ multiple layers of identity screening, community oversight, and rapid moderation to prevent
                  misuse before and after publication:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-1">
                  <li>
                    <strong>Account Verification:</strong> Mandatory email and mobile OTP verification, alongside
                    identity document checks for Bondhu task helpers to confirm adult eligibility and accountability.
                  </li>
                  <li>
                    <strong>Community Review & Rapid Moderation:</strong> Continuous monitoring and prompt manual
                    review of flagged task listings, user profiles, and chat activity.
                  </li>
                  <li>
                    <strong>Immediate Enforcement:</strong> Confirmed or suspected violations result in{' '}
                    <strong>immediate content removal</strong>, <strong>permanent account suspension</strong> (with
                    device/identifier blocking), and <strong>preservation of relevant evidence</strong> where legally
                    required to assist investigations.
                  </li>
                </ul>
              </div>
            </section>

            {/* 4. How to Report Child Safety Concerns */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-sm flex-shrink-0">
                  <Flag className="h-4 w-4" />
                </span>
                How to Report Child Safety Concerns
              </h2>
              <div className="pl-0 sm:pl-10 space-y-4 text-slate-600 leading-relaxed">
                <p>
                  If you encounter suspected CSAE/CSAM, underage users, or any unsafe behavior involving minors on
                  BondhuApp, please report it immediately by following these steps:
                </p>

                <ol className="list-decimal list-inside space-y-2.5 ml-1">
                  <li>
                    <strong>In-App Reporting:</strong> Use the in-app reporting or support feature (once available) on
                    the relevant task or chat screen to flag the content directly to our moderation queue.
                  </li>
                  <li>
                    <strong>Direct Email Escalation:</strong> Send an immediate report to our designated Child Safety
                    Point of Contact at{' '}
                    <a
                      href="mailto:bondhuappnow@gmail.com?subject=URGENT%3A%20Child%20Safety%20Report%20%E2%80%94%20BondhuApp"
                      className="text-primary font-semibold hover:underline"
                    >
                      bondhuappnow@gmail.com
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Recommended Subject Line:</strong> Use{' '}
                    <span className="inline-block font-mono text-xs sm:text-sm bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-900 font-semibold">
                      URGENT: Child Safety Report — BondhuApp
                    </span>{' '}
                    so our safety team can prioritize your ticket immediately.
                  </li>
                  <li>
                    <strong>Details to Include:</strong> Provide the offending user&apos;s{' '}
                    <strong>username</strong>, the <strong>task ID</strong> (if applicable), the{' '}
                    <strong>date and time</strong> of the incident, and a <strong>brief description</strong> of the
                    concern.
                  </li>
                </ol>

                <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-amber-950 text-sm">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Important Warning:</strong> Do <strong>NOT</strong> attach, screenshot, download, or forward
                    any suspected illegal CSAM images or videos in your email or report. Sharing usernames, task IDs,
                    and timestamps allows our team to locate and preserve the evidence securely on our servers.
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Compliance with Laws & Reporting to Authorities */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-sm flex-shrink-0">
                  <Scale className="h-4 w-4" />
                </span>
                Compliance with Laws & Reporting to Authorities
              </h2>
              <div className="pl-0 sm:pl-10 space-y-3 text-slate-600 leading-relaxed">
                <ul className="list-disc list-inside space-y-2 ml-1">
                  <li>
                    BondhuApp strictly complies with all applicable child protection and online safety laws, including
                    India&apos;s <strong>Protection of Children from Sexual Offences (POCSO) Act</strong> and the{' '}
                    <strong>Information Technology (IT) Act</strong>, as well as applicable international standards.
                  </li>
                  <li>
                    Confirmed CSAM or CSAE incidents are promptly reported to relevant regional and national authorities,
                    including India&apos;s{' '}
                    <a
                      href="https://cybercrime.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                    >
                      National Cyber Crime Reporting Portal (https://cybercrime.gov.in)
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    , local law enforcement agencies, and the{' '}
                    <strong>National Center for Missing &amp; Exploited Children (NCMEC)</strong> where applicable.
                  </li>
                </ul>
              </div>
            </section>

            {/* 6. Designated Child Safety Contact */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                Designated Child Safety Contact
              </h2>
              <div className="pl-0 sm:pl-10">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Smartphone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">App Name</p>
                      <p className="font-semibold text-slate-900">BondhuApp</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Package Name</p>
                      <p className="font-mono font-semibold text-slate-900">com.bondhuapp.mobile</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                        Designated Contact Email
                      </p>
                      <a
                        href="mailto:bondhuappnow@gmail.com?subject=URGENT%3A%20Child%20Safety%20Report%20%E2%80%94%20BondhuApp"
                        className="font-semibold text-primary hover:underline break-all"
                      >
                        bondhuappnow@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                        Urgent Response Target
                      </p>
                      <p className="font-semibold text-slate-900">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 7. Policy Footer */}
          <footer className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/privacy-policy" className="text-primary hover:underline font-medium">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link to="/terms-of-service" className="text-primary hover:underline font-medium">
                Terms of Service
              </Link>
            </div>
            <p className="text-center sm:text-right">
              Copyright © 2026 BondhuApp. All rights reserved.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
