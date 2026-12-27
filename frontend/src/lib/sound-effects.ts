import type { VPNStatus } from "@/types/api"

export type WhistleKind = "hover" | "click" | "scroll" | "connecting" | "disconnected" | "error"
export type ConnectionCue = "fart" | "connecting" | "disconnected" | "error"

interface WhistleRecipe {
    readonly frequencies: readonly number[]
    readonly duration: number
    readonly gain: number
    readonly cooldownMs: number
}

const WHISTLES: Record<WhistleKind, WhistleRecipe> = {
    hover:        { frequencies: [660, 880],       duration: 0.055, gain: 0.045, cooldownMs: 85 },
    click:        { frequencies: [540, 960],       duration: 0.08,  gain: 0.075, cooldownMs: 45 },
    scroll:       { frequencies: [420, 620],       duration: 0.05,  gain: 0.04,  cooldownMs: 140 },
    connecting:   { frequencies: [380, 740, 1080], duration: 0.24,  gain: 0.08,  cooldownMs: 250 },
    disconnected: { frequencies: [840, 520, 310],  duration: 0.22,  gain: 0.075, cooldownMs: 250 },
    error:        { frequencies: [420, 290, 210],  duration: 0.28,  gain: 0.09,  cooldownMs: 250 },
}

const isConnectedStatus = (status: VPNStatus): boolean =>
    status === "connected" || status === "connected_no_internet"

/** Maps a VPN store transition to the cue that should sound, or null if silent. */
export function classifyConnectionSound(
    prevStatus: VPNStatus,
    nextStatus: VPNStatus,
    prevError: string | null,
    nextError: string | null,
): ConnectionCue | null {
    if (nextError && nextError !== prevError) return "error"
    if (nextStatus === prevStatus) return null
    if (isConnectedStatus(nextStatus) && !isConnectedStatus(prevStatus)) return "fart"
    if (nextStatus === "connecting") return "connecting"
    if (nextStatus === "error") return "error"
    if (nextStatus === "disconnected" && (isConnectedStatus(prevStatus) || prevStatus === "disconnecting")) {
        return "disconnected"
    }
    return null
}

function getAudioContextConstructor(): typeof AudioContext | null {
    if (typeof window === "undefined") return null
    const ctor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    return typeof ctor === "function" ? ctor : null
}

function playWhistle(context: AudioContext, recipe: WhistleRecipe): void {
    const now = context.currentTime
    const end = now + recipe.duration

    const main = context.createOscillator()
    const overtone = context.createOscillator()
    const overtoneGain = context.createGain()
    const envelope = context.createGain()

    main.type = "sine"
    overtone.type = "triangle"

    const [startFreq, ...rest] = recipe.frequencies
    main.frequency.setValueAtTime(startFreq, now)
    overtone.frequency.setValueAtTime(startFreq * 2, now)

    rest.forEach((freq, index) => {
        const at = now + (recipe.duration * (index + 1)) / rest.length
        main.frequency.exponentialRampToValueAtTime(freq, at)
        overtone.frequency.exponentialRampToValueAtTime(freq * 2, at)
    })

    overtoneGain.gain.setValueAtTime(0.16, now)
    envelope.gain.setValueAtTime(0.0001, now)
    envelope.gain.exponentialRampToValueAtTime(recipe.gain, now + Math.min(0.015, recipe.duration * 0.25))
    envelope.gain.exponentialRampToValueAtTime(0.0001, end)

    main.connect(envelope)
    overtone.connect(overtoneGain)
    overtoneGain.connect(envelope)
    envelope.connect(context.destination)

    main.start(now)
    overtone.start(now)
    main.stop(end + 0.01)
    overtone.stop(end + 0.01)
}

/** Synthesizes a comical low-frequency raspberry burst into a Web Audio buffer. */
function playFart(context: AudioContext): void {
    const duration = 0.52
    const sampleRate = context.sampleRate
    const length = Math.max(1, Math.floor(sampleRate * duration))
    const buffer = context.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    let phase = 0
    let flutterPhase = 0
    let seed = 0x51a7f319

    for (let i = 0; i < length; i++) {
        const t = i / length
        // Deterministic fast PRNG so noise stays lightweight and predictable.
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        const noise = (seed / 0xffffffff) * 2 - 1

        // Fundamental pitch sags downward with a rapid cheek-flutter modulation.
        const pitch = 56 - 28 * Math.pow(t, 0.72) + Math.sin(t * 24) * 5.5
        phase += (2 * Math.PI * pitch) / sampleRate

        const flutterRate = 28 - 11 * t
        flutterPhase += (2 * Math.PI * flutterRate) / sampleRate
        const flutter = 0.58 + 0.42 * Math.sin(flutterPhase)

        const buzz =
            Math.sin(phase) +
            0.55 * Math.sin(phase * 2) +
            0.35 * Math.sin(phase * 3) +
            0.2 * Math.sin(phase * 5)

        const attack = Math.min(1, t / 0.04)
        const release = Math.pow(Math.max(0, 1 - t), 0.75)
        const sputter = Math.tanh(buzz * 1.45 + noise * 0.45)

        data[i] = sputter * flutter * attack * release
    }

    const now = context.currentTime
    const source = context.createBufferSource()
    source.buffer = buffer

    const filter = context.createBiquadFilter()
    filter.type = "lowpass"
    filter.Q.setValueAtTime(3.2, now)
    filter.frequency.setValueAtTime(440, now)
    filter.frequency.exponentialRampToValueAtTime(165, now + duration)

    const gain = context.createGain()
    gain.gain.setValueAtTime(0.38, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(context.destination)

    source.start(now)
}

export class SoundEffects {
    private context: AudioContext | null = null
    private closed = false
    private muted = false
    private lastPlayed: Partial<Record<WhistleKind | "fart", number>> = {}
    private pendingResume: { priority: number; run: (context: AudioContext) => void } | null = null
    private resuming = false

    constructor(muted = false) {
        this.muted = muted
    }

    setMuted(muted: boolean): void {
        this.muted = muted
        if (muted) {
            this.pendingResume = null
        }
    }

    isMuted(): boolean {
        return this.muted
    }

    /** Unlocks the Web Audio context from inside a user gesture handler. */
    activate(): void {
        if (this.closed || this.muted) return
        const context = this.ensureContext()
        if (!context || context.state === "running") return
        this.resumeContext(context)
    }

    whistle(kind: WhistleKind): void {
        if (this.muted || this.closed || isDocumentHidden()) return
        const recipe = WHISTLES[kind]
        if (!this.canPlay(kind, recipe.cooldownMs)) return
        const priority = kind === "click" ? 2 : kind === "hover" || kind === "scroll" ? 1 : 3
        this.withRunningContext(priority, (ctx) => playWhistle(ctx, recipe))
    }

    connection(cue: ConnectionCue): void {
        if (this.muted || this.closed || isDocumentHidden()) return
        if (cue === "fart") {
            if (!this.canPlay("fart", 400)) return
            this.withRunningContext(4, playFart)
            return
        }
        this.whistle(cue)
    }

    close(): void {
        this.closed = true
        this.pendingResume = null
        const context = this.context
        this.context = null
        if (context && context.state !== "closed") {
            void context.close().catch(() => {})
        }
    }

    private canPlay(key: WhistleKind | "fart", cooldownMs: number): boolean {
        const now = typeof performance !== "undefined" ? performance.now() : Date.now()
        const prev = this.lastPlayed[key] ?? -Infinity
        if (now - prev < cooldownMs) return false
        this.lastPlayed[key] = now
        return true
    }

    private ensureContext(): AudioContext | null {
        if (this.closed) return null
        if (this.context) return this.context
        const AudioCtor = getAudioContextConstructor()
        if (!AudioCtor) return null
        try {
            this.context = new AudioCtor()
        } catch {
            return null
        }
        return this.context
    }

    private withRunningContext(priority: number, run: (context: AudioContext) => void): void {
        const context = this.ensureContext()
        if (!context) return
        if (context.state === "running") {
            run(context)
            return
        }
        if (!this.pendingResume || priority >= this.pendingResume.priority) {
            this.pendingResume = { priority, run }
        }
        this.resumeContext(context)
    }

    private resumeContext(context: AudioContext): void {
        if (this.resuming || context.state !== "suspended") return
        this.resuming = true
        void context.resume()
            .then(() => {
                this.resuming = false
                const next = this.pendingResume
                this.pendingResume = null
                if (next && !this.closed && !this.muted && !isDocumentHidden() && context.state === "running") {
                    next.run(context)
                }
            })
            .catch(() => {
                this.resuming = false
                this.pendingResume = null
            })
    }
}

function isDocumentHidden(): boolean {
    return typeof document !== "undefined" && document.hidden
}
