import { SoundSwitch } from "@/components/app/SoundSwitch"
import { Wordmark } from "@/components/app/Wordmark"
import { getPlatform } from "@/lib/platform"
import { cn } from "@/lib/utils"

// В узком окне навигация — панель снизу (BottomNav), кнопка сайдбара не нужна.
export default function TitleBar({ className, transparent }: { className?: string; transparent?: boolean }) {
    const platform = getPlatform()
    const soundPosition =
        platform === "windows"
            ? "top-0 h-[var(--titlebar-height)] start-2.5 md:start-auto md:end-[7.25rem]"
            : platform === "darwin"
              ? "top-0 bottom-[5px] right-2.5"
              : "top-0 bottom-[5px] end-2.5"

    return (
        <div
            className={cn(
                "prdim-titlebar relative min-h-[2.4rem] flex items-center justify-center px-3 pb-1.5 select-none",
                transparent ? "bg-transparent" : "bg-sidebar",
                className,
            )}
            style={{ "--wails-draggable": "drag" } as React.CSSProperties}
        >
            <Wordmark compact className="md:hidden" />
            <div
                className={cn("absolute flex items-center", soundPosition)}
                style={{ "--wails-draggable": "no-drag" } as React.CSSProperties}
            >
                <SoundSwitch />
            </div>
        </div>
    )
}
