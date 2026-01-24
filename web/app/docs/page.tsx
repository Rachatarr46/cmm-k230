export default function DocsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Documentation
      </h1>

      {/* Add documentation links and resources here */}
      <section className="space-y-4">
        <a href="#" className="block p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition">
          <h2 className="text-xl font-semibold">Getting Started</h2>
          <p className="text-gray-600 dark:text-gray-400">Quick start guide</p>
        </a>
      </section>
    </div>
  );
}
