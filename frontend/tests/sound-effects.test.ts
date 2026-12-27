import { describe, expect, test } from "bun:test"
import { classifyConnectionSound, SoundEffects } from "../src/lib/sound-effects"

describe("classifyConnectionSound", () => {
    test("triggers a fart only when entering a connected state", () => {
        expect(classifyConnectionSound("connecting", "connected", null, null)).toBe("fart")
        expect(classifyConnectionSound("connecting", "connected_no_internet", null, null)).toBe("fart")
        expect(classifyConnectionSound("disconnected", "connected", null, null)).toBe("fart")
        expect(classifyConnectionSound("connected", "connected_no_internet", null, null)).toBeNull()
        expect(classifyConnectionSound("connected_no_internet", "connected", null, null)).toBeNull()
        expect(classifyConnectionSound("connected", "connected", null, null)).toBeNull()
    })

    test("triggers whistles for connecting, disconnecting, and new errors", () => {
        expect(classifyConnectionSound("disconnected", "connecting", null, null)).toBe("connecting")
        expect(classifyConnectionSound("connected", "disconnected", null, null)).toBe("disconnected")
        expect(classifyConnectionSound("disconnecting", "disconnected", null, null)).toBe("disconnected")
        expect(classifyConnectionSound("connecting", "disconnected", null, "handshake failed")).toBe("error")
        expect(classifyConnectionSound("disconnected", "disconnected", "handshake failed", "handshake failed")).toBeNull()
        expect(classifyConnectionSound("disconnected", "error", null, null)).toBe("error")
        expect(classifyConnectionSound("connecting", "disconnected", null, null)).toBeNull()
    })
})

describe("SoundEffects", () => {
    test("handles headless environments and mute toggling safely", () => {
        const sounds = new SoundEffects(false)
        expect(sounds.isMuted()).toBe(false)
        expect(() => sounds.activate()).not.toThrow()
        expect(() => sounds.whistle("click")).not.toThrow()
        expect(() => sounds.connection("fart")).not.toThrow()

        sounds.setMuted(true)
        expect(sounds.isMuted()).toBe(true)
        expect(() => sounds.whistle("hover")).not.toThrow()
        expect(() => sounds.close()).not.toThrow()
    })
})
