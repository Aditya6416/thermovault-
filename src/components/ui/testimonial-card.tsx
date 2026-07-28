import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

export interface TestimonialAuthor {
  name: string
  handle: string
  avatar: string
}

export interface TestimonialCardProps {
  author: TestimonialAuthor
  text: string
  rating?: number
  verified?: boolean
  href?: string
  className?: string
}

export function TestimonialCard({ 
  author,
  text,
  rating = 5,
  verified = true,
  href,
  className
}: TestimonialCardProps) {
  const Card = href ? 'a' : 'div'
  
  return (
    <Card
      {...(href ? { href } : {} as any)}
      className={cn(
        "flex flex-col rounded-3xl text-start",
        "p-6 sm:p-8",
        "w-[420px] max-w-[420px] sm:w-[460px] sm:max-w-[460px] shrink-0",
        "transition-all duration-300 relative",
        className
      )}
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
      }}
    >
      {/* Rating Row */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-transparent" />
        ))}
        <span className="ml-2 text-xs font-mono font-bold text-amber-400">
          {rating.toFixed(1)}
        </span>
      </div>

      {/* Quote & Text */}
      <div className="relative mb-6">
        <span className="absolute -top-6 -left-2 text-6xl font-serif leading-none select-none text-blue-500/10">
          &ldquo;
        </span>
        <p className="relative text-sm sm:text-base text-zinc-100 leading-relaxed font-light pl-6">
          {text}
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10 w-full mb-6" />

      {/* Author Row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border border-white/15">
            <AvatarImage src={author.avatar} alt={author.name} />
          </Avatar>
          <div className="flex flex-col items-start">
            <h4 className="text-sm sm:text-base font-bold text-white leading-none">
              {author.name}
            </h4>
            <p className="text-xs text-zinc-500 font-mono mt-1">
              {author.handle.startsWith("@") ? author.handle.substring(1) : author.handle}
            </p>
          </div>
        </div>

        {/* Verified Badge */}
        {verified && (
          <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[9px] font-bold text-green-400 uppercase tracking-wider font-mono">
              Verified
            </span>
          </div>
        )}
      </div>
    </Card>
  )
}
