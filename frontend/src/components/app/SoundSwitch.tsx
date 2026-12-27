import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { t } from "@/i18n"
import { classifyConnectionSound, SoundEffects } from "@/lib/sound-effects"
import { useVPNStore } from "@/stores/vpnStore"

const STORAGE_KEY = "prdim.muted"
const INTERACTIVE_SELECTOR = [
    "button",
    "a[href]",
    "[role='button']",
    "[role='switch']",
    "[role='tab']",
    "[role='menuitem']",
    "[role='radio']",
    "input",
    "select",
    "summary",
    "[data-slot='sidebar-menu-button']",
].join(", ")

function readMuted(): boolean {
    try {
        return window.localStorage.getItem(STORAGE_KEY) === "1"
    } catch {
        return false
    }
}

function writeMuted(muted: boolean): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, muted ? "1" : "0")
    } catch {
        // Storage can be blocked in restricted webview contexts.
    }
}

function findInteractive(target: EventTarget | null): Element | null {
    if (!(target instanceof Element)) return null
    const element = target.closest(INTERACTIVE_SELECTOR)
    if (!element) return null
    if (element.closest("[data-sound-switch]")) return null
    if (element.matches(":disabled, [aria-disabled='true']")) return null
    return element
}

export function SoundSwitch() {
    const [muted, setMuted] = useState(readMuted)
    const soundsRef = useRef<SoundEffects | null>(null)

    useEffect(() => {
        const sounds = new SoundEffects(readMuted())
        soundsRef.current = sounds

        let lastHovered: Element | null = null
        let lastPointerDownAt = 0

        const onPointerDown = (event: PointerEvent) => {
            lastPointerDownAt = performance.now()
            if (findInteractive(event.target)) {
                sounds.activate()
            }
        }

        const onClick = (event: MouseEvent) => {
            if (!findInteractive(event.target)) return
            sounds.activate()
            sounds.whistle("click")
        }

        const onPointerOver = (event: PointerEvent) => {
            const element = findInteractive(event.target)
            if (!element) {
                lastHovered = null
                return
            }
            if (element === lastHovered) return
            lastHovered = element
            sounds.whistle("hover")
        }

        const onFocusIn = (event: FocusEvent) => {
            if (performance.now() - lastPointerDownAt < 250) return
            if (!findInteractive(event.target)) return
            sounds.whistle("hover")
        }

        const onWheel = (event: WheelEvent) => {
            if (Math.abs(event.deltaY) < 4 && Math.abs(event.deltaX) < 4) return
            sounds.whistle("scroll")
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Enter" && event.key !== " ") return
            if (findInteractive(event.target)) {
                sounds.activate()
            }
        }

        document.addEventListener("pointerdown", onPointerDown, true)
        document.addEventListener("click", onClick, true)
        document.addEventListener("pointerover", onPointerOver, true)
        document.addEventListener("focusin", onFocusIn, true)
        window.addEventListener("wheel", onWheel, { capture: true, passive: true })
        document.addEventListener("keydown", onKeyDown, true)

        const unsubscribe = useVPNStore.subscribe((state, prev) => {
            const cue = classifyConnectionSound(prev.status, state.status, prev.error, state.error)
            if (cue) {
                sounds.connection(cue)
            }
        })

        return () => {
            unsubscribe()
            document.removeEventListener("pointerdown", onPointerDown, true)
            document.removeEventListener("click", onClick, true)
            document.removeEventListener("pointerover", onPointerOver, true)
            document.removeEventListener("focusin", onFocusIn, true)
            window.removeEventListener("wheel", onWheel, true)
            document.removeEventListener("keydown", onKeyDown, true)
            sounds.close()
            if (soundsRef.current === sounds) {
                soundsRef.current = null
            }
        }
    }, [])

    const toggle = () => {
        const nextMuted = !muted
        setMuted(nextMuted)
        writeMuted(nextMuted)

        const sounds = soundsRef.current
        if (!sounds) return
        sounds.setMuted(nextMuted)
        if (!nextMuted) {
            sounds.activate()
            sounds.whistle("click")
        }
    }

    const label = muted ? t("layout.sound.enable") : t("layout.sound.mute")

    return (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            data-sound-switch
            data-window-control
            aria-pressed={!muted}
            aria-label={label}
            title={label}
            onClick={toggle}
            className="h-7 w-7 text-muted-foreground hover:bg-muted hover:text-foreground"
            style={{ "--wails-draggable": "no-drag" } as React.CSSProperties}
        >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </Button>
    )
}
