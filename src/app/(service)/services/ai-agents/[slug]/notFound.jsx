import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="text-center bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-white/20 max-w-xl w-full">
        <h1 className="text-4xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white/90 mb-6">AI Agent Service Not Found</h2>
        
        <p className="text-white/80 mb-8">
          The AI agent service you are looking for does not exist or may have been moved.
        </p>
        
        <div className="space-y-4">
          <h3 className="text-xl font-medium text-white/90">Available AI Agent Services:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Link href="/services/ai-agents/customer-service-agents" className="bg-white/5 hover:bg-white/10 transition-all p-3 rounded-lg border border-white/10 text-white">
              Customer Service Agents
            </Link>
            <Link href="/services/ai-agents/sales-agents" className="bg-white/5 hover:bg-white/10 transition-all p-3 rounded-lg border border-white/10 text-white">
              Sales Agents
            </Link>
            <Link href="/services/ai-agents/support-agents" className="bg-white/5 hover:bg-white/10 transition-all p-3 rounded-lg border border-white/10 text-white">
              Support Agents
            </Link>
            <Link href="/services/ai-agents/chat-agents" className="bg-white/5 hover:bg-white/10 transition-all p-3 rounded-lg border border-white/10 text-white">
              Chat Agents
            </Link>
            <Link href="/services/ai-agents/virtual-assistants" className="bg-white/5 hover:bg-white/10 transition-all p-3 rounded-lg border border-white/10 text-white">
              Virtual Assistants
            </Link>
          </div>
          
          <Link 
            href="/agenting-ai" 
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all"
          >
            Back to AI Services
          </Link>
        </div>
      </div>
    </div>
  );
} 