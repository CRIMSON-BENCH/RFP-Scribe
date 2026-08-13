import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RFP Scribe collects, uses, and protects your data. Your proposals and Company Brain data are encrypted and never used to train AI models.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 dark:bg-navy-dark">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-400">Last updated: August 1, 2026</p>

        <div className="mt-8 space-y-8 text-gray-600 dark:text-gray-300 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy dark:[&_h2]:text-white [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
          <div>
            <h2>1. Information We Collect</h2>
            <p>When you create an account, we collect your name, email address, and billing information. When you use the service, we store the Company Brain profiles you create (including company history, past performance, key personnel, and capability statements) and the proposals you generate.</p>
            <p>We also collect usage data such as pages visited, features used, and session duration to improve the service. We use cookies and similar technologies for authentication and analytics.</p>
          </div>

          <div>
            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Provide and maintain the RFP Scribe service</li>
              <li>Process payments and manage your subscription</li>
              <li>Generate proposal drafts based on your Company Brain data</li>
              <li>Send service-related communications (account alerts, billing receipts)</li>
              <li>Improve the service through anonymized, aggregated analytics</li>
            </ul>
            <p><strong>We never use your Company Brain data, proposals, or any user-generated content to train AI models.</strong> Your data is used solely to provide the service to you.</p>
          </div>

          <div>
            <h2>3. Data Security</h2>
            <p>All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. Our infrastructure is hosted on SOC 2 Type II compliant cloud providers. We conduct regular security audits and penetration testing.</p>
            <p>Access to production systems is restricted to authorized personnel with multi-factor authentication. We maintain detailed audit logs of all data access.</p>
          </div>

          <div>
            <h2>4. Data Sharing</h2>
            <p>We do not sell, rent, or share your personal information or Company Brain data with third parties except:</p>
            <ul>
              <li>Payment processors (Stripe) to process transactions</li>
              <li>Cloud infrastructure providers to host and operate the service</li>
              <li>As required by law, regulation, or legal process</li>
            </ul>
            <p>All third-party service providers are bound by data processing agreements that require them to protect your data to the same standards we maintain.</p>
          </div>

          <div>
            <h2>5. Data Retention</h2>
            <p>Your Company Brain data and proposals are retained as long as your account is active. Upon account cancellation, you have 90 days to export your data. After the export period, all Company Brain data and proposals are permanently deleted from our systems, including backups, within 30 additional days.</p>
            <p>Billing records are retained for 7 years as required by tax law. Anonymized, aggregated analytics data may be retained indefinitely.</p>
          </div>

          <div>
            <h2>6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access and export all of your data at any time</li>
              <li>Correct inaccurate personal information</li>
              <li>Delete your account and all associated data</li>
              <li>Object to processing of your data for marketing</li>
              <li>Restrict processing in certain circumstances</li>
              <li>Data portability — receive your data in a structured format</li>
            </ul>
            <p>To exercise any of these rights, contact us at privacy@rfpscribe.com.</p>
          </div>

          <div>
            <h2>7. Cookies</h2>
            <p>We use essential cookies for authentication and session management. We use analytics cookies (which can be declined) to understand how the service is used. We do not use advertising or tracking cookies.</p>
          </div>

          <div>
            <h2>8. Changes to This Policy</h2>
            <p>We will notify you of material changes to this policy via email and a prominent notice on the service at least 30 days before the changes take effect.</p>
          </div>

          <div>
            <h2>9. Contact</h2>
            <p>For privacy-related questions or requests, contact us at: privacy@rfpscribe.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
