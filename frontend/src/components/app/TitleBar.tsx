import { Wordmark } from "@/components/app/Wordmark"
import { cn } from "@/lib/utils"

// В узком окне навигация — панель снизу (BottomNav), кнопка сайдбара не нужна.
export default function TitleBar({ className, transparent }: { className?: string; transparent?: boolean }) {
    return (
        <div
            className={cn(
                "prdim-titlebar min-h-[2.4rem] flex items-center justify-center px-3 pb-1.5 select-none",
                transparent ? "bg-transparent" : "bg-sidebar",
                className,
            )}
            style={{ "--wails-draggable": "drag" } as React.CSSProperties}
        >
            <Wordmark compact className="md:hidden" />
        </div>
    )
}
