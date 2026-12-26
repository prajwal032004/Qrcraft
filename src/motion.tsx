"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.14,
        allowNestedScroll: true,
        prevent: (el) => !!el.closest("dialog,textarea,.scroll"),
      });
      lenis.on("scroll", ScrollTrigger.update);
      document.querySelectorAll(".reveal").forEach((el) =>
        gsap.from(el.children, {
          opacity: 0.84,
          y: 12,
          stagger: 0.04,
          duration: 0.42,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 97%", once: true },
        }),
      );
      const controller = new AbortController();
      // The hero prints drift with the pointer; site.css sets each one's depth.
      const art = document.querySelector<HTMLElement>(".art");
      if (art && matchMedia("(hover:hover)").matches) {
        const drift = (x: number, y: number) => {
          art.style.setProperty("--mx", x.toFixed(3));
          art.style.setProperty("--my", y.toFixed(3));
        };
        art.addEventListener(
          "pointermove",
          (e) => {
            const r = art.getBoundingClientRect();
            drift(
              (e.clientX - r.left) / r.width - 0.5,
              (e.clientY - r.top) / r.height - 0.5,
            );
          },
          { signal: controller.signal },
        );
        art.addEventListener("pointerleave", () => drift(0, 0), {
          signal: controller.signal,
        });
      }
      return () => {
        controller.abort();
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
