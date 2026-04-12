export const metadata = {
  title: 'Security Policy - TechBit',
  description: 'Learn about TechBit\'s security practices, data protection measures, and how to report security vulnerabilities.',
};

export default function SecurityPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Security Policy</h1>
      <div className="prose prose-primary dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
        <p className="font-semibold">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Our Commitment to Security</h2>
        <p>
          At TechBit, the security of our platform and the protection of our users&apos; data is a top priority. We implement industry-standard security measures to safeguard your information and ensure a safe browsing experience. This policy outlines the steps we take to protect your data and how you can help us maintain a secure environment.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Data Protection Measures</h2>
        <p>
          We employ a range of technical and organizational measures to protect personal data against unauthorized access, alteration, disclosure, or destruction. These measures include:
        </p>
        <ul className="list-disc pl-5">
          <li>Encryption of sensitive data both in transit and at rest</li>
          <li>Regular security audits and vulnerability assessments</li>
          <li>Access controls that limit data access to authorized personnel only</li>
          <li>Secure development practices following industry best practices</li>
          <li>Regular software updates and security patches</li>
          <li>Secure backup and disaster recovery procedures</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Secure Connections (HTTPS)</h2>
        <p>
          All communications between your browser and TechBit are encrypted using HTTPS (Hypertext Transfer Protocol Secure) with TLS (Transport Layer Security) encryption. This ensures that any data transmitted between your device and our servers cannot be intercepted or tampered with by third parties. You can verify this by checking for the padlock icon in your browser&apos;s address bar.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Infrastructure Security</h2>
        <p>
          Our hosting infrastructure is maintained by trusted cloud service providers that comply with industry security standards and certifications. We leverage firewalls, intrusion detection systems, and continuous monitoring to detect and respond to potential security threats in real time.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Third-Party Security</h2>
        <p>
          We carefully evaluate the security practices of third-party services and tools integrated into our platform. Our partners are expected to maintain security standards consistent with our own. However, please note that when you interact with embedded third-party forms or are redirected to external websites, those services operate under their own security policies.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Reporting Security Vulnerabilities</h2>
        <p>
          We value the work of the security research community and encourage responsible disclosure of any security vulnerabilities found on our platform. If you discover a potential security issue, please report it to us promptly so we can investigate and address it.
        </p>
        <p>
          When reporting a vulnerability, please include:
        </p>
        <ul className="list-disc pl-5">
          <li>A detailed description of the vulnerability</li>
          <li>Steps to reproduce the issue</li>
          <li>The potential impact of the vulnerability</li>
          <li>Any supporting evidence such as screenshots or logs</li>
        </ul>
        <p>
          Please send your report to <strong>support@techbit.today</strong> with the subject line &quot;Security Vulnerability Report.&quot; We will acknowledge receipt within 48 hours and work to resolve confirmed vulnerabilities as quickly as possible.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">User Responsibilities</h2>
        <p>
          While we take extensive measures to protect our platform, security is a shared responsibility. We encourage users to:
        </p>
        <ul className="list-disc pl-5">
          <li>Use strong, unique passwords for any accounts created on our platform</li>
          <li>Keep your browser and operating system up to date</li>
          <li>Be cautious of phishing attempts and verify URLs before entering personal information</li>
          <li>Report any suspicious activity or potential security issues to us immediately</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Contact Us</h2>
        <p>
          If you have any questions about our security practices or need to report a security concern, please contact us:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</li>
        </ul>
      </div>
    </div>
  );
}
