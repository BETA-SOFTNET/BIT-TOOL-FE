import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, MapPin, Mail, FileText } from 'lucide-react';

export default function PrivacyPolicy() {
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
          to="/terms-and-conditions"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-blue-400 hover:underline"
        >
          <FileText size={16} />
          Terms &amp; Conditions
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-soft border border-gray-100 dark:border-gray-700 space-y-8">
        <div className="border-b border-gray-100 dark:border-gray-700 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-4">
            <ShieldCheck size={14} />
            Legal &amp; Privacy
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Last updated: December 17, 2026 &bull; BETA Softnet Pvt Ltd
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            1. Introduction
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Welcome to BitTool, a productivity application developed and operated by{' '}
            <span className="font-semibold text-gray-900 dark:text-white">
              BETA Softnet Pvt Ltd
            </span>{' '}
            (with offices in Tiruvallur and Vellore, Tamil Nadu, India). We are committed to
            protecting your privacy and ensuring that your personal information is handled in a
            safe and responsible manner.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            2. Information We Collect
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Depending on the features you use within BitTool (such as Calculator, Calendar, Notes,
            Contacts, Weather, and Keyboard), we may process:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>
              <span className="font-medium text-gray-800 dark:text-gray-100">Account Information:</span>{' '}
              Name, email address, and authentication tokens when you sign in.
            </li>
            <li>
              <span className="font-medium text-gray-800 dark:text-gray-100">User Content:</span>{' '}
              Notes, calendar events, contacts, and preferences you create or store in the app.
            </li>
            <li>
              <span className="font-medium text-gray-800 dark:text-gray-100">Location Data:</span>{' '}
              Approximate or city-level location when you use the Weather tool to fetch local
              forecasts.
            </li>
            <li>
              <span className="font-medium text-gray-800 dark:text-gray-100">Device &amp; Usage Data:</span>{' '}
              Theme preferences, language settings, and basic diagnostic logs to keep the app
              reliable.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>To provide, maintain, and improve BitTool&apos;s core features and services.</li>
            <li>To sync your notes, contacts, and calendar events across your sessions.</li>
            <li>To personalize your experience, including dark/light mode and regional settings.</li>
            <li>To respond to support requests and ensure platform security.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            4. Data Storage &amp; Security
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            BETA Softnet Pvt Ltd implements industry-standard technical and organizational measures
            to safeguard your data against unauthorized access, alteration, or disclosure. Certain
            preferences and cached data may be stored locally in your browser&apos;s storage for
            faster performance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            5. Third-Party Services
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            We do not sell your personal data. We may use trusted third-party APIs (such as
            weather data providers or authentication services) strictly to deliver requested
            functionality.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            6. Your Rights
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            You may access, update, or delete your account data and user content at any time
            through the app&apos;s Settings or by contacting BETA Softnet Pvt Ltd directly.
          </p>
        </section>

        <section className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            7. Contact Us
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            If you have any questions or concerns about this Privacy Policy, please contact us:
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
