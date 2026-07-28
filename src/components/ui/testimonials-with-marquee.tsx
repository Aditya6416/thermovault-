import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { TestimonialCard, TestimonialAuthor } from "@/components/ui/testimonial-card"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface TestimonialsSectionProps {
  title: string
  description: string
  testimonials: Array<{
    author: TestimonialAuthor
    text: string
    rating?: number
    verified?: boolean
    href?: string
  }>
  className?: string
}

export function TestimonialsSection({ 
  title,
  description,
  testimonials,
  className 
}: TestimonialsSectionProps) {
  const [offset, setOffset] = useState(0)

  return (
    <section 
      className={cn(
        "text-zinc-50 py-16 sm:py-24 px-0 border-y border-white/5",
        className
      )}
      style={{ background: "linear-gradient(135deg, #071628 0%, #0C2340 60%, #0d2d54 100%)" }}
    >
      <div className="mx-auto flex max-w-container flex-col items-center gap-4 text-center sm:gap-12">
        <div className="flex flex-col items-center gap-4 px-4 sm:gap-6">
          <h2 className="max-w-[720px] text-3xl font-extrabold leading-tight sm:text-4xl text-white font-display">
            {title}
          </h2>
          <p className="text-sm max-w-[600px] font-normal text-zinc-400 sm:text-base">
            {description}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div 
            style={{ transform: `translateX(${offset}px)` }} 
            className="transition-transform duration-500 ease-out w-full flex flex-col items-center"
          >
            <div 
              style={{ '--gap': '1rem', '--duration': '10s' } as React.CSSProperties}
              className="group flex overflow-hidden p-2 flex-row"
            >
              <div 
                style={{ gap: 'var(--gap)' }}
                className="flex shrink-0 justify-around animate-marquee-right flex-row group-hover:[animation-play-state:paused]"
              >
                {testimonials.map((testimonial, i) => (
                  <TestimonialCard 
                    key={i}
                    {...testimonial}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#071628] to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-[#0d2d54] to-transparent sm:block" />
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-4 mt-4">
          <button 
            onClick={() => setOffset(prev => prev + 336)} // 320px card + 16px (1rem) gap
            className="flex items-center justify-center w-8 h-8 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button 
            onClick={() => setOffset(prev => prev - 336)}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Next"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
