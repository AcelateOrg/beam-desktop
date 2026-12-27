import { Fan } from "lucide-react"
import serbia from "flag-icons/flags/4x3/rs.svg"
import { APP_NAME } from "@/lib/identity"
import { cn } from "@/lib/utils"

export function Wordmark({ compact = false, className }: { compact?: boolean; className?: string }) {
    return (
        <span
            className={cn("prdim-wordmark", compact && "prdim-wordmark-compact", className)}
            lang="sr-Cyrl"
            dir="ltr"
        >
            <Fan className="prdim-rotor" aria-hidden="true" />
            <img src={serbia} alt="" aria-hidden="true" width={40} height={30} draggable={false} />
            <strong>{APP_NAME}</strong>
            <Fan className="prdim-rotor" aria-hidden="true" />
        </span>
    )
}
