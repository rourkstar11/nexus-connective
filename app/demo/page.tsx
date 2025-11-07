export default function DemoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="flex-1 py-20 md:py-32 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-semibold tracking-tight mb-6">
            Coming Soon
          </h1>
          <p className="text-2xl text-slate-600 mb-8">
            Our interactive demo is being prepared. Check back soon to experience Nexus Connective in action!
          </p>
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </section>
    </div>
  )
}
