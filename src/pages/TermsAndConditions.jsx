import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft, MapPin, Mail, ShieldCheck } from 'lucide-react';

export default function TermsAndConditions() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <Link
          to="/privacy-policy"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-blue-400 hover:underline"
        >
          <ShieldCheck size={16} />
          Privacy Policy
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-soft border border-gray-100 dark:border-gray-700 space-y-8">
        <div className="border-b border-gray-100 dark:border-gray-700 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-4">
            <FileText size={14} />
            Legal &amp; Terms
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Last updated: December 17, 2026 &bull; BETA Softnet Pvt Ltd
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            By accessing or using BitTool, you agree to be bound by these Terms &amp; Conditions
            and our Privacy Policy. BitTool is owned and operated by{' '}
            <span className="font-semibold text-gray-900 dark:text-white">
              BETA Softnet Pvt Ltd
            </span>{' '}
            (Tiruvallur and Vellore, Tamil Nadu, India). If you do not agree with any part of these
            terms, please discontinue use of the application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            2. Permitted Use
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            You may use BitTool&apos;s productivity tools—including Calculator, Calendar, Notes,
            Contacts, Weather, and Keyboard—for lawful personal or business purposes. You agree not
            to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>Attempt to reverse-engineer, disrupt, or gain unauthorized access to the service.</li>
            <li>Use the application to store or transmit unlawful, harmful, or infringing content.</li>
            <li>Misrepresent your identity or interfere with other users&apos; access.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            3. Intellectual Property
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            All software, branding, interface designs, and original content within BitTool are the
            intellectual property of BETA Softnet Pvt Ltd. You retain ownership of the notes,
            contacts, and calendar data you create using the application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            4. Service Availability &amp; Disclaimer
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            BitTool is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
            While BETA Softnet Pvt Ltd strives to maintain high availability and accuracy (such as
            weather forecasts and calculation tools), we do not warrant uninterrupted or error-free
            operation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            5. Limitation of Liability
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            To the maximum extent permitted by applicable law, BETA Softnet Pvt Ltd shall not be
            liable for any indirect, incidental, or consequential damages arising from your use of
            or inability to use BitTool.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            6. Governing Law &amp; Jurisdiction
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            These Terms &amp; Conditions are governed by the laws of India. Any disputes arising
            under these terms shall be subject to the exclusive jurisdiction of the competent courts
            in Tamil Nadu, India.
          </p>
        </section>

        <section className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            7. Contact Information
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            For questions regarding these Terms &amp; Conditions, please reach out to BETA Softnet
            Pvt Ltd:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 space-y-1">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white text-sm">
                <MapPin size={16} className="text-primary dark:text-blue-400" />
                BETA Softnet Pvt Ltd &mdash; Tiruvallur
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Tiruvallur, Tamil Nadu, India
              </p>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 space-y-1">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white text-sm">
                <MapPin size={16} className="text-primary dark:text-blue-400" />
                BETA Softnet Pvt Ltd &mdash; Vellore
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Vellore, Tamil Nadu, India
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <Mail size={16} className="text-primary dark:text-blue-400" />
            <span>support@betasoftnet.com</span>
          </div>
        </section>
      </div>
    </div>
  );
}
