export const metadata = {
  title: 'Accessibility Statement - TechBit',
  description: 'TechBit is committed to digital accessibility. Learn about our efforts to ensure our website is accessible to all users.',
};

export default function Accessibility() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Accessibility Statement</h1>
      <div className="prose prose-primary dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
        <p className="font-semibold">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Our Commitment to Accessibility</h2>
        <p>
          TechBit is committed to ensuring that our website is accessible to everyone, including people with disabilities. We believe that every user deserves equal access to information and functionality, and we strive to provide an inclusive digital experience that meets or exceeds accessibility standards.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Accessibility Standards</h2>
        <p>
          We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at the AA level. These guidelines provide a wide range of recommendations for making web content more accessible to people with various disabilities, including visual, auditory, motor, and cognitive impairments.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">What We Are Doing</h2>
        <p>
          To ensure accessibility across our platform, we are taking the following steps:
        </p>
        <ul className="list-disc pl-5">
          <li>Using semantic HTML to ensure proper document structure and screen reader compatibility</li>
          <li>Providing alternative text for all meaningful images</li>
          <li>Ensuring sufficient color contrast between text and background elements</li>
          <li>Supporting keyboard navigation for all interactive elements</li>
          <li>Implementing ARIA (Accessible Rich Internet Applications) attributes where appropriate</li>
          <li>Designing responsive layouts that work across devices and screen sizes</li>
          <li>Supporting dark mode to reduce eye strain and improve readability</li>
          <li>Using clear, readable typography with appropriate font sizes and line spacing</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Continuous Improvement</h2>
        <p>
          We view accessibility as an ongoing effort rather than a one-time task. We are committed to continuously improving the accessibility of our website through regular reviews, testing, and updates. Our team stays informed about evolving accessibility standards and best practices to ensure our platform remains inclusive.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Known Limitations</h2>
        <p>
          While we strive to make all content fully accessible, some third-party content embedded on our site (such as partner forms or external widgets) may not fully meet accessibility standards. We are actively working with our partners to improve the accessibility of such content.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-8">Feedback and Contact</h2>
        <p>
          We welcome your feedback on the accessibility of our website. If you encounter any barriers or have suggestions for improvement, please let us know. We take all accessibility concerns seriously and will do our best to address them promptly.
        </p>
        <p>
          Please contact us with any accessibility-related questions or feedback:
        </p>
        <ul className="list-none p-0">
          <li><strong>Email:</strong> support@techbit.today</li>
          <li><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</li>
        </ul>
        <p>
          When contacting us about an accessibility issue, please include a description of the problem, the page URL where you encountered it, and the assistive technology you were using (if applicable). We will respond within 5 business days and work with you to resolve the issue.
        </p>
      </div>
    </div>
  );
}
