(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    246: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => l });
      var r = n(5155),
        a = n(2115);
      let i = "26px",
        s = [
          "inset 0 1.5px 0 rgba(255,255,255,0.75)",
          "inset 0 -1px 0 rgba(0,0,0,0.25)",
          "inset 1px 0 0 rgba(255,255,255,0.22)",
          "inset -1px 0 0 rgba(0,0,0,0.12)",
        ],
        o = [
          "0 16px 56px rgba(0,0,0,0.55)",
          "0 4px 16px rgba(0,0,0,0.35)",
          ...s,
        ].join(",");
      function l(e) {
        let { icon: t, val: n, label: l, sub: c, delay: d = 0 } = e,
          u = (0, a.useRef)(null),
          p = (0, a.useRef)(null),
          f = (0, a.useRef)(null),
          [x, g] = (0, a.useState)(!1);
        function m(e, t) {
          let n,
            r,
            a = u.current;
          a &&
            ((a.style.transform = "perspective(500px) rotateX("
              .concat((0.5 - t) * 30, "deg) rotateY(")
              .concat((e - 0.5) * 30, "deg) scale3d(1.08,1.08,1.08)")),
            (a.style.boxShadow =
              ((n = -((e - 0.5) * 50)),
              (r = -((t - 0.5) * 30)),
              [
                "".concat(n, "px ").concat(r, "px 80px rgba(0,0,0,0.6)"),
                "0 0 0 1px rgba(255,255,255,0.35)",
                ...s,
              ].join(","))),
            p.current &&
              ((p.current.style.opacity = "1"),
              (p.current.style.background = "radial-gradient(circle at "
                .concat(100 * e, "% ")
                .concat(
                  100 * t,
                  "%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.1) 40%, transparent 62%)"
                ))));
        }
        function h() {
          let e = u.current;
          e &&
            ((e.style.transform =
              "perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"),
            (e.style.boxShadow = o),
            p.current && (p.current.style.opacity = "0"));
        }
        (0, a.useEffect)(() => {
          let e = f.current;
          if (!e) return;
          let t = new IntersectionObserver(
            (e) => {
              let [t] = e;
              t.isIntersecting ? g(!0) : g(!1);
            },
            { threshold: 0.15 }
          );
          return t.observe(e), () => t.disconnect();
        }, []);
        let b = (0, a.useCallback)((e) => {
            let t = e.currentTarget.getBoundingClientRect();
            m((e.clientX - t.left) / t.width, (e.clientY - t.top) / t.height);
          }, []),
          v = (0, a.useCallback)(() => h(), []),
          y = (0, a.useCallback)((e) => {
            let t = e.touches[0];
            if (!t) return;
            let n = e.currentTarget.getBoundingClientRect();
            m(
              Math.max(0, Math.min(1, (t.clientX - n.left) / n.width)),
              Math.max(0, Math.min(1, (t.clientY - n.top) / n.height))
            );
          }, []),
          w = (0, a.useCallback)(() => h(), []);
        return (0, r.jsx)("div", {
          ref: f,
          style: x
            ? { animation: "card-spin-in 1.4s ease-out ".concat(d, "ms both") }
            : {},
          children: (0, r.jsxs)("div", {
            ref: u,
            onMouseMove: b,
            onMouseLeave: v,
            onTouchMove: y,
            onTouchEnd: w,
            style: {
              position: "relative",
              overflow: "hidden",
              borderRadius: i,
              minHeight: "clamp(180px, 38vw, 260px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "18px",
              padding: "44px 20px",
              textAlign: "center",
              cursor: "default",
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(40px) saturate(1.8) brightness(1.08)",
              WebkitBackdropFilter: "blur(40px) saturate(1.8) brightness(1.08)",
              boxShadow: o,
              transformStyle: "preserve-3d",
              transition: "transform 0.18s ease-out, box-shadow 0.18s ease-out",
              willChange: "transform",
            },
            children: [
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "55%",
                  pointerEvents: "none",
                  background:
                    "radial-gradient(ellipse 85% 55% at 50% -5%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 48%, transparent 72%)",
                  borderRadius: "".concat(i, " ").concat(i, " 0 0"),
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: "8%",
                  right: "8%",
                  height: "1.5px",
                  pointerEvents: "none",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.95) 30%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.95) 70%, transparent)",
                  borderRadius: "999px",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: "8%",
                  left: 0,
                  bottom: "8%",
                  width: "1px",
                  pointerEvents: "none",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.06) 60%, transparent)",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "35%",
                  pointerEvents: "none",
                  background:
                    "linear-gradient(to bottom, transparent, rgba(0,0,0,0.45))",
                  borderRadius: "0 0 ".concat(i, " ").concat(i),
                },
              }),
              (0, r.jsx)("div", {
                ref: p,
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: i,
                  pointerEvents: "none",
                  opacity: 0,
                  transition: "opacity 0.18s",
                },
              }),
              (0, r.jsx)("span", {
                style: {
                  fontSize: 52,
                  lineHeight: 1,
                  position: "relative",
                  filter:
                    "drop-shadow(0 2px 12px rgba(0,0,0,0.8)) drop-shadow(0 0 6px rgba(255,255,255,0.15))",
                },
                children: t,
              }),
              (0, r.jsxs)("div", {
                style: {
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "7px",
                },
                children: [
                  (0, r.jsx)("div", {
                    className: "font-[family-name:var(--font-racing-sans)]",
                    style: {
                      color: "#fff",
                      fontSize: "clamp(26px,5vw,50px)",
                      lineHeight: 1,
                      textShadow:
                        "0 2px 12px rgba(0,0,0,0.9), 0 0 30px rgba(255,255,255,0.15)",
                    },
                    children: n,
                  }),
                  (0, r.jsx)("div", {
                    className: "font-[family-name:var(--font-racing-sans)]",
                    style: {
                      color: "rgba(255,255,255,0.7)",
                      fontSize: "11px",
                      letterSpacing: "0.22em",
                    },
                    children: l,
                  }),
                  (0, r.jsx)("div", {
                    className: "font-[family-name:var(--font-racing-sans)]",
                    style: {
                      color: "rgba(255,255,255,0.38)",
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                    },
                    children: c,
                  }),
                ],
              }),
            ],
          }),
        });
      }
    },
    1242: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => o });
      var r = n(5155),
        a = n(2115);
      let i = ["/songs/song1.mp4", "/songs/song2.mp4", "/songs/song3.mp3"];
      function s(e) {
        let t = [...e];
        for (let e = t.length - 1; e > 0; e--) {
          let n = Math.floor(Math.random() * (e + 1));
          [t[e], t[n]] = [t[n], t[e]];
        }
        return t;
      }
      function o() {
        let [e, t] = (0, a.useState)(!1),
          [n, o] = (0, a.useState)(!1),
          l = (0, a.useRef)(null),
          c = (0, a.useRef)(null),
          d = (0, a.useRef)(null),
          u = (0, a.useRef)(!1),
          p = (0, a.useRef)([]),
          f = (0, a.useRef)(0);
        (0, a.useEffect)(() => {
          u.current = n;
        }, [n]);
        let x = (0, a.useCallback)(function (e) {
          let t,
            n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (
            (c.current && ((c.current.onended = null), c.current.pause()),
            0 === e && d.current
              ? ((t = d.current), (d.current = null))
              : (t = new Audio(p.current[e])),
            (t.muted = u.current),
            (t.volume = 0.65 * !n),
            t.play().catch(() => {}),
            n)
          ) {
            let e = 0,
              n = setInterval(() => {
                e++,
                  (t.volume = Math.min(0.65, (e / 30) * 0.65)),
                  e >= 30 && clearInterval(n);
              }, 100);
          }
          (t.onended = () => {
            let t = e + 1;
            t >= p.current.length && ((p.current = s(i)), (t = 0)),
              (f.current = t),
              x(t);
          }),
            (c.current = t),
            (f.current = e);
        }, []);
        (0, a.useEffect)(() => {
          if (!e) return;
          let t = setTimeout(() => {
              let e = l.current;
              if (!e) return;
              let t = e.volume,
                n = setInterval(() => {
                  (t = Math.max(0, t - 0.11)),
                    e && (e.volume = t),
                    t <= 0 && (e.pause(), clearInterval(n));
                }, 50);
            }, 5e3),
            n = setTimeout(() => x(0, !0), 6e3);
          return () => {
            clearTimeout(t), clearTimeout(n);
          };
        }, [e, x]);
        let g = (0, a.useCallback)(() => {
          let e = !n;
          l.current && (l.current.muted = e),
            c.current && (c.current.muted = e),
            o(e);
        }, [n]);
        return ((0, a.useEffect)(
          () => (
            e
              ? ((document.body.style.overflow = ""),
                (document.documentElement.style.overflow = ""),
                requestAnimationFrame(() => {
                  window.scrollTo(0, 0),
                    (document.documentElement.scrollTop = 0);
                }))
              : ((document.body.style.overflow = "hidden"),
                (document.documentElement.style.overflow = "hidden"),
                window.scrollTo(0, 0),
                (document.documentElement.scrollTop = 0),
                (document.body.scrollTop = 0)),
            () => {
              (document.body.style.overflow = ""),
                (document.documentElement.style.overflow = "");
            }
          ),
          [e]
        ),
        e)
          ? (0, r.jsx)("div", {
              className: "fixed bottom-5 right-5 z-40",
              children: (0, r.jsx)("button", {
                onClick: g,
                className:
                  "px-4 py-2 font-[family-name:var(--font-racing-sans)] tracking-widest border transition-all duration-150 cursor-pointer",
                style: {
                  fontSize: "11px",
                  borderColor: n
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(255,221,0,0.5)",
                  color: n ? "rgba(255,255,255,0.3)" : "#ffdd00",
                  background: n
                    ? "rgba(255,255,255,0.03)"
                    : "rgba(255,221,0,0.07)",
                },
                children: n ? "MUTED" : "SOUND ON",
              }),
            })
          : (0, r.jsx)("div", {
              className:
                "fixed inset-0 flex flex-col items-center justify-center",
              style: {
                zIndex: 1e5,
                background: "rgba(0,0,0,0.95)",
                cursor: "default",
              },
              children: (0, r.jsxs)("div", {
                className: "text-center px-6 select-none",
                children: [
                  (0, r.jsx)("p", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] text-[#ff3a3a] tracking-widest mb-2",
                    style: { fontSize: "clamp(12px,2vw,16px)" },
                    children: "$AE86 / HACHI-ROKU",
                  }),
                  (0, r.jsxs)("h1", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] text-white leading-none mb-8",
                    style: {
                      fontSize: "clamp(64px,16vw,140px)",
                      textShadow:
                        "0 0 40px rgba(255,58,58,0.8), 4px 4px 0 #ff3a3a",
                    },
                    children: [
                      "HACHI",
                      (0, r.jsx)("br", {}),
                      (0, r.jsx)("span", {
                        className: "text-[#ff3a3a]",
                        style: { textShadow: "4px 4px 0 #ffdd00" },
                        children: "ROKU",
                      }),
                    ],
                  }),
                  (0, r.jsx)("button", {
                    onClick: () => {
                      let e = window.DeviceOrientationEvent;
                      "function" ==
                        typeof (null == e ? void 0 : e.requestPermission) &&
                        e.requestPermission().catch(() => {});
                      let n = new Audio("/ae86-engine.mp4");
                      (n.loop = !1),
                        (n.volume = 0.55),
                        n.play().catch(() => {}),
                        (l.current = n);
                      let r = s(i);
                      p.current = r;
                      let a = new Audio(r[0]);
                      (a.muted = !0),
                        a
                          .play()
                          .then(() => {
                            a.pause(), (a.currentTime = 0), (a.muted = !1);
                          })
                          .catch(() => {
                            a.muted = !1;
                          }),
                        (d.current = a),
                        t(!0);
                    },
                    className:
                      "px-12 py-5 text-white font-[family-name:var(--font-racing-sans)] tracking-[0.15em] transition-all duration-150 active:scale-95 cursor-pointer",
                    style: {
                      fontSize: "clamp(20px,3.5vw,32px)",
                      background: "#ff3a3a",
                      boxShadow:
                        "0 0 40px #ff3a3a, 0 0 80px rgba(255,58,58,0.4)",
                      cursor: "pointer",
                    },
                    children: "ENTER SITE",
                  }),
                ],
              }),
            });
      }
    },
    1565: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => c });
      var r = n(5155),
        a = n(2115);
      let i = ["0", "1K", "2K", "3K", "4K", "5K", "6K", "7K", "8K"];
      function s(e) {
        return Math.round(1e4 * e) / 1e4;
      }
      function o(e, t) {
        let n = (Math.PI / 180) * (e - 90);
        return { x: s(160 + t * Math.cos(n)), y: s(160 + t * Math.sin(n)) };
      }
      function l(e, t, n) {
        let r = o(e, n),
          a = o(t, n);
        return "M "
          .concat(r.x, " ")
          .concat(r.y, " A ")
          .concat(n, " ")
          .concat(n, " 0 ")
          .concat(+(t - e > 180), " 1 ")
          .concat(a.x, " ")
          .concat(a.y);
      }
      function c() {
        let [e, t] = (0, a.useState)(0),
          [n, s] = (0, a.useState)(!1),
          c = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
          let e = c.current,
            n = new IntersectionObserver(
              (e) => {
                let [t] = e;
                t.isIntersecting && s(!0);
              },
              { threshold: 0.3 }
            );
          function r() {
            if (!c.current) return;
            let e = c.current.getBoundingClientRect(),
              n = window.innerHeight;
            t(Math.max(0, Math.min(1, 1 - e.top / (n + e.height))));
          }
          return (
            n.observe(e),
            window.addEventListener("scroll", r, { passive: !0 }),
            () => {
              n.disconnect(), window.removeEventListener("scroll", r);
            }
          );
        }, []);
        let d = 210 + 240 * e,
          u = Array.from({ length: 9 }, (e, t) => {
            let n = 210 + (t / 8) * 240,
              r = o(n, 104),
              a = o(n, 118),
              s = o(n, 88);
            return {
              deg: n,
              inner: r,
              outer: a,
              label: s,
              isMajor: t % 2 == 0,
              text: i[t],
            };
          }),
          p = o(d, 100),
          f = o(d + 180, 14),
          x = 100 * Math.round((8e3 * e) / 100);
        return (0, r.jsx)("div", {
          ref: c,
          className: "py-16 md:py-28 px-4",
          style: { background: "#05050f" },
          children: (0, r.jsxs)("div", {
            className:
              "max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-20",
            children: [
              (0, r.jsx)("div", {
                className: "shrink-0",
                children: (0, r.jsxs)("svg", {
                  width: "320",
                  height: "240",
                  viewBox: "0 0 320 220",
                  className: "overflow-visible",
                  children: [
                    (0, r.jsx)("path", {
                      d: l(210, 450, 120),
                      fill: "none",
                      stroke: "rgba(255,255,255,0.08)",
                      strokeWidth: "12",
                      strokeLinecap: "round",
                    }),
                    (0, r.jsx)("path", {
                      d: l(402, 450, 120),
                      fill: "none",
                      stroke: "rgba(255,58,58,0.25)",
                      strokeWidth: "12",
                      strokeLinecap: "round",
                    }),
                    n &&
                      e > 0 &&
                      (0, r.jsx)("path", {
                        d: l(210, 210 + (n ? 240 * e : 0), 120),
                        fill: "none",
                        stroke: e > 0.8 ? "#ff3a3a" : "#ffdd00",
                        strokeWidth: "8",
                        strokeLinecap: "round",
                        style: { transition: "stroke 0.3s" },
                      }),
                    u.map((e, t) => {
                      let {
                        inner: n,
                        outer: a,
                        label: i,
                        isMajor: s,
                        text: o,
                      } = e;
                      return (0, r.jsxs)(
                        "g",
                        {
                          children: [
                            (0, r.jsx)("line", {
                              x1: n.x,
                              y1: n.y,
                              x2: a.x,
                              y2: a.y,
                              stroke:
                                t >= 6.4 ? "#ff3a3a" : "rgba(255,255,255,0.4)",
                              strokeWidth: s ? 2 : 1,
                            }),
                            s &&
                              (0, r.jsx)("text", {
                                x: i.x,
                                y: i.y,
                                textAnchor: "middle",
                                dominantBaseline: "middle",
                                fill:
                                  t >= 6.4
                                    ? "#ff3a3a"
                                    : "rgba(255,255,255,0.5)",
                                fontSize: "9",
                                fontFamily: "monospace",
                                children: o,
                              }),
                          ],
                        },
                        t
                      );
                    }),
                    (0, r.jsx)("line", {
                      x1: f.x,
                      y1: f.y,
                      x2: p.x,
                      y2: p.y,
                      stroke: "#ff3a3a",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      style: {
                        transition: "x1 0.08s, y1 0.08s, x2 0.08s, y2 0.08s",
                      },
                    }),
                    (0, r.jsx)("circle", {
                      cx: 160,
                      cy: 160,
                      r: "10",
                      fill: "#ff3a3a",
                    }),
                    (0, r.jsx)("circle", {
                      cx: 160,
                      cy: 160,
                      r: "4",
                      fill: "#1a0000",
                    }),
                    (0, r.jsx)("text", {
                      x: 160,
                      y: 202,
                      textAnchor: "middle",
                      fill: "white",
                      fontSize: "22",
                      fontWeight: "bold",
                      fontFamily: "monospace",
                      children: n ? x.toLocaleString() : "0",
                    }),
                    (0, r.jsx)("text", {
                      x: 160,
                      y: 216,
                      textAnchor: "middle",
                      fill: "rgba(255,255,255,0.35)",
                      fontSize: "8",
                      fontFamily: "monospace",
                      letterSpacing: "2",
                      children: "RPM",
                    }),
                  ],
                }),
              }),
              (0, r.jsxs)("div", {
                children: [
                  (0, r.jsx)("p", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] text-[#ff3a3a] tracking-widest mb-3",
                    style: { fontSize: "13px" },
                    children: "PERFORMANCE SPECS",
                  }),
                  (0, r.jsxs)("h2", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] text-white leading-none mb-6",
                    style: {
                      fontSize: "clamp(32px,6vw,64px)",
                      textShadow: "3px 3px 0 #ff3a3a",
                    },
                    children: [
                      "128HP.",
                      (0, r.jsx)("br", {}),
                      (0, r.jsx)("span", {
                        className: "text-[#ff3a3a]",
                        style: { textShadow: "3px 3px 0 #ffdd00" },
                        children: "∞ UPSIDE.",
                      }),
                    ],
                  }),
                  (0, r.jsxs)("p", {
                    className:
                      "text-white/50 leading-relaxed text-sm sm:text-base mb-6",
                    children: [
                      "The AE86 didn't win on power. It won on purity. The right machine, the right road, driven by someone who understood both. That's the car that built car culture. ",
                      (0, r.jsx)("span", {
                        className: "text-[#ff3a3a]",
                        children: "$AE86",
                      }),
                      " is that same energy on Solana. No noise. Just the mountain.",
                    ],
                  }),
                  (0, r.jsx)("div", {
                    className: "flex flex-wrap gap-6",
                    children: [
                      ["4A-GE DOHC", "ENGINE"],
                      ["128HP", "PEAK POWER"],
                      ["6,600 RPM", "POWER BAND"],
                      ["RWD", "DRIVETRAIN"],
                    ].map((e) => {
                      let [t, n] = e;
                      return (0, r.jsxs)(
                        "div",
                        {
                          children: [
                            (0, r.jsx)("div", {
                              className:
                                "font-[family-name:var(--font-racing-sans)] text-[#ffdd00]",
                              style: { fontSize: "clamp(16px,2.5vw,22px)" },
                              children: t,
                            }),
                            (0, r.jsx)("div", {
                              className:
                                "font-[family-name:var(--font-racing-sans)] text-white/30 tracking-widest",
                              style: { fontSize: "9px" },
                              children: n,
                            }),
                          ],
                        },
                        n
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }
    },
    3508: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => i });
      var r = n(5155),
        a = n(2115);
      function i() {
        let e = (0, a.useRef)(null);
        return (
          (0, a.useEffect)(() => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            let t = e.current,
              n = t.getContext("2d"),
              r = [],
              a = 0;
            function i() {
              (t.width = window.innerWidth), (t.height = window.innerHeight);
            }
            function s(e) {
              for (let t = 0; t < 4; t++)
                r.push({
                  x: e.clientX + (Math.random() - 0.5) * 10,
                  y: e.clientY + (Math.random() - 0.5) * 10,
                  life: 1,
                  size: 5 * Math.random() + 2,
                  vx: (Math.random() - 0.5) * 0.8,
                  vy: (Math.random() - 0.5) * 0.8 - 0.3,
                });
            }
            return (
              i(),
              window.addEventListener("resize", i),
              window.addEventListener("mousemove", s),
              (a = requestAnimationFrame(function e() {
                n.clearRect(0, 0, t.width, t.height);
                for (let e = r.length - 1; e >= 0; e--) {
                  let t = r[e];
                  if (
                    ((t.x += t.vx),
                    (t.y += t.vy),
                    (t.life -= 0.035),
                    (t.size *= 0.97),
                    t.life <= 0)
                  ) {
                    r.splice(e, 1);
                    continue;
                  }
                  let a = n.createRadialGradient(
                    t.x,
                    t.y,
                    0,
                    t.x,
                    t.y,
                    t.size * t.life
                  );
                  a.addColorStop(
                    0,
                    "rgba(255, 58, 58, ".concat(0.7 * t.life, ")")
                  ),
                    a.addColorStop(
                      0.5,
                      "rgba(255, 140, 0, ".concat(0.3 * t.life, ")")
                    ),
                    a.addColorStop(1, "rgba(255, 58, 58, 0)"),
                    n.beginPath(),
                    n.arc(t.x, t.y, t.size * t.life, 0, 2 * Math.PI),
                    (n.fillStyle = a),
                    n.fill();
                }
                a = requestAnimationFrame(e);
              })),
              () => {
                window.removeEventListener("resize", i),
                  window.removeEventListener("mousemove", s),
                  cancelAnimationFrame(a);
              }
            );
          }, []),
          (0, r.jsx)("canvas", {
            ref: e,
            className: "fixed inset-0 pointer-events-none",
            style: { zIndex: 9998 },
          })
        );
      }
    },
    3510: (e, t, n) => {
      Promise.resolve().then(n.bind(n, 1242)),
        Promise.resolve().then(n.bind(n, 5195)),
        Promise.resolve().then(n.bind(n, 8296)),
        Promise.resolve().then(n.bind(n, 3508)),
        Promise.resolve().then(n.bind(n, 7314)),
        Promise.resolve().then(n.bind(n, 246)),
        Promise.resolve().then(n.bind(n, 8746)),
        Promise.resolve().then(n.bind(n, 3845)),
        Promise.resolve().then(n.bind(n, 1565)),
        Promise.resolve().then(n.bind(n, 7045));
    },
    3845: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => s });
      var r = n(5155),
        a = n(2115),
        i = n(5239);
      function s() {
        let e = (0, a.useRef)(null),
          t = (0, a.useRef)(5),
          n = (0, a.useRef)(5),
          s = (0, a.useRef)(0),
          o = (0, a.useRef)(5),
          l = (0, a.useRef)(null);
        return (
          (0, a.useEffect)(() => {
            function r() {
              t.current =
                5 +
                (window.scrollY /
                  Math.max(
                    1,
                    document.documentElement.scrollHeight - window.innerHeight
                  )) *
                  77;
            }
            return (
              window.addEventListener("scroll", r, { passive: !0 }),
              (s.current = requestAnimationFrame(function r() {
                if (
                  ((n.current += (t.current - n.current) * 0.07),
                  e.current &&
                    (e.current.style.top = "".concat(n.current, "vh")),
                  l.current)
                ) {
                  let e = Math.max(
                    -8,
                    Math.min(8, 12 * (n.current - o.current))
                  );
                  l.current.style.transform = "rotate(".concat(e, "deg)");
                }
                (o.current = n.current), (s.current = requestAnimationFrame(r));
              })),
              () => {
                window.removeEventListener("scroll", r),
                  cancelAnimationFrame(s.current);
              }
            );
          }, []),
          (0, r.jsxs)("div", {
            ref: e,
            className: "fixed z-30 pointer-events-none select-none",
            style: {
              right: "10px",
              top: "5vh",
              width: "clamp(90px, 9vw, 130px)",
            },
            children: [
              (0, r.jsx)("div", {
                ref: l,
                style: {
                  transformOrigin: "center center",
                  transition: "transform 0.1s ease-out",
                },
                children: (0, r.jsxs)("div", {
                  className: "car-bounce relative",
                  children: [
                    (0, r.jsx)(i.default, {
                      src: "/ae86-cutout.png",
                      alt: "AE86",
                      width: 860,
                      height: 485,
                      className: "w-full h-auto block",
                      style: {
                        filter:
                          "drop-shadow(0 6px 20px rgba(255,58,58,0.5)) drop-shadow(0 2px 8px rgba(0,0,0,0.7))",
                      },
                    }),
                    (0, r.jsxs)("div", {
                      className: "absolute",
                      style: { right: "-2%", bottom: "24%" },
                      children: [
                        (0, r.jsx)("div", {
                          className: "smoke-1 absolute rounded-full",
                          style: {
                            width: 9,
                            height: 9,
                            background: "rgba(255,255,255,0.35)",
                          },
                        }),
                        (0, r.jsx)("div", {
                          className: "smoke-2 absolute rounded-full",
                          style: {
                            width: 6,
                            height: 6,
                            left: 3,
                            top: 3,
                            background: "rgba(255,255,255,0.22)",
                          },
                        }),
                        (0, r.jsx)("div", {
                          className: "smoke-3 absolute rounded-full",
                          style: {
                            width: 7,
                            height: 7,
                            left: -3,
                            top: -2,
                            background: "rgba(255,255,255,0.28)",
                          },
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, r.jsx)("div", {
                className: "absolute left-1/2 -translate-x-1/2 -top-6",
                style: {
                  width: "2px",
                  height: "24px",
                  background:
                    "linear-gradient(to top, rgba(255,58,58,0.5), transparent)",
                },
              }),
            ],
          })
        );
      }
    },
    5195: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => c });
      var r = n(5155),
        a = n(2115);
      function i(e) {
        let t = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]) || 1;
        return [e[0] / t, e[1] / t, e[2] / t];
      }
      function s(e, t) {
        return [
          e[1] * t[2] - e[2] * t[1],
          e[2] * t[0] - e[0] * t[2],
          e[0] * t[1] - e[1] * t[0],
        ];
      }
      function o(e, t, n) {
        let r = Math.cos(n),
          a = Math.sin(n),
          i = 1 - r,
          [s, o, l] = t,
          [c, d, u] = e,
          p = s * c + o * d + l * u;
        return [
          c * r + (o * u - l * d) * a + s * p * i,
          d * r + (l * c - s * u) * a + o * p * i,
          u * r + (s * d - o * c) * a + l * p * i,
        ];
      }
      let l = [0, 1, 0];
      function c() {
        let e = (0, a.useRef)(null),
          t = (0, a.useRef)(null),
          n = (0, a.useRef)([0, 0, 0]),
          c = (0, a.useRef)([0, 0, 1]),
          d = (0, a.useRef)([1, 0, 0]),
          u = (0, a.useRef)([0, 1, 0]),
          p = (0, a.useRef)(1),
          f = (0, a.useRef)(0),
          x = (0, a.useRef)(0),
          g = (0, a.useRef)(0),
          m = (0, a.useRef)(0),
          h = (0, a.useRef)(0),
          b = (0, a.useRef)(null),
          v = (0, a.useRef)(0),
          y = (0, a.useRef)(0);
        return (
          (0, a.useEffect)(() => {
            function r(e) {
              y.current = Date.now();
              let t = window.innerWidth / 2;
              m.current = -(180 * ((e.clientX - t) / t));
              let n = window.innerHeight / 2,
                r = (e.clientY - n) / n;
              h.current = r > 0 ? -(30 * r) : -(12 * r);
            }
            function a(e) {
              var t;
              if (null === e.alpha) return;
              if (((y.current = Date.now()), null === b.current)) {
                b.current = e.alpha;
                return;
              }
              let n = e.alpha - b.current;
              n > 180 && (n -= 360),
                n < -180 && (n += 360),
                (b.current = e.alpha),
                (v.current += n),
                (m.current = v.current),
                (h.current = Math.max(
                  -30,
                  Math.min(12, 0.4 * ((null != (t = e.beta) ? t : 70) - 70))
                ));
            }
            window.addEventListener("mousemove", r, { passive: !0 }),
              window.addEventListener("deviceorientation", a, { passive: !0 });
            let w = document.createElement("script");
            return (
              (w.src =
                "https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js"),
              (w.async = !0),
              document.head.appendChild(w),
              (w.onload = () => {
                e.current &&
                  window.Sketchfab &&
                  new window.Sketchfab(e.current).init(
                    "01c9e74fa01444b8921488a43b5c6522",
                    {
                      autostart: 1,
                      preload: 1,
                      ui_infos: 0,
                      ui_controls: 0,
                      ui_help: 0,
                      ui_hint: 0,
                      ui_gesture: 0,
                      ui_loading: 0,
                      ui_settings: 0,
                      ui_vr: 0,
                      ui_fullscreen: 0,
                      ui_inspector: 0,
                      ui_watermark: 0,
                      ui_annotations: 0,
                      annotations_visible: 0,
                      ui_stop: 0,
                      dnt: 1,
                      success(e) {
                        e.start(),
                          e.addEventListener("viewerready", () => {
                            t.current = e;
                            let r = () => {
                              "function" == typeof e.setAnnotationsVisible &&
                                e.setAnnotationsVisible(!1, () => {});
                            };
                            r(),
                              setTimeout(r, 100),
                              setTimeout(r, 300),
                              setTimeout(r, 600),
                              setTimeout(r, 1200),
                              "function" == typeof e.setCameraConstraints &&
                                e.setCameraConstraints(!1, () => {}),
                              e.getCameraLookAt((r, a) => {
                                if (
                                  (null == a ? void 0 : a.position) &&
                                  (null == a ? void 0 : a.target)
                                ) {
                                  let t = a.target[0] - a.position[0],
                                    r = a.target[1] - a.position[1],
                                    o = a.target[2] - a.position[2],
                                    f = Math.sqrt(t * t + r * r + o * o) || 1,
                                    x = i([t, r, o]),
                                    g = i(s(l, x)),
                                    m = i(s(x, g));
                                  (c.current = x),
                                    (d.current = g),
                                    (u.current = m);
                                  let h = 0.005 * f;
                                  (n.current = [
                                    a.position[0] + 0.99 * t - g[0] * h,
                                    a.position[1] + 0.99 * r - g[1] * h,
                                    a.position[2] + 0.99 * o - g[2] * h,
                                  ]),
                                    (p.current = 2 * f);
                                  let b = n.current,
                                    v = p.current;
                                  e.setCameraLookAt(
                                    b,
                                    [
                                      b[0] + x[0] * v,
                                      b[1] + x[1] * v,
                                      b[2] + x[2] * v,
                                    ],
                                    0
                                  );
                                }
                                !(function e() {
                                  let r = t.current;
                                  if (r) {
                                    if (Date.now() - y.current > 4e3) {
                                      v.current = x.current % 360;
                                      let e = Date.now() / 1e3;
                                      (m.current = 18 * Math.sin(0.22 * e)),
                                        (h.current = 6 * Math.sin(0.3 * e));
                                    }
                                    (x.current = m.current),
                                      (g.current +=
                                        (h.current - g.current) * 0.08);
                                    let e = -x.current * (Math.PI / 180),
                                      t = g.current * (Math.PI / 180),
                                      a = o(c.current, u.current, e);
                                    a = o(a, d.current, t);
                                    let i = n.current,
                                      s = p.current;
                                    r.setCameraLookAt(
                                      i,
                                      [
                                        i[0] + a[0] * s,
                                        i[1] + a[1] * s,
                                        i[2] + a[2] * s,
                                      ],
                                      0
                                    );
                                  }
                                  f.current = requestAnimationFrame(e);
                                })();
                              });
                          });
                      },
                      error() {},
                    }
                  );
              }),
              () => {
                cancelAnimationFrame(f.current),
                  window.removeEventListener("mousemove", r),
                  window.removeEventListener("deviceorientation", a);
              }
            );
          }, []),
          (0, r.jsxs)("div", {
            style: {
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              background: "#03030c",
            },
            children: [
              (0, r.jsx)("iframe", {
                ref: e,
                allow: "autoplay; fullscreen; xr-spatial-tracking",
                style: {
                  width: "100%",
                  height: "100%",
                  border: "none",
                  display: "block",
                  pointerEvents: "none",
                  filter: "brightness(2.4) contrast(1.05) saturate(1.1)",
                },
                title: "AE86 interior",
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "220px",
                  height: "52px",
                  background: "#03030c",
                  zIndex: 3,
                  pointerEvents: "none",
                },
              }),
              (0, r.jsx)("div", {
                className: "h-[42%] md:h-0",
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background:
                    "linear-gradient(to bottom, transparent, #03030c 45%)",
                  zIndex: 10,
                  pointerEvents: "none",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.05) 60%, rgba(5,5,15,1) 100%)",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(to right, rgba(5,5,15,0.5) 0%, transparent 35%, transparent 65%, rgba(5,5,15,0.5) 100%)",
                },
              }),
            ],
          })
        );
      }
    },
    7045: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => i });
      var r = n(5155),
        a = n(2115);
      function i() {
        let e = (0, a.useRef)(null),
          t = (0, a.useRef)(null),
          n = (0, a.useRef)(-999),
          i = (0, a.useRef)(-999),
          s = (0, a.useRef)(0),
          o = (0, a.useRef)(0),
          l = (0, a.useRef)(0),
          c = (0, a.useRef)(0),
          [d, u] = (0, a.useState)(!1);
        return ((0, a.useEffect)(() => {
          if (window.matchMedia("(pointer: coarse)").matches) return;
          let r = document.createElement("style");
          function a(e) {
            (n.current = e.clientX), (i.current = e.clientY);
            let t = e.clientX - l.current;
            (o.current += 1.4 * t), (l.current = e.clientX), d || u(!0);
          }
          return (
            (r.textContent =
              "html,body,*,*::before,*::after{cursor:none!important}"),
            document.head.appendChild(r),
            window.addEventListener("mousemove", a, { passive: !0 }),
            (c.current = requestAnimationFrame(function r() {
              (s.current += (o.current - s.current) * 0.12),
                (o.current *= 0.88),
                e.current &&
                  ((e.current.style.left = "".concat(n.current, "px")),
                  (e.current.style.top = "".concat(i.current, "px"))),
                t.current &&
                  (t.current.style.transform = "rotate(".concat(
                    s.current,
                    "deg)"
                  )),
                (c.current = requestAnimationFrame(r));
            })),
            () => {
              window.removeEventListener("mousemove", a),
                cancelAnimationFrame(c.current),
                r.remove();
            }
          );
        }, []),
        d)
          ? (0, r.jsx)("div", {
              ref: e,
              className: "fixed pointer-events-none select-none",
              style: {
                zIndex: 2e5,
                width: 56,
                height: 56,
                transform: "translate(-50%, -50%)",
              },
              children: (0, r.jsx)("div", {
                ref: t,
                style: {
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                },
                children: (0, r.jsx)("img", {
                  src: "/cursor-wheel.png",
                  alt: "",
                  style: {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 35%",
                    display: "block",
                  },
                  draggable: !1,
                }),
              }),
            })
          : null;
      }
    },
    7314: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => c });
      var r = n(5155),
        a = n(2115);
      let i = "20px",
        s = [
          "inset 0 1.5px 0 rgba(255,255,255,0.72)",
          "inset 0 -1px 0 rgba(0,0,0,0.22)",
          "inset 1px 0 0 rgba(255,255,255,0.2)",
          "inset -1px 0 0 rgba(0,0,0,0.1)",
        ],
        o = [
          "0 14px 50px rgba(0,0,0,0.5)",
          "0 4px 16px rgba(0,0,0,0.35)",
          ...s,
        ].join(","),
        l = [
          "0 14px 50px rgba(255,58,58,0.2)",
          "0 4px 16px rgba(0,0,0,0.35)",
          ...s,
        ].join(",");
      function c(e) {
        let { n: t, name: n, items: c, active: d = !1, delay: u = 0 } = e,
          p = (0, a.useRef)(null),
          f = (0, a.useRef)(null),
          x = (0, a.useRef)(null),
          [g, m] = (0, a.useState)(!1);
        function h(e, t) {
          let n,
            r,
            a = p.current;
          a &&
            ((a.style.transform = "perspective(500px) rotateX("
              .concat((0.5 - t) * 28, "deg) rotateY(")
              .concat((e - 0.5) * 28, "deg) scale3d(1.06,1.06,1.06)")),
            (a.style.boxShadow =
              ((n = -((e - 0.5) * 40)),
              (r = -((t - 0.5) * 25)),
              d
                ? [
                    ""
                      .concat(n, "px ")
                      .concat(r, "px 70px rgba(255,20,20,0.35)"),
                    "0 0 0 1px rgba(255,255,255,0.35)",
                    ...s,
                  ].join(",")
                : [
                    "".concat(n, "px ").concat(r, "px 70px rgba(0,0,0,0.6)"),
                    "0 0 0 1px rgba(255,255,255,0.3)",
                    ...s,
                  ].join(","))),
            f.current &&
              ((f.current.style.opacity = "1"),
              (f.current.style.background = "radial-gradient(circle at "
                .concat(100 * e, "% ")
                .concat(
                  100 * t,
                  "%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 40%, transparent 62%)"
                ))));
        }
        function b() {
          let e = p.current;
          e &&
            ((e.style.transform =
              "perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"),
            (e.style.boxShadow = d ? l : o),
            f.current && (f.current.style.opacity = "0"));
        }
        (0, a.useEffect)(() => {
          let e = x.current;
          if (!e) return;
          let t = new IntersectionObserver(
            (e) => {
              let [t] = e;
              t.isIntersecting ? m(!0) : m(!1);
            },
            { threshold: 0.15 }
          );
          return t.observe(e), () => t.disconnect();
        }, []);
        let v = (0, a.useCallback)(
            (e) => {
              let t = e.currentTarget.getBoundingClientRect();
              h((e.clientX - t.left) / t.width, (e.clientY - t.top) / t.height);
            },
            [d]
          ),
          y = (0, a.useCallback)(() => b(), [d]),
          w = (0, a.useCallback)(
            (e) => {
              let t = e.touches[0];
              if (!t) return;
              let n = e.currentTarget.getBoundingClientRect();
              h(
                Math.max(0, Math.min(1, (t.clientX - n.left) / n.width)),
                Math.max(0, Math.min(1, (t.clientY - n.top) / n.height))
              );
            },
            [d]
          ),
          j = (0, a.useCallback)(() => b(), [d]);
        return (0, r.jsx)("div", {
          ref: x,
          style: g
            ? { animation: "card-spin-in 1.4s ease-out ".concat(u, "ms both") }
            : {},
          children: (0, r.jsxs)("div", {
            ref: p,
            onMouseMove: v,
            onMouseLeave: y,
            onTouchMove: w,
            onTouchEnd: j,
            style: {
              position: "relative",
              overflow: "hidden",
              borderRadius: i,
              cursor: "default",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "28px 22px 32px",
              background: d ? "rgba(255,58,58,0.03)" : "rgba(255,255,255,0.01)",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
              boxShadow: d ? l : o,
              transformStyle: "preserve-3d",
              transition: "transform 0.18s ease-out, box-shadow 0.18s ease-out",
              willChange: "transform",
            },
            children: [
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: "10%",
                  right: "10%",
                  height: "1.5px",
                  pointerEvents: "none",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.7) 40%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.7) 60%, transparent)",
                  borderRadius: "999px",
                },
              }),
              (0, r.jsx)("div", {
                ref: f,
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: i,
                  pointerEvents: "none",
                  opacity: 0,
                  transition: "opacity 0.18s",
                },
              }),
              (0, r.jsxs)("div", {
                style: { position: "relative" },
                children: [
                  (0, r.jsxs)("div", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] tracking-widest mb-1",
                    style: {
                      fontSize: "10px",
                      color: d
                        ? "rgba(255,140,100,0.85)"
                        : "rgba(255,255,255,0.5)",
                    },
                    children: ["PHASE ", t],
                  }),
                  (0, r.jsx)("div", {
                    className:
                      "font-[family-name:var(--font-racing-sans)] text-white leading-tight",
                    style: {
                      fontSize: "clamp(17px,2.5vw,22px)",
                      textShadow: d
                        ? "0 0 20px rgba(255,80,40,0.6), 0 2px 12px rgba(0,0,0,0.95)"
                        : "0 2px 12px rgba(0,0,0,0.95)",
                    },
                    children: n,
                  }),
                  d &&
                    (0, r.jsx)("div", {
                      className: "font-[family-name:var(--font-racing-sans)]",
                      style: {
                        fontSize: "9px",
                        color: "rgba(255,150,110,0.7)",
                        letterSpacing: "0.15em",
                        marginTop: "5px",
                      },
                      children: "● ACTIVE",
                    }),
                ],
              }),
              (0, r.jsx)("ul", {
                style: {
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: "9px",
                },
                children: c.map((e, t) =>
                  (0, r.jsxs)(
                    "li",
                    {
                      style: {
                        display: "flex",
                        gap: "8px",
                        color: "rgba(255,255,255,0.85)",
                        fontSize: "13px",
                        lineHeight: 1.35,
                        textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                      },
                      children: [
                        (0, r.jsx)("span", {
                          style: {
                            color: d ? "#ff7a50" : "rgba(255,255,255,0.4)",
                            flexShrink: 0,
                          },
                          children: "›",
                        }),
                        e,
                      ],
                    },
                    t
                  )
                ),
              }),
            ],
          }),
        });
      }
    },
    8296: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => i });
      var r = n(5155),
        a = n(2115);
      function i() {
        let [e, t] = (0, a.useState)(!1),
          n = "2zAeNf5dyotpJr5vBjKGPBwkN5eGSKdbuUncTSTapump",
          i = "".concat(n.slice(0, 6), "...").concat(n.slice(-6));
        async function s() {
          await navigator.clipboard.writeText(n),
            t(!0),
            setTimeout(() => t(!1), 2e3);
        }
        return (0, r.jsxs)("div", {
          className: "flex flex-col items-center gap-2",
          children: [
            (0, r.jsx)("p", {
              className:
                "font-[family-name:var(--font-racing-sans)] text-white/40 tracking-widest",
              style: { fontSize: "9px" },
              children: "CONTRACT ADDRESS",
            }),
            (0, r.jsxs)("button", {
              onClick: s,
              disabled: !1,
              className:
                "w-full flex items-center justify-between gap-3 border border-white/10 bg-white/5 px-4 py-3 transition-all duration-150 group",
              style: {
                cursor: "pointer",
                borderColor: e ? "rgba(255,58,58,0.5)" : void 0,
              },
              children: [
                (0, r.jsx)("span", {
                  className:
                    "font-mono text-white/70 select-all break-all text-left",
                  style: {
                    fontSize: "clamp(9px, 2vw, 13px)",
                    letterSpacing: "0.04em",
                  },
                  children: i,
                }),
                (0, r.jsx)("span", {
                  className:
                    "shrink-0 font-[family-name:var(--font-racing-sans)] tracking-widest transition-colors duration-150",
                  style: {
                    fontSize: "8px",
                    color: e ? "#ff3a3a" : "rgba(255,255,255,0.3)",
                  },
                  children: e ? "COPIED!" : "CLICK TO COPY",
                }),
              ],
            }),
          ],
        });
      }
    },
    8746: (e, t, n) => {
      "use strict";
      n.d(t, { default: () => p });
      var r = n(5155),
        a = n(2115),
        i = n(5239);
      let s = [
          {
            type: "image",
            key: "img1",
            imageSrc: "/0098136c445d695625db6f2a9089b9cd.jpg",
            imageLabel: "DRIFT OR DIE.",
            accent: "#ff3a3a",
          },
          {
            type: "localvideo",
            key: "vid1",
            videoSrc: "/JFGJHF.mp4",
            videoLabel: "SEND IT.",
          },
          {
            type: "localvideo",
            key: "vid2",
            videoSrc: "/ae77.mp4",
            videoLabel: "AE77 BATTLES.",
          },
          {
            type: "image",
            key: "img2",
            imageSrc:
              "/797659-toyota-ae86-tuning-custom-drift-race-racing-748x499.jpg",
            imageLabel: "THE CHOSEN ONE.",
            accent: "#fff",
          },
          {
            type: "image",
            key: "img3",
            imageSrc: "/37259522.jpg",
            imageLabel: "THE CREW.",
            accent: "#ffdd00",
          },
          {
            type: "localvideo",
            key: "vid3",
            videoSrc: "/finni.mp4",
            videoLabel: "FINNISHED.",
          },
          {
            type: "localvideo",
            key: "vid4",
            videoSrc: "/video_2026-05-25_09-01-06.mp4",
            videoLabel: "STREET SPEC.",
          },
          {
            type: "image",
            key: "img4",
            imageSrc: "/OIP.webp",
            imageLabel: "NIGHT RUN.",
            accent: "#ff3a3a",
          },
          {
            type: "image",
            key: "img5",
            imageSrc: "/photo_2026-05-21_18-48-58.jpg",
            imageLabel: "HACHI-ROKU.",
            accent: "#fff",
          },
        ],
        o = "18px",
        l = [
          "inset 0 1.5px 0 rgba(255,255,255,0.7)",
          "inset 0 -1px 0 rgba(0,0,0,0.22)",
          "inset 1px 0 0 rgba(255,255,255,0.2)",
          "inset -1px 0 0 rgba(0,0,0,0.1)",
        ],
        c = [
          "0 12px 40px rgba(0,0,0,0.55)",
          "0 0 0 1px rgba(255,255,255,0.14)",
          ...l,
        ].join(",");
      function d(e) {
        let { card: t, delay: n = 0 } = e,
          i = (0, a.useRef)(null),
          s = (0, a.useRef)(null),
          d = (0, a.useRef)(null),
          [p, f] = (0, a.useState)(!1);
        function x(e, t) {
          let n,
            r,
            a = i.current;
          a &&
            ((a.style.transform = "perspective(600px) rotateX("
              .concat((0.5 - t) * 22, "deg) rotateY(")
              .concat((e - 0.5) * 22, "deg) scale(1.05)")),
            (a.style.boxShadow =
              ((n = -((e - 0.5) * 30)),
              (r = -((t - 0.5) * 18)),
              [
                "".concat(n, "px ").concat(r, "px 60px rgba(0,0,0,0.65)"),
                "0 0 0 1px rgba(255,255,255,0.4)",
                ...l,
              ].join(","))),
            s.current &&
              ((s.current.style.opacity = "1"),
              (s.current.style.background = "radial-gradient(circle at "
                .concat(100 * e, "% ")
                .concat(
                  100 * t,
                  "%, rgba(255,255,255,0.48) 0%, rgba(160,215,255,0.15) 38%, transparent 62%)"
                ))));
        }
        function g() {
          let e = i.current;
          e &&
            ((e.style.transform =
              "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)"),
            (e.style.boxShadow = c),
            s.current && (s.current.style.opacity = "0"));
        }
        (0, a.useEffect)(() => {
          let e = d.current;
          if (!e) return;
          let t = new IntersectionObserver(
            (e) => {
              let [t] = e;
              t.isIntersecting ? f(!0) : f(!1);
            },
            { threshold: 0.15 }
          );
          return t.observe(e), () => t.disconnect();
        }, []);
        let m = (0, a.useCallback)((e) => {
            let t = e.currentTarget.getBoundingClientRect();
            x((e.clientX - t.left) / t.width, (e.clientY - t.top) / t.height);
          }, []),
          h = (0, a.useCallback)(() => g(), []),
          b = (0, a.useCallback)((e) => {
            let t = e.touches[0];
            if (!t) return;
            let n = e.currentTarget.getBoundingClientRect();
            x(
              Math.max(0, Math.min(1, (t.clientX - n.left) / n.width)),
              Math.max(0, Math.min(1, (t.clientY - n.top) / n.height))
            );
          }, []),
          v = (0, a.useCallback)(() => g(), []);
        return (0, r.jsx)("div", {
          ref: d,
          style: p
            ? { animation: "card-spin-in 1.4s ease-out ".concat(n, "ms both") }
            : {},
          children: (0, r.jsxs)("div", {
            ref: i,
            onMouseMove: m,
            onMouseLeave: h,
            onTouchMove: b,
            onTouchEnd: v,
            style: {
              position: "relative",
              height: "clamp(180px, 42vw, 280px)",
              cursor: "default",
              borderRadius: o,
              background: "rgba(255,255,255,0.09)",
              backdropFilter: "blur(40px) saturate(1.8) brightness(1.08)",
              WebkitBackdropFilter: "blur(40px) saturate(1.8) brightness(1.08)",
              padding: "3px",
              boxSizing: "border-box",
              boxShadow: c,
              transformStyle: "preserve-3d",
              transition: "transform 0.18s ease-out, box-shadow 0.18s ease-out",
              willChange: "transform",
            },
            children: [
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "55%",
                  pointerEvents: "none",
                  zIndex: 10,
                  borderRadius: "".concat(o, " ").concat(o, " 0 0"),
                  background:
                    "radial-gradient(ellipse 85% 50% at 50% -5%, rgba(255,255,255,0.52) 0%, rgba(200,235,255,0.12) 45%, transparent 70%)",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: "8%",
                  right: "8%",
                  height: "1.5px",
                  pointerEvents: "none",
                  zIndex: 10,
                  borderRadius: "999px",
                  background:
                    "linear-gradient(90deg, transparent, rgba(200,235,255,0.9) 30%, rgba(255,255,255,1) 50%, rgba(200,235,255,0.9) 70%, transparent)",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  top: "8%",
                  left: 0,
                  bottom: "8%",
                  width: "1px",
                  pointerEvents: "none",
                  zIndex: 10,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 60%, transparent)",
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "30%",
                  pointerEvents: "none",
                  zIndex: 10,
                  borderRadius: "0 0 ".concat(o, " ").concat(o),
                  background:
                    "linear-gradient(to bottom, transparent, rgba(0,8,40,0.55))",
                },
              }),
              (0, r.jsx)("div", {
                ref: s,
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: o,
                  pointerEvents: "none",
                  opacity: 0,
                  transition: "opacity 0.18s",
                  zIndex: 11,
                },
              }),
              (0, r.jsx)("div", {
                style: {
                  position: "absolute",
                  inset: "3px",
                  overflow: "hidden",
                  borderRadius: "15px",
                },
                children: (0, r.jsx)(u, { card: t }),
              }),
            ],
          }),
        });
      }
      function u(e) {
        let { card: t } = e;
        return "image" === t.type
          ? (0, r.jsxs)("div", {
              className: "relative w-full h-full",
              children: [
                (0, r.jsx)(i.default, {
                  src: t.imageSrc,
                  alt: t.imageLabel,
                  fill: !0,
                  className: "object-cover",
                  style: {
                    filter: "contrast(1.1) saturate(1.2) brightness(0.65)",
                  },
                }),
                (0, r.jsx)("div", {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(145deg, rgba(60,100,200,0.18) 0%, rgba(20,40,120,0.12) 60%, transparent 100%)",
                  },
                }),
                (0, r.jsx)("div", {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,5,30,0.85), transparent 55%)",
                  },
                }),
              ],
            })
          : "localvideo" === t.type
          ? (0, r.jsxs)("div", {
              className: "relative w-full h-full",
              style: { background: "#000" },
              children: [
                (0, r.jsx)("video", {
                  autoPlay: !0,
                  loop: !0,
                  muted: !0,
                  playsInline: !0,
                  preload: "auto",
                  style: {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  },
                  children: (0, r.jsx)("source", { src: t.videoSrc }),
                }),
                (0, r.jsx)("div", {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,5,30,0.75) 0%, transparent 40%)",
                  },
                }),
              ],
            })
          : null;
      }
      function p() {
        return (0, r.jsx)("section", {
          style: { background: "#03030c" },
          className: "py-14 md:py-24 px-4 sm:px-6",
          children: (0, r.jsxs)("div", {
            className: "max-w-6xl mx-auto",
            children: [
              (0, r.jsx)("div", {
                className: "text-center mb-10",
                children: (0, r.jsxs)("h2", {
                  className:
                    "font-[family-name:var(--font-racing-sans)] text-white leading-none",
                  style: {
                    fontSize: "clamp(32px,6vw,64px)",
                    textShadow: "3px 3px 0 #ff3a3a",
                  },
                  children: [
                    "THE CULTURE",
                    (0, r.jsx)("br", {}),
                    (0, r.jsx)("span", {
                      className: "text-[#ff3a3a]",
                      style: { textShadow: "3px 3px 0 #ffdd00" },
                      children: "NEVER DIES.",
                    }),
                  ],
                }),
              }),
              (0, r.jsx)("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4",
                children: s.map((e, t) =>
                  (0, r.jsx)(d, { card: e, delay: 70 * t }, e.key)
                ),
              }),
            ],
          }),
        });
      }
    },
  },
  (e) => {
    e.O(0, [239, 441, 255, 358], () => e((e.s = 3510))), (_N_E = e.O());
  },
]);
