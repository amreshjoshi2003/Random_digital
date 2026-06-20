import { notFound } from 'next/navigation';
import Link from 'next/link';

// Valid AI agent types
const validSlugs = [
  'customer-service-agents',
  'sales-agents',
  'support-agents',
  'chat-agents',
  'virtual-assistants',
];

// Generate static paths
export function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

// Title map
const titleMap = {
  'customer-service-agents': 'Customer Service AI Agents',
  'sales-agents': 'Sales AI Agents',
  'support-agents': 'Support AI Agents',
  'chat-agents': 'Chat AI Agents',
  'virtual-assistants': 'Virtual Assistant AI Agents',
};

export default function AIAgentServicePage({ params }) {
  const { slug } = params;

  if (!validSlugs.includes(slug)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f4f6] to-white py-16 px-4 text-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-8 text-gray-900">
            {titleMap[slug]}
          </h1>

          <p className="text-gray-600 text-lg text-center max-w-3xl mx-auto mb-10 leading-relaxed">
            Our advanced <span className="text-gray-800 font-semibold">{titleMap[slug]}</span> leverage cutting-edge AI technologies to deliver
            exceptional results for your business needs.
          </p>

          {/* Key Features & Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
            <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-transform duration-300 hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 text-green-600">Key Features</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 text-base">
                <li>24/7 availability for continuous support</li>
                <li>Natural language processing for human-like interactions</li>
                <li>Multi-language support for global reach</li>
                <li>Seamless integration with existing systems</li>
                <li>Advanced analytics and reporting</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-transform duration-300 hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 text-green-600">Benefits</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 text-base">
                <li>Reduce operational costs by up to 60%</li>
                <li>Improve customer satisfaction scores</li>
                <li>Scale your support team instantly</li>
                <li>Gather valuable customer insights</li>
                <li>Free up human agents for complex issues</li>
              </ul>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-200 mb-12 shadow-sm hover:shadow-md transition-transform duration-300 hover:scale-[1.02]">
            <h3 className="text-2xl font-bold mb-4 text-green-600">How It Works</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our <span className="font-semibold text-gray-900">{titleMap[slug]}</span> use a combination of machine learning, natural language processing,
              and contextual understanding to provide intelligent responses and solutions to your customers.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The AI continuously learns from interactions, improving its responses over time and
              adapting to your specific business needs and customer preferences.
            </p>
          </div>

          {/* Redirecting CTA for all slugs */}
          <div className="text-center">
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold px-10 py-4 rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
            >
              Get Started with {titleMap[slug]}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
