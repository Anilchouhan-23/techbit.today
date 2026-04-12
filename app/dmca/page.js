export const metadata = {
  title: 'DMCA Policy - TechBit',
  description: 'TechBit DMCA policy. Learn how to file a copyright complaint and our process for handling copyright infringement claims.',
};

export default function DMCAPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">DMCA Policy</h1>
      <div className="prose prose-primary dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
        <p className="font-semibold">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Copyright Policy</h2>
        <p>
          TechBit respects the intellectual property rights of others and expects our users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we will respond promptly to claims of copyright infringement committed on or through our website.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Filing a Copyright Complaint</h2>
        <p>
          If you believe that content available on or through our website infringes your copyright, you may submit a DMCA takedown notice to our designated agent. Your notice must include the following information:
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Required Information for Reporting</h2>
        <p>
          A valid DMCA takedown notice must include the following:
        </p>
        <ul className="list-disc pl-5">
          <li>A physical or electronic signature of the copyright owner or a person authorized to act on their behalf</li>
          <li>Identification of the copyrighted work claimed to have been infringed, or a representative list if multiple works are involved</li>
          <li>Identification of the material that is claimed to be infringing and its location on our website, with enough detail for us to find and verify its existence (e.g., the URL of the page)</li>
          <li>Your contact information, including your name, address, telephone number, and email address</li>
          <li>A statement that you have a good faith belief that the use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law</li>
          <li>A statement, made under penalty of perjury, that the information in the notification is accurate and that you are the copyright owner or are authorized to act on the copyright owner&apos;s behalf</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">How to Submit a Notice</h2>
        <p>
          Please send your DMCA takedown notice to our designated agent at:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Subject Line:</strong> DMCA Takedown Notice</li>
          <li><strong>Mailing Address:</strong> TechBit, 123 Tech Street, San Francisco, CA 94105</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Action Process</h2>
        <p>
          Upon receipt of a valid DMCA takedown notice, we will take the following steps:
        </p>
        <ul className="list-disc pl-5">
          <li>Acknowledge receipt of the notice within 48 hours</li>
          <li>Review the claim and verify the information provided</li>
          <li>Remove or disable access to the allegedly infringing material promptly if the claim is substantiated</li>
          <li>Notify the user who posted the content (if applicable) and provide them with a copy of the takedown notice</li>
          <li>Provide the user with an opportunity to submit a counter-notification if they believe the takedown was in error</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Counter-Notification</h2>
        <p>
          If you believe that content you posted was removed or disabled as a result of a mistake or misidentification, you may submit a counter-notification to our designated agent. Your counter-notification must include:
        </p>
        <ul className="list-disc pl-5">
          <li>Your physical or electronic signature</li>
          <li>Identification of the material that was removed and the location at which it appeared before removal</li>
          <li>A statement, under penalty of perjury, that you have a good faith belief that the material was removed as a result of mistake or misidentification</li>
          <li>Your name, address, telephone number, and a statement that you consent to the jurisdiction of the federal court in San Francisco, California</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Repeat Infringers</h2>
        <p>
          In accordance with the DMCA, TechBit has adopted a policy of terminating, in appropriate circumstances, the accounts of users who are deemed to be repeat copyright infringers.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Good Faith</h2>
        <p>
          Please be aware that under Section 512(f) of the DMCA, any person who knowingly materially misrepresents that material or activity is infringing may be subject to liability for damages, including costs and attorneys&apos; fees. Do not submit a DMCA notice unless you have a good faith belief that the material infringes your copyright.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Contact Us</h2>
        <p>
          For any questions about this DMCA Policy, please contact us:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</li>
        </ul>
      </div>
    </div>
  );
}
