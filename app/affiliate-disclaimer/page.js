export const metadata = {
  title: 'Affiliate Disclaimer - TechBit',
  description: 'TechBit affiliate disclosure. Learn how affiliate partnerships work on our software review and comparison platform.',
};

export default function AffiliateDisclaimer() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Affiliate Disclaimer</h1>
      <div className="prose prose-primary dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
        <p className="font-semibold">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Disclosure</h2>
        <p>
          We may earn a commission when you purchase through links on our site. This comes at no additional cost to you. Our reviews and comparisons remain unbiased and are based on genuine research. We are committed to providing honest, accurate, and helpful information to assist you in making informed software purchasing decisions.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">How Affiliate Links Work</h2>
        <p>
          TechBit participates in affiliate programs with various software vendors and service providers. When you click on certain links on our website and make a purchase or sign up for a service, we may receive a referral commission from the vendor. This commission helps us maintain and improve our platform at no extra cost to you.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Our Commitment to Honesty</h2>
        <p>
          Affiliate relationships do not influence our editorial content, reviews, ratings, or recommendations. Our team conducts independent research and analysis for every product and service featured on TechBit. We evaluate software based on features, usability, pricing, customer support, and real user feedback — regardless of whether we have an affiliate relationship with the vendor.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Products and Services We Recommend</h2>
        <p>
          We only recommend products and services that we believe provide genuine value to our readers. If a product does not meet our editorial standards, we will not recommend it regardless of any potential affiliate commission. Our reputation depends on the trust of our readers, and we take that responsibility seriously.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Third-Party Links</h2>
        <p>
          Our website contains links to third-party websites and services. When you click these links, you will be directed to the vendor&apos;s website, which operates under its own terms of service and privacy policy. TechBit is not responsible for the content, privacy practices, or policies of any third-party websites.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Changes to This Disclaimer</h2>
        <p>
          We may update this affiliate disclaimer from time to time to reflect changes in our affiliate partnerships or applicable regulations. We encourage you to review this page periodically for the latest information.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Contact Us</h2>
        <p>
          If you have any questions about our affiliate relationships or this disclaimer, please contact us:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</li>
        </ul>
      </div>
    </div>
  );
}
