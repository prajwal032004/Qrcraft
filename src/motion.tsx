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
      if (document.querySelector(".art")) {
        gsap.to(".orbit", {
          yPercent: 15,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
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
      if (matchMedia("(hover:hover)").matches)
        document.querySelectorAll<HTMLElement>(".magnet,.art").forEach((el) => {
          const deck = el.querySelector(".deck"),
            target = deck || el;
          const x = gsap.quickTo(target, deck ? "rotationY" : "x", {
              duration: 0.42,
            }),
            y = gsap.quickTo(target, deck ? "rotationX" : "y", {
              duration: 0.42,
            });
          el.addEventListener(
            "pointermove",
            (e) => {
              const r = el.getBoundingClientRect();
              x(((e.clientX - r.left) / r.width - 0.5) * 10);
              y(((e.clientY - r.top) / r.height - 0.5) * (deck ? -10 : 6));
            },
            { signal: controller.signal },
          );
          el.addEventListener(
            "pointerleave",
            () => {
              x(0);
              y(0);
            },
            { signal: controller.signal },
          );
        });
      return () => {
        controller.abort();
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
