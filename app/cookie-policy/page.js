export const metadata = {
  title: 'Cookie Policy - TechBit',
  description: 'Learn about how TechBit uses cookies and tracking technologies, the types of cookies we use, and how to manage your cookie preferences.',
};

export default function CookiePolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Cookie Policy</h1>
      <div className="prose prose-primary dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
        <p className="font-semibold">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">What Are Cookies</h2>
        <p>
          Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites work more efficiently, provide a better browsing experience, and supply information to website owners. Cookies can be &quot;persistent&quot; (remaining on your device until they expire or you delete them) or &quot;session&quot; cookies (deleted when you close your browser).
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">How We Use Cookies</h2>
        <p>
          TechBit uses cookies for several purposes, including improving site functionality, analyzing traffic patterns, and enhancing your overall experience on our platform. Below we describe the types of cookies we use and their purposes.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Types of Cookies We Use</h2>

        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6">Essential Cookies</h3>
        <p>
          These cookies are necessary for the website to function properly. They enable core features such as page navigation, theme preferences, and access to secure areas. The website cannot function correctly without these cookies, and they cannot be disabled.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6">Analytics Cookies</h3>
        <p>
          We use analytics cookies to understand how visitors interact with our website. These cookies collect information about page views, time spent on pages, bounce rates, and traffic sources. This data helps us improve our website&apos;s content and usability. We may use services such as Google Analytics for this purpose.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6">Marketing Cookies</h3>
        <p>
          Marketing cookies are used to track visitors across websites. They help display relevant advertisements and measure the effectiveness of advertising campaigns. These cookies may be set by our advertising partners and are used to build a profile of your interests.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Third-Party Cookies</h2>
        <p>
          Some pages on our website may contain content from third-party services (such as embedded forms from affiliate partners, social media widgets, or analytics providers). These third parties may set their own cookies on your device. We do not control these cookies, and they are governed by the respective privacy and cookie policies of those third parties.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">How to Control Cookies</h2>
        <p>
          You can control and manage cookies in several ways. Most web browsers allow you to manage cookie settings through their preferences or settings panels. You can:
        </p>
        <ul className="list-disc pl-5">
          <li>Delete all cookies that are already stored on your device</li>
          <li>Configure your browser to block cookies or alert you when a cookie is being set</li>
          <li>Set your browser to reject third-party cookies specifically</li>
          <li>Use browser extensions or add-ons designed to manage cookies and tracking</li>
        </ul>
        <p>
          Please note that disabling cookies may affect the functionality of our website and limit your ability to use certain features.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Changes to This Cookie Policy</h2>
        <p>
          We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our business practices. Any changes will be posted on this page with an updated revision date.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Contact Us</h2>
        <p>
          If you have any questions about our use of cookies, please contact us:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</li>
        </ul>
      </div>
    </div>
  );
}
