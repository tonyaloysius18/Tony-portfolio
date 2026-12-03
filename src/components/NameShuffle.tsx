import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const START = ["y", "n", "o", "t"];
const END = [...START].reverse();

const SYMBOLS = ["{", "}", "<", ">", "/", ";", "0", "1", "#"];

/** Wait before the first glitch, then how long each name rests in the loop. */
const FIRST_HOLD_MS = 1000;
const TONY_HOLD_MS = 5000;
const YNOT_HOLD_MS = 2000;
const GLITCH_MS = 1200;
/** How often the jitter and symbols change. */
const FRAME_MS = 70;

// Light tints of the site's two purples (#b600a8 and #7621b0), each with a soft halo.
const PURPLE = { color: "#e3a6dd", textShadow: "0 0 0.14em rgba(182, 0, 168, 0.55)" };
const VIOLET = { color: "#c3a8e6", textShadow: "0 0 0.14em rgba(118, 33, 176, 0.6)" };

/** The font's own kerning (in em), which is lost once each letter is a separate element. */
const KERN: Record<string, number> = { to: -0.0093, ot: -0.0083, "y.": -0.1524, "t.": -0.1421 };

const kern = (pair: string) => ({ marginLeft: `${KERN[pair] ?? 0}em` });

// The side padding keeps tight letter-spacing from clipping glyphs.
const PIECE = "hero-heading inline-block -mx-[0.02em] px-[0.02em]";
// Drawn with generated content, so the effect never becomes part of the heading's text.
const LAYER =
  "pointer-events-none absolute inset-0 flex justify-center before:content-[attr(data-char)]";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Repeatable pseudo-random number between 0 and 1. */
function noise(frame: number, letter: number, channel: number) {
  const x = Math.sin((frame + 1) * (letter + 2) * channel * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Glitches from "ynot" to "tony" and back, for as long as the page is open.
 * `offsets` is how far (px) each resting letter has to travel to reach its
 * mirrored place, measured just before the glitch begins.
 */
function useGlitch(disabled: boolean) {
  const slots = useRef<(HTMLSpanElement | null)[]>([]);
  /** Number of swaps so far: even rests on "ynot", odd on "tony". */
  const [swaps, setSwaps] = useState(0);
  const [elapsed, setElapsed] = useState(-1);
  const [offsets, setOffsets] = useState<number[]>([]);

  useEffect(() => {
    if (disabled) return;

    const hold = swaps === 0 ? FIRST_HOLD_MS : swaps % 2 === 1 ? TONY_HOLD_MS : YNOT_HOLD_MS;
    let frame = 0;
    const timer = window.setTimeout(() => {
      const widths = START.map((_, i) => slots.current[i]?.offsetWidth ?? 0);
      const sum = (list: number[]) => list.reduce((total, width) => total + width, 0);
      setOffsets(widths.map((_, i) => sum(widths.slice(i + 1)) - sum(widths.slice(0, i))));

      const startedAt = performance.now();
      const tick = () => {
        const now = performance.now() - startedAt;
        if (now < GLITCH_MS) {
          setElapsed(now);
          frame = requestAnimationFrame(tick);
        } else {
          setElapsed(-1);
          setSwaps((count) => count + 1);
        }
      };
      tick();
    }, hold);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [disabled, swaps]);

  return { slots, swaps, elapsed, offsets };
}

/** "hi, i'm ynot." (or the French intro) and "hi, i'm tony." glitching into each other, each letter crossing to its new place. */
export default function NameShuffle({ intro }: { intro: string }) {
  const reduceMotion = Boolean(useReducedMotion());
  const { slots, swaps, elapsed, offsets } = useGlitch(reduceMotion);

  const glitching = !reduceMotion && elapsed >= 0;
  // With reduced motion the name simply reads "tony".
  const letters = reduceMotion || swaps % 2 === 1 ? END : START;

  const progress = glitching ? elapsed / GLITCH_MS : 0;
  const travel = ease(clamp((progress - 0.2) / 0.6));
  const strength = Math.sin(Math.PI * progress);
  const frame = Math.floor(Math.max(elapsed, 0) / FRAME_MS);

  return (
    <span aria-hidden="true">
      <span className={PIECE}>{intro}</span>{" "}
      {letters.map((letter, i) => {
        const jitter = glitching ? (noise(frame, i, 1) - 0.5) * 0.5 * strength : 0;
        const swapped = glitching && noise(frame, i, 2) < 0.4 * strength;
        const symbol = SYMBOLS[Math.floor(noise(frame, i, 3) * SYMBOLS.length)];
        const char = swapped ? symbol : letter;
        const shift = glitching ? (offsets[i] ?? 0) * travel : 0;

        return (
          <span
            key={letter}
            ref={(node) => {
              slots.current[i] = node;
            }}
            className="relative inline-block"
            style={{
              ...kern(`${letters[i - 1] ?? ""}${letter}`),
              transform: glitching ? `translateX(calc(${shift}px + ${jitter}em))` : undefined,
            }}
          >
            {glitching && (
              <>
                <span
                  className={LAYER}
                  data-char={char}
                  style={{ ...PURPLE, transform: "translateX(-0.06em)", opacity: 0.4 }}
                />
                <span
                  className={LAYER}
                  data-char={char}
                  style={{ ...VIOLET, transform: "translateX(0.06em)", opacity: 0.4 }}
                />
              </>
            )}
            {/* Stays in the layout while a symbol covers it, so the widths hold. */}
            <span className={`${PIECE} relative ${swapped ? "invisible" : ""}`}>{letter}</span>
            {swapped && (
              <span className={LAYER} data-char={symbol} style={PURPLE} />
            )}
          </span>
        );
      })}
      <span className="inline-block" style={kern(`${letters[letters.length - 1]}.`)}>
        <span className={PIECE}>.</span>
      </span>
    </span>
  );
}
