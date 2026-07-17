"use client";

import Link from "next/link";

export default function AboutPage() {
  const capabilities = [
    {
      title: "Desi Innovation (Jugaad)",
      desc: "Solving structural and mechanical problems that baffle modern engineers. If others can't fix it, we will find a way.",
      icon: "💡",
      color: "from-brand-orange/20 to-brand-orange/5"
    },
    {
      title: "Precision Threading",
      desc: "Master lathe operations to cut internal and external threads (Chhudiya dalna) for custom and heavy-duty machinery.",
      icon: "⚙️",
      color: "from-blue-500/10 to-transparent"
    },
    {
      title: "Tractor Trolley Physics",
      desc: "Decades of engineering knowledge on trolley load balance, reinforced chassis fabrication, and hydraulic systems.",
      icon: "🚜",
      color: "from-emerald-500/10 to-transparent"
    },
    {
      title: "Unbreakable Structures",
      desc: "Industrial sheds and metal frames fabricated with precision gas cutting and high-penetration structural welding.",
      icon: "🏗️",
      color: "from-red-500/10 to-transparent"
    }
  ];

  const milestones = [
    { year: "2000", title: "The Spark", desc: "Started as a single-operator local welding kiosk in Punjab." },
    { year: "2008", title: "Lathe Integration", desc: "Installed custom lathe machines to offer precision boring and threading." },
    { year: "2015", title: "Heavy Industry", desc: "Began fabrication of large-scale industrial sheds and specialized agricultural trolley frames." },
    { year: "2026", title: "Digital Era", desc: "Serving clients across the region with online tracking and modern designs." }
  ];

  return (
    <div className="bg-brand-dark min-h-screen pb-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_50%_0%,rgba(255,95,0,0.15)_0%,transparent_70%)] z-0" />
      <div className="absolute top-[30%] -right-10 w-[50%] h-[50%] glow-bg blur-[150px] opacity-10 z-0" />
      <div className="absolute bottom-[10%] -left-10 w-[50%] h-[50%] glow-bg blur-[150px] opacity-10 z-0" />

      {/* Hero Section */}
      <section className="pt-40 pb-20 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-20">
          <div className="animate-float inline-block">
            <span className="py-2 px-6 rounded-full glass text-brand-orange text-xs font-black tracking-[0.3em] uppercase mb-8 border border-brand-orange/30 spark-glow">
              Our Legacy | Est. 2000
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase">
            THE ART OF <br />
            <span className="text-gradient">IRON & STEEL.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 font-medium leading-relaxed">
            We don't just melt metal; we shape solutions. Over the last 24 years, Vishwakarma Welding Works has transitioned from a humble local repair shop into Jagadhri’s premier destination for heavy industrial fabrication and precision lathe work.
          </p>
        </div>
      </section>

      {/* The Story & Technician Section */}
      <section className="py-12 sm:py-24 relative z-10 bg-white rounded-[2rem] sm:rounded-[4rem] text-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070" 
                  alt="Industrial workshop and lathe machinery" 
                  className="w-full h-[250px] sm:h-[400px] lg:h-[550px] object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-brand-orange/10 mix-blend-overlay" />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-brand-orange font-black tracking-widest uppercase text-xs">Our Origins</span>
              <h2 className="text-4xl md:text-6xl font-black leading-[1.1] mt-4 mb-8">IF OTHERS FAIL, <br />WE FORGE.</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
                Our journey began with a simple belief: **No machinery is beyond saving.** While modern replacement culture encourages throwing away worn-out parts, our master technician leverages traditional restoration techniques combined with custom lathe operations. 
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
                Whether it is cutting flawless internal threading (Chhudiya) for a heavy-duty hydraulic jack, reinforcing a sagging 10-ton agricultural trolley, or designing industrial steel structures from scratch—precision is our signature.
              </p>
              
              <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-8">
                <div>
                  <h4 className="text-4xl font-black text-brand-dark">24+</h4>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest mt-1">Years of Fire & Spark</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-brand-dark">12k+</h4>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest mt-1">Repairs Completed Successfully</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid - Capabilities */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-brand-orange font-black tracking-[0.2em] uppercase text-sm mb-4">Industrial Pillars</h2>
            <p className="text-4xl md:text-6xl font-black text-white tracking-tighter">OUR PRECISION <br /><span className="text-gray-700">CAPABILITIES.</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap, idx) => (
              <div 
                key={idx} 
                className="glass rounded-[2.5rem] p-10 flex flex-col justify-between group hover:border-brand-orange/50 transition-all duration-500 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cap.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10 flex justify-between items-start mb-12">
                  <div className="text-5xl">{cap.icon}</div>
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{cap.title}</h3>
                  <p className="text-gray-400 font-medium leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-brand-orange font-black tracking-widest uppercase text-xs">Our Journey</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4">HISTORICAL TIMELINE</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="glass p-5 sm:p-8 rounded-[2rem] sm:rounded-3xl border-white/5 relative group hover:border-brand-orange/30 transition-colors">
                <span className="text-5xl font-black text-brand-orange opacity-40 group-hover:opacity-100 transition-opacity block mb-6 italic">
                  {milestone.year}
                </span>
                <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-tighter">{milestone.title}</h4>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{milestone.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative z-10 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="glass p-16 rounded-[3.5rem] border-white/10 relative overflow-hidden spark-glow">
            <div className="absolute inset-0 bg-brand-orange/5" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">HAVE A CHALLENGING <br />REPAIR?</h2>
              <p className="text-gray-400 font-medium text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Connect directly with the expert technician. Send your blueprints, requirements, or photo details of your machinery.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link 
                  href="/contact" 
                  className="px-10 py-5 bg-brand-orange text-white rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,95,0,0.4)]"
                >
                  Consult The Expert
                </Link>
                <Link 
                  href="/shop" 
                  className="px-10 py-5 glass text-white rounded-2xl font-black text-lg hover:bg-white/10 transition-colors"
                >
                  Browse Shop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
