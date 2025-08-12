"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <Button
        variant={language === "bg" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("bg")}
        className="h-8 px-2 text-sm font-medium"
      >
        БГ
      </Button>
      <Button
        variant={language === "el" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("el")}
        className="h-8 px-2 text-sm font-medium"
      >
        ΕΛ
      </Button>
    </div>
  )
}
