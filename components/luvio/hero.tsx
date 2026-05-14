"use client"

import { useState, useEffect, useRef } from "react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-[60px] overflow-hidden">
      {/* Ambient glow top-left */}
      <div 
        className="absolute top-0 left-0 w-[520px] h-[520px] rounded-full opacity-[0.12]"
        style={{
          background: '#8B5CF6',
          filter: 'blur(150px)',
        }}
      />
      
      {/* Ambient glow bottom-right */}
      <div 
        className="absolute bottom-0 right-0 w-[390px] h-[390px] rounded-full opacity-[0.09]"
        style={{
          background: '#8B5CF6',
          filter: 'blur(100px)',
        }}
      />

      {/* Main purple radial glow behind headline */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 78% 52% at 50% 30%, rgba(139,92,246,0.32) 0%, rgba(139,92,246,0.12) 30%, transparent 70%)',
     
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-8">
 
 
        {/* Badge - lighter subtitle text */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/[0.08] backdrop-blur mb-8">
          <span className="text-purple-300">✦</span>
          <span className="text-xs text-purple-300 tracking-widest">Premium Web Development & AI Integration</span>
     
        </div>

        {/* Headline */}
        <h1 
          className="font-black text-[2.5rem] sm:text-[3.5rem] lg:text-[5rem] tracking-tight leading-[1] text-white max-w-5xl mx-auto"
     
          style={{
            filter: 'drop-shadow(0 0 40px rgba(139,92,246,0.3))',
          }}
        >
          We Build Websites That
          <br />
          Mean Business.
        </h1>

        {/* Subheading - lighter color */}
        <p className="text-[#B4B4B4] text-lg font-medium max-w-2xl mx-auto mt-6 leading-relaxed">
          Premium web design and development for businesses that refuse to be invisible online. Delivered in 10 days. Fixed pricing. No surprises.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#contact"
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-medium px-8 py-3 rounded-md text-sm transition-colors"
          >
            Start a Project →
          </a>
          <a
            href="#work"
            className="bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/[0.08] text-white px-8 py-3 rounded-md text-sm transition-all"
          >
            See Our Work
          </a>
        </div>

        {/* Trust Strip - brighter text for readability */}
        <p className="text-sm text-[#D4D4D4] mt-12 font-medium">
          ⚡ 10-Day Delivery  ·  Fixed Pricing  ·  Built to Convert
        </p>

        {/* Code Terminal with scrolling animation */}
        <div 
          className="mt-10 max-w-3xl mx-auto bg-[#0A0A0A] rounded-xl overflow-hidden border border-purple-500/20"
          style={{
            boxShadow: '0 0 100px rgba(139,92,246,0.2), 0 0 0 1px rgba(139,92,246,0.08)',
          }}
        >
          {/* Terminal Top Bar */}
          <div className="bg-[#111111] px-4 py-2.5 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
            <span className="text-[#71717A] text-xs ml-4 font-mono">luvio-studio/components/hero.tsx</span>
          </div>

          {/* Code Content - Scrolling Animation */}
          <ScrollingCode />

          {/* Bottom Status Bar */}
          <div className="bg-[#8B5CF6] px-4 py-1.5">
            <span className="text-xs text-white/80">
              ✓ Compiled successfully  ·  localhost:3000  ·  Next.js 14  ·  Tailwind CSS
            </span>
          </div>
        </div>
        
        {/* Gap before marquee */}
        <div className="h-10" />
      </div>
    </section>
  )
}

function ScrollingCode() {
  const scrollRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    
    let scrollPos = 0
    const scrollHeight = container.scrollHeight - container.clientHeight
    
    const interval = setInterval(() => {
      scrollPos += 0.5
      if (scrollPos >= scrollHeight) {
        scrollPos = 0
      }
      container.scrollTop = scrollPos
    }, 50)
    
    return () => clearInterval(interval)
  }, [])
  
  return (
    <div 
      ref={scrollRef}
      className="px-6 py-4 text-left font-mono text-sm leading-relaxed h-[200px] overflow-hidden"
    >
      <CodeLine><Keyword>import</Keyword> {'{'} <ComponentName>motion</ComponentName> {'}'} <Keyword>from</Keyword> <String>&quot;framer-motion&quot;</String></CodeLine>
      <CodeLine><Keyword>import</Keyword> {'{'} <ComponentName>Button</ComponentName> {'}'} <Keyword>from</Keyword> <String>&quot;@/components/ui&quot;</String></CodeLine>
      <CodeLine><Keyword>import</Keyword> {'{'} <ComponentName>cn</ComponentName> {'}'} <Keyword>from</Keyword> <String>&quot;@/lib/utils&quot;</String></CodeLine>
      <CodeLine>&nbsp;</CodeLine>
      <CodeLine><Keyword>export</Keyword> <Keyword>function</Keyword> <ComponentName>Hero</ComponentName>() {'{'}</CodeLine>
      <CodeLine>  <Keyword>const</Keyword> [isVisible, setIsVisible] = <ComponentName>useState</ComponentName>(<Keyword>true</Keyword>)</CodeLine>
      <CodeLine>&nbsp;</CodeLine>
      <CodeLine>  <Keyword>return</Keyword> (</CodeLine>
      <CodeLine>    <Tag>&lt;section</Tag> <ClassName>className</ClassName>=<ClassValue>&quot;min-h-screen&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>      <Tag>&lt;motion.div</Tag></CodeLine>
      <CodeLine>        <ClassName>initial</ClassName>={'{{ opacity: 0, y: 20 }}'}</CodeLine>
      <CodeLine>        <ClassName>animate</ClassName>={'{{ opacity: 1, y: 0 }}'}</CodeLine>
      <CodeLine>        <ClassName>transition</ClassName>={'{{ duration: 0.6 }}'}</CodeLine>
      <CodeLine>      <Tag>&gt;</Tag></CodeLine>
      <CodeLine>        <Tag>&lt;h1</Tag> <ClassName>className</ClassName>=<ClassValue>&quot;text-9xl font-black&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>          We Build Websites</CodeLine>
      <CodeLine>        <Tag>&lt;/h1&gt;</Tag></CodeLine>
      <CodeLine>        <Tag>&lt;p</Tag> <ClassName>className</ClassName>=<ClassValue>&quot;text-xl text-muted&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>          That Mean Business.</CodeLine>
      <CodeLine>        <Tag>&lt;/p&gt;</Tag></CodeLine>
      <CodeLine>      <Tag>&lt;/motion.div&gt;</Tag></CodeLine>
      <CodeLine>&nbsp;</CodeLine>
      <CodeLine>      <Tag>&lt;div</Tag> <ClassName>className</ClassName>=<ClassValue>&quot;flex gap-4 mt-8&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>        <Tag>&lt;Button</Tag> <ClassName>variant</ClassName>=<ClassValue>&quot;primary&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>          Start a Project</CodeLine>
      <CodeLine>        <Tag>&lt;/Button&gt;</Tag></CodeLine>
      <CodeLine>        <Tag>&lt;Button</Tag> <ClassName>variant</ClassName>=<ClassValue>&quot;outline&quot;</ClassValue><Tag>&gt;</Tag></CodeLine>
      <CodeLine>          See Our Work</CodeLine>
      <CodeLine>        <Tag>&lt;/Button&gt;</Tag></CodeLine>
      <CodeLine>      <Tag>&lt;/div&gt;</Tag></CodeLine>
      <CodeLine>    <Tag>&lt;/section&gt;</Tag></CodeLine>
      <CodeLine>  )</CodeLine>
      <CodeLine>{'}'}</CodeLine>
      <CodeLine>&nbsp;</CodeLine>
      <CodeLine><Comment>// Premium web development</Comment></CodeLine>
      <CodeLine><Comment>// AI-powered tools with expert refinement</Comment></CodeLine>
      <CodeLine><Comment>// Delivered in 10 days</Comment></CodeLine>
    </div>
  )
}

function CodeLine({ children }: { children: React.ReactNode }) {
  return <div className="text-[#71717A]">{children}</div>
}

function Keyword({ children }: { children: React.ReactNode }) {
  return <span className="text-[#A78BFA]">{children}</span>
}

function ComponentName({ children }: { children: React.ReactNode }) {
  return <span className="text-[#60A5FA]">{children}</span>
}

function String({ children }: { children: React.ReactNode }) {
  return <span className="text-[#34D399]">{children}</span>
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="text-[#F472B6]">{children}</span>
}

function ClassName({ children }: { children: React.ReactNode }) {
  return <span className="text-[#60A5FA]">{children}</span>
}

function ClassValue({ children }: { children: React.ReactNode }) {
  return <span className="text-[#FCD34D]">{children}</span>
}

function Comment({ children }: { children: React.ReactNode }) {
  return <span className="text-[#6B7280]">{children}</span>
}
