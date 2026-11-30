import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EIGNA_MUD_GRANULES } from "./components/Projects.jsx";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations(lenis) {
  // Sync Lenis with GSAP ScrollTrigger
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);
  }

  // 1. Hero Entrance & Line Unblur
  const hero = document.querySelector(".hero");
  if (hero) {
    setTimeout(() => {
      hero.setAttribute("data-hero-entrance", "complete");
      const heroLines = hero.querySelectorAll(".hero-line-reveal");
      gsap.fromTo(
        heroLines,
        { opacity: 0, y: 35, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.out",
        }
      );

      // Notify hero motion and text complete for HeroThread
      window.dispatchEvent(new Event("portfolio:hero-motion"));
      window.dispatchEvent(new Event("portfolio:hero-text-complete"));
    }, 600);
  }

  // 2. Kinetic Velocity Typography Parallax ([data-velocity-type])
  const velocityEls = gsap.utils.toArray("[data-velocity-type]");
  velocityEls.forEach((el) => {
    const heroParent = el.closest(".hero");
    const practice = el.closest(".practice-intro, .capability-heading");
    const about = el.closest(".about-heading, .contact-statement");
    const isReverse = el.dataset.direction === "reverse";

    const shiftAmount = heroParent
      ? 0.055 * window.innerWidth
      : el.clientWidth * (practice?.matches(".capability-heading") ? 0.04 : 0.08);

    gsap.fromTo(
      el,
      { x: 0 },
      {
        x: isReverse ? shiftAmount : -shiftAmount,
        ease: "none",
        scrollTrigger: {
          trigger: heroParent ?? practice ?? el,
          start: heroParent ? "top top" : about ? "top 65%" : "top 75%",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  // 3. Heading Reveals with Blur Filter ([data-heading-reveal])
  const headingReveals = gsap.utils.toArray("[data-heading-reveal]");
  headingReveals.forEach((heading) => {
    const lines = heading.querySelectorAll(".heading-line-reveal, .practice-line, span");
    if (lines.length > 0) {
      gsap.fromTo(
        lines,
        { opacity: 0, y: 28, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            once: true,
          },
        }
      );
    }
  });

  // 4. Standard Reveals ([data-reveal])
  const reveals = gsap.utils.toArray("[data-reveal]");
  reveals.forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });

  // 5. Project World Kickers, Descriptions & Explore Links
  const worldMeta = gsap.utils.toArray(".world-kicker, .world-description, .world-link");
  worldMeta.forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      }
    );
  });

  // 6. Project 01: Eigna Floorplan & Repair Badge Animation
  const eigna = document.getElementById("eigna");
  if (eigna) {
    const flat = eigna.querySelector(".eigna-flat");
    const repair = eigna.querySelector(".eigna-repair-details, .eigna-repair-desktop");
    const badge = eigna.querySelector(".eigna-completed");
    
    if (flat) {
      gsap.fromTo(
        flat,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: eigna,
            start: "top 65%",
            once: true,
          },
        }
      );

      const rearWheel = flat.querySelector(".eigna-rear-wheel");
      const sprayGrains = Array.from(flat.querySelectorAll(".eigna-mud-grain"));
      const applyWheelAndSpray = (progress) => {
        const p = gsap.utils.clamp(0, 1, progress);
        if (rearWheel) {
          gsap.set(rearWheel, { rotation: 540 * p });
        }
        if (sprayGrains.length) {
          const active = p <= 0.005 ? 0 : gsap.utils.clamp(0, 1, p / 0.03) * gsap.utils.clamp(0, 1, (1 - p) / 0.04);
          const cycles = 8.5;
          sprayGrains.forEach((el, idx) => {
            const g = EIGNA_MUD_GRANULES[idx];
            if (!g) return;
            const t = (p * cycles + g.phase) % 1;
            const x = g.x0 - g.vx * t;
            const y = g.y0 - g.vy * t + g.grav * t * t;
            const rot = g.rot0 + g.spin * t;
            const s = g.scale * (1 - 0.38 * t);
            const alphaIn = Math.min(1, t / 0.08);
            const alphaOut = Math.max(0, Math.min(1, (1 - t) / 0.35));
            const opacity = active * g.maxOpacity * alphaIn * alphaOut;
            el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${s.toFixed(2)})`);
            el.setAttribute("opacity", opacity.toFixed(3));
          });
        }
      };

      if (rearWheel || sprayGrains.length) {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) {
          applyWheelAndSpray(0);
        } else {
          const state = { p: 0 };
          applyWheelAndSpray(0);
          gsap.to(state, {
            p: 1,
            ease: "none",
            onUpdate: () => applyWheelAndSpray(state.p),
            scrollTrigger: {
              trigger: eigna,
              start: "top 90%",
              end: "bottom 15%",
              scrub: 0.15,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                state.p = self.progress;
                applyWheelAndSpray(self.progress);
              },
            },
          });
        }
      }
    }

    if (repair) {
      gsap.fromTo(
        repair,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: eigna,
            start: "top 55%",
            once: true,
          },
        }
      );
    }

    if (badge) {
      gsap.fromTo(
        badge,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: 0.4,
          scrollTrigger: {
            trigger: eigna,
            start: "top 50%",
            once: true,
          },
        }
      );
    }

    const gauge = eigna.querySelector(".eigna-gauge");
    if (gauge) {
      const speedNeedle = gauge.querySelector(".eigna-speed-needle");
      const rpmNeedle = gauge.querySelector(".eigna-rpm-needle");
      const speedValue = gauge.querySelector(".eigna-speed-value");
      const rpmValue = gauge.querySelector(".eigna-rpm-value");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const applyGauge = (progress) => {
        const p = gsap.utils.clamp(0, 1, progress);
        if (speedNeedle) {
          speedNeedle.setAttribute("transform", `rotate(${(-235.5 * (1 - p)).toFixed(2)} 96 103)`);
        }
        if (rpmNeedle) {
          rpmNeedle.setAttribute("transform", `rotate(${(-168.75 * (1 - p)).toFixed(2)} 274 103)`);
        }
        if (speedValue) {
          speedValue.textContent = String(Math.round(157 * p));
        }
        if (rpmValue) {
          const rpm = Math.round((7500 * p) / 10) * 10;
          rpmValue.textContent = rpm.toLocaleString("en-US");
        }
      };

      if (reducedMotion) {
        applyGauge(1);
      } else {
        const state = { p: 0 };
        applyGauge(0);
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => applyGauge(state.p),
          scrollTrigger: {
            trigger: gauge,
            start: "top 92%",
            end: "top 22%",
            scrub: 0.25,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              state.p = self.progress;
              applyGauge(self.progress);
            },
          },
        });
      }
    }

    const torque = eigna.querySelector(".eigna-torque");
    if (torque) {
      const curvePath = torque.querySelector(".eigna-torque-curve");
      const clipRect = torque.querySelector(".eigna-torque-clip-rect");
      const dropLine = torque.querySelector(".eigna-torque-drop");
      const peakGroup = torque.querySelector(".eigna-torque-peak");
      const tracer = torque.querySelector(".eigna-torque-tracer");
      const torqueValue = torque.querySelector(".eigna-torque-value");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const totalLen = curvePath ? curvePath.getTotalLength() : 0;

      const applyTorque = (progress) => {
        const p = gsap.utils.clamp(0, 1, progress);
        if (curvePath) {
          curvePath.style.strokeDashoffset = (1 - p).toFixed(4);
        }
        if (curvePath && totalLen > 0) {
          const pt = curvePath.getPointAtLength(p * totalLen);
          if (clipRect) {
            clipRect.setAttribute("width", Math.max(0, pt.x - 34).toFixed(2));
          }
          if (tracer) {
            const tracerAlpha = p > 0.01 && p < 0.96 ? gsap.utils.clamp(0, 1, (0.96 - p) / 0.1) : 0;
            tracer.setAttribute("cx", pt.x.toFixed(2));
            tracer.setAttribute("cy", pt.y.toFixed(2));
            tracer.setAttribute("opacity", tracerAlpha.toFixed(3));
          }
        }
        const peakAlpha = gsap.utils.clamp(0, 1, (p - 0.63) / 0.14);
        if (peakGroup) {
          peakGroup.setAttribute("opacity", peakAlpha.toFixed(3));
        }
        if (dropLine) {
          dropLine.setAttribute("opacity", (0.7 * peakAlpha).toFixed(3));
        }
        if (torqueValue) {
          const nm = 27.5 * Math.min(1, p / 0.67);
          torqueValue.textContent = nm.toFixed(1);
        }
      };

      if (reducedMotion) {
        applyTorque(1);
      } else {
        const state = { p: 0 };
        applyTorque(0);
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => applyTorque(state.p),
          scrollTrigger: {
            trigger: torque,
            start: "top 92%",
            end: "top 22%",
            scrub: 0.25,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              state.p = self.progress;
              applyTorque(self.progress);
            },
          },
        });
      }
    }
  }

  // 7. Project 02: Orbit Agentic AI Orchestration
  const orbit = document.getElementById("orbit");
  if (orbit) {
    const ready = orbit.querySelector(".orbit-ready");
    const bubbles = orbit.querySelectorAll(".orbit-bubble, .world-object");
    
    if (ready) {
      gsap.fromTo(
        ready,
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: orbit,
            start: "top 50%",
            once: true,
          },
        }
      );
    }

    if (bubbles.length > 0) {
      gsap.fromTo(
        bubbles,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: orbit,
            start: "top 60%",
            once: true,
          },
        }
      );
    }
  }

  // 8. Project 03: PicMyBus Live Route Tracking Telemetry
  const mesa = document.getElementById("mesa");
  if (mesa) {
    const tracker = mesa.querySelector(".mesa-wallet");
    const distSpan = mesa.querySelector(".mesa-track-dist");
    const stopNodes = Array.from(mesa.querySelectorAll(".mesa-track-node-stop[data-stop]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTrackerState = (progress, km) => {
      if (tracker) {
        tracker.style.setProperty("--track-progress", progress.toFixed(4));
      }
      if (distSpan) {
        distSpan.textContent = `${km.toFixed(1)} km`;
      }
      stopNodes.forEach((node) => {
        const threshold = Number(node.dataset.stop || 0);
        node.classList.toggle("is-passed", progress >= threshold);
      });
    };

    if (tracker) {
      if (reducedMotion) {
        applyTrackerState(0.74, 3.2);
      } else {
        applyTrackerState(0.18, 14.8);
        ScrollTrigger.create({
          trigger: mesa,
          start: "top 55%",
          once: true,
          onEnter: () => {
            const state = { progress: 0.18, km: 14.8 };
            gsap.to(state, {
              progress: 0.74,
              km: 3.2,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => applyTrackerState(state.progress, state.km),
            });
          },
        });
      }
    }
  }

  // 9. Project 04: Papertrail Scan Beam & Invoice Extraction
  const papertrail = document.getElementById("papertrail");
  if (papertrail) {
    const acmePaper = papertrail.querySelector(".scan-paper-acme");
    const beam = papertrail.querySelector(".scan-invoice-beam");
    const extracted = papertrail.querySelector(".scan-extracted");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: papertrail,
        start: "top 50%",
        once: true,
      },
    });

    if (acmePaper) {
      tl.fromTo(
        acmePaper,
        { y: 35, rotation: -18 },
        { y: 0, rotation: -14, duration: 0.9, ease: "power2.out" }
      );
    }

    if (beam) {
      tl.fromTo(
        beam,
        { y: -30, opacity: 0, visibility: "visible" },
        { y: 80, opacity: 1, duration: 1.4, ease: "power1.inOut" },
        "-=0.4"
      );
    }

    if (extracted) {
      tl.fromTo(
        extracted,
        { opacity: 0, x: 25 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
        "-=0.6"
      );
    }
  }

  // 10. Project 05: Scribe Audio Playhead & Document Typing
  const scribe = document.getElementById("scribe");
  if (scribe) {
    const playhead = scribe.querySelector(".scribe-playhead");
    const lines = scribe.querySelectorAll(".scribe-generated-line");
    const completeTag = scribe.querySelector(".scribe-analysis-complete");
    const pendingTag = scribe.querySelector(".scribe-analysis-pending");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scribe,
        start: "top 45%",
        once: true,
      },
    });

    if (playhead) {
      tl.fromTo(playhead, { x: 0 }, { x: 190, duration: 2.2, ease: "power1.inOut" }, 0);
    }

    if (lines.length > 0) {
      tl.fromTo(
        lines,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, stagger: 0.35, duration: 0.6, ease: "power2.out" },
        0.3
      );
    }

    if (completeTag && pendingTag) {
      tl.set(pendingTag, { display: "none" }, 1.8);
      tl.fromTo(completeTag, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.8);
    }
  }

  // 11. Project 06: Crediflow Financial Documents & Sanction
  const creditflow = document.getElementById("creditflow");
  if (creditflow) {
    const docs = [
      { selector: ".credit-pan", x: -50, y: 40, rot: -8 },
      { selector: ".credit-gst", x: 25, y: 60, rot: 5 },
      { selector: ".credit-bank", x: -70, y: 90, rot: 6 },
      { selector: ".credit-itr", x: 60, y: 80, rot: 7 },
    ];

    docs.forEach(({ selector, x, y, rot }) => {
      const el = creditflow.querySelector(selector);
      if (el) {
        gsap.fromTo(
          el,
          { x, y, rotation: rot + 8, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotation: rot,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: creditflow,
              start: "top 55%",
              once: true,
            },
          }
        );
      }
    });

    const scanLine = creditflow.querySelector(".credit-scan");
    if (scanLine) {
      gsap.fromTo(
        scanLine,
        { opacity: 0, visibility: "visible" },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: creditflow,
            start: "top 45%",
            once: true,
          },
        }
      );
    }

    const approval = creditflow.querySelector(".credit-approval, .credit-outcome");
    if (approval) {
      gsap.fromTo(
        approval,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: creditflow,
            start: "top 45%",
            once: true,
          },
        }
      );
    }
  }

  // 12. About Fingerprint & Signature
  const about = document.getElementById("about");
  if (about) {
    const fingerprint = about.querySelector(".about-fingerprint");
    if (fingerprint) {
      gsap.fromTo(
        fingerprint,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: about,
            start: "top 60%",
            once: true,
          },
        }
      );
    }
  }

  // 13. Capabilities Scattered Stack Logos Reveal
  const capabilityOrbit = document.querySelector(".capability-orbit");
  if (capabilityOrbit) {
    const stackMotions = capabilityOrbit.querySelectorAll(".capability-stack-motion");
    if (stackMotions.length) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        gsap.set(stackMotions, { opacity: 1, y: 0, scale: 1, filter: "none" });
      } else {
        gsap.fromTo(
          stackMotions,
          { opacity: 0, y: 18, scale: 0.82, filter: "blur(6px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.055,
            ease: "power3.out",
            scrollTrigger: {
              trigger: capabilityOrbit,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }
  }

  // Refresh ScrollTrigger to ensure accurate trigger points
  ScrollTrigger.refresh();

  return () => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}
