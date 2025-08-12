"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-lg p-1">
      <Button
        variant={language === "bg" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("bg")}
        className={`text-xs font-medium transition-all ${
          language === "bg"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-white hover:bg-white/20 hover:text-white"
        }`}
      >
        БГ
      </Button>
      <Button
        variant={language === "el" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("el")}
        className={`text-xs font-medium transition-all ${
          language === "el"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-white hover:bg-white/20 hover:text-white"
        }`}
      >
        ΕΛ
      </Button>
    </div>
  )
}
