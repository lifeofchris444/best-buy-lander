"use client";

import { Laptop, Tv, Home, ShoppingBag, Headphones, Speaker, Lightbulb, Gamepad2, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const features = [
  {
    icon: Laptop,
    secondaryIcon: Headphones,
    title: "Electronics & Devices",
    description:
      "Shop laptops, tablets, phones, headphones, and top tech products.",
  },
  {
    icon: Tv,
    secondaryIcon: Speaker,
    title: "TVs & Home Entertainment",
    description:
      "Upgrade your setup with TVs, sound systems, and streaming devices.",
  },
  {
    icon: Home,
    secondaryIcon: Lightbulb,
    title: "Appliances & Home Tech",
    description:
      "Browse smart home devices, appliances, and everyday essentials.",
  },
  {
    icon: ShoppingBag,
    secondaryIcon: Gamepad2,
    title: "Accessories & More",
    description:
      "Get chargers, cables, gaming gear, and must-have add-ons.",
  },
];

export function Features() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="features" ref={sectionRef} className="py-12 sm:py-16 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-10 sm:mb-12 transition-all duration-700 ease-out ${
            sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-sm font-semibold text-[#0046be] uppercase tracking-widest">
            Unlock Rewards
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mt-3 max-w-2xl mx-auto text-balance">
            What You Can Do With Your $1500 Best Buy Gift Card
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-background border border-border/60 rounded-3xl overflow-hidden hover:border-[#0046be]/40 transition-all duration-500 hover:shadow-2xl hover:shadow-[#0046be]/10 touch-card ${
                sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: sectionVisible ? `${150 + index * 100}ms` : "0ms",
                transitionProperty: "opacity, transform, border-color, box-shadow",
                transitionDuration: "600ms, 600ms, 500ms, 500ms",
              }}
            >
              {/* Icon composition area - consistent soft blue tint for all cards */}
              <div className="relative h-48 bg-[#0046be]/[0.06] overflow-hidden">
                {/* Main icon with subtle float */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-20 h-20 bg-background border border-[#0046be]/20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-[#0046be]/40 transition-all duration-500 animate-float-slow">
                    <feature.icon className="w-10 h-10 text-[#0046be]" strokeWidth={1.5} />
                  </div>
                </div>
                
                {/* Secondary decorative icons with floating - all blue */}
                <div className="absolute top-6 right-8 animate-float" style={{ animationDelay: "0.5s" }}>
                  <div className="w-10 h-10 bg-[#0046be]/10 rounded-xl flex items-center justify-center rotate-12">
                    <feature.secondaryIcon className="w-5 h-5 text-[#0046be]" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="absolute bottom-6 left-8 animate-float" style={{ animationDelay: "1s" }}>
                  <div className="w-8 h-8 bg-[#0046be]/10 rounded-lg flex items-center justify-center -rotate-6">
                    <Sparkles className="w-4 h-4 text-[#0046be]" strokeWidth={1.5} />
                  </div>
                </div>
                
                {/* Decorative circles - subtle blue tint */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#0046be]/[0.08] rounded-full" />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#0046be]/[0.05] rounded-full" />
              </div>

              {/* Content */}
              <div className="relative p-6 sm:p-8 pt-8 sm:pt-10">
                <div className="w-14 h-14 bg-[#0046be]/10 border border-[#0046be]/20 rounded-2xl flex items-center justify-center mb-6 -mt-14 relative z-10 shadow-lg group-hover:bg-[#0046be] group-hover:border-[#0046be] transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-[#0046be] group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
