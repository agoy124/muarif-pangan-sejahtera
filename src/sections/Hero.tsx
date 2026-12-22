export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 mt-15">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm font-medium mb-4">
              🚀 Export-Driven Briquette Solutions
            </div> */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Premium <span className="text-amber-400">Briquettes</span>
              <br />
              Fueling Global Industries
            </h1>
            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Muarif Pangan Sejahtera delivers high-quality, sustainable biomass
              briquettes to international markets. Supporting green energy
              transition with reliable export solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/25"
              >
                Get a Quote
              </a>
              <a
                href="#products"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-semibold transition-all duration-300 backdrop-blur-sm"
              >
                View Products
              </a>
            </div>
            <div className="flex items-center gap-8 pt-4 pb-4">
              <div>
                <p className="text-3xl font-bold text-white">5000+</p>
                <p className="text-sm text-slate-400">Tons Exported</p>
              </div>
              <div className="h-10 w-px bg-white/20"></div>
              <div>
                <p className="text-3xl font-bold text-white">15+</p>
                <p className="text-sm text-slate-400">Countries Served</p>
              </div>
              <div className="h-10 w-px bg-white/20"></div>
              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="text-sm text-slate-400">Quality</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1589523339421-459943476956?q=80&w=1000&auto=format&fit=crop"
                alt="Briquette Production"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-8">
                <p className="text-xl font-semibold">
                  Industrial Grade Biomass Briquettes
                </p>
                <p className="text-slate-300 text-sm mt-1">
                  Export-ready packaging and logistics
                </p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-600 rounded-full mix-blend-multiply filter blur-2xl opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
