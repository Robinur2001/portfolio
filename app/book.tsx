"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "./language";

/** The live page stays accessible; an inert paper snapshot performs the 3D turn. */
export default function Book({ children, labels }: { children: ReactNode; labels: string[] }) {
  const { language, t } = useLanguage();
  const leaves = Children.toArray(children);
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const scrollers = useRef<(HTMLDivElement | null)[]>([]);
  const current = useRef(0);
  const locked = useRef(false);
  const finishedAt = useRef(0);
  const wheel = useRef({ amount: 0, at: 0 });
  const touch = useRef<{ x: number; y: number; horizontal: boolean } | null>(null);
  const count = labels.length;

  const turn = useCallback(async (requested: number) => {
    const next = Math.max(0, Math.min(count - 1, requested));
    const previous = current.current;
    if (next === previous || locked.current || !stage.current) return;
    locked.current = true;
    wheel.current.amount = 0;
    const restoreFocus = !!scrollers.current[previous]?.contains(document.activeElement);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const forward = next > previous;
    let paper: HTMLDivElement | undefined;
    let shadow: HTMLDivElement | undefined;

    if (!reduced) {
      const source = scrollers.current[forward ? previous : next];
      if (source) {
        paper = document.createElement("div"); paper.className = "turn-sheet";
        paper.style.transform = forward ? "rotateY(0deg)" : "rotateY(-180deg)";
        paper.setAttribute("aria-hidden", "true"); paper.inert = true;
        const front = document.createElement("div"); front.className = "turn-front";
        const snapshot = source.cloneNode(true) as HTMLDivElement;
        snapshot.classList.add("page-snapshot"); snapshot.removeAttribute("tabindex");
        snapshot.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        front.appendChild(snapshot);
        const back = document.createElement("div"); back.className = "turn-back";
        paper.appendChild(front); paper.appendChild(back);
        shadow = document.createElement("div"); shadow.className = "turn-shadow";
        shadow.setAttribute("aria-hidden", "true");
        stage.current.appendChild(shadow); stage.current.appendChild(paper);
        snapshot.scrollTop = source.scrollTop;
      }
    }

    setTurning(true);
    // Forward turns reveal the next page under the outgoing sheet. Backward
    // turns keep the current page underneath until the incoming sheet settles.
    if (forward && paper) { current.current = next; setPage(next); }
    else if (!paper) { current.current = next; flushSync(() => setPage(next)); }
    if (paper && shadow) {
      const frames = [
        { transform: "rotateY(0deg) skewY(0deg)", filter: "brightness(1)" },
        { transform: "rotateY(-72deg) skewY(-2deg)", filter: "brightness(.87)", offset: .55 },
        { transform: "rotateY(-180deg) skewY(0deg)", filter: "brightness(.95)" },
      ];
      const options: KeyframeAnimationOptions = { duration: 2000, easing: "cubic-bezier(.4,0,.6,1)", fill: "both", direction: forward ? "normal" : "reverse" };
      const animation = paper.animate(frames, options);
      shadow.animate([{ opacity: 0 }, { opacity: .55, offset: .38 }, { opacity: 0 }], options);
      await animation.finished.catch(() => {});
      // Commit the live destination while the settled snapshot still covers it,
      // so removing the paper cannot expose a frame of the old page.
      if (!forward) { current.current = next; flushSync(() => setPage(next)); }
      paper.remove(); shadow.remove();
    }
    setTurning(false); locked.current = false; finishedAt.current = Date.now();
    if (restoreFocus) scrollers.current[next]?.focus({ preventScroll: true });
  }, [count]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaX && !event.deltaY) return;
      if (locked.current || Date.now() - finishedAt.current < 280) { event.preventDefault(); return; }
      const inner = scrollers.current[current.current]; if (!inner) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = (horizontal ? event.deltaX : event.deltaY) * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? inner.clientHeight : 1);
      const canRead = !horizontal && (delta > 0 ? inner.scrollTop + inner.clientHeight < inner.scrollHeight - 3 : inner.scrollTop > 3);
      if (canRead) { wheel.current.amount = 0; return; }
      event.preventDefault();
      const now = Date.now();
      if (now - wheel.current.at > 220 || Math.sign(delta) !== Math.sign(wheel.current.amount)) wheel.current.amount = 0;
      wheel.current.at = now; wheel.current.amount += delta;
      if (Math.abs(wheel.current.amount) >= 55) { void turn(current.current + Math.sign(delta)); wheel.current.amount = 0; }
    };
    const onKey = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]") || event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); void turn(current.current + (event.key === "ArrowRight" ? 1 : -1)); }
    };
    const onStart = (event: TouchEvent) => { if (event.touches.length === 1) touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY, horizontal: false }; };
    const onMove = (event: TouchEvent) => {
      const start = touch.current; if (!start || event.touches.length !== 1) return;
      const dx = event.touches[0].clientX - start.x, dy = event.touches[0].clientY - start.y;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.35) start.horizontal = true;
      if (start.horizontal) event.preventDefault();
    };
    const onEnd = (event: TouchEvent) => {
      const start = touch.current; touch.current = null;
      if (!start || !start.horizontal || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - start.x;
      if (Math.abs(dx) > 55) void turn(current.current + (dx < 0 ? 1 : -1));
    };
    const onCancel = () => { touch.current = null; };
    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("touchstart", onStart, { passive: true });
    element.addEventListener("touchmove", onMove, { passive: false });
    element.addEventListener("touchend", onEnd); element.addEventListener("touchcancel", onCancel);
    document.addEventListener("keydown", onKey);
    return () => {
      element.removeEventListener("wheel", onWheel); element.removeEventListener("touchstart", onStart);
      element.removeEventListener("touchmove", onMove); element.removeEventListener("touchend", onEnd);
      element.removeEventListener("touchcancel", onCancel); document.removeEventListener("keydown", onKey);
    };
  }, [turn]);

  return <div className="book-layout">
    <nav className="page-tabs" aria-label={t("Pagine del portfolio")}>{labels.map((label, i) => <button key={i} className={`tab-${i}`} onClick={() => turn(i)} aria-current={page === i ? "page" : undefined} disabled={turning}><span>{String(i + 1).padStart(2, "0")}</span><b>{label}</b></button>)}</nav>
    <main id="agenda" className="agenda" tabIndex={-1}>
      <div className="book-stage" ref={stage} aria-busy={turning}>
        {leaves.map((leaf, i) => <section className={`book-leaf ${page === i ? "is-current" : ""}`} key={i} aria-label={`${language === "en" ? "Page" : "Pagina"} ${i + 1}: ${labels[i]}`} inert={page !== i} aria-hidden={page !== i}><div className="leaf-scroll" ref={el => { scrollers.current[i] = el; }} tabIndex={page === i ? 0 : -1}>{leaf}</div></section>)}
      </div>
      <div className="book-controls"><button onClick={() => turn(current.current - 1)} disabled={page === 0 || turning} aria-label={t("Pagina precedente")}><ArrowLeft size={18}/></button><span aria-hidden="true">{String(page + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span><button onClick={() => turn(current.current + 1)} disabled={page === count - 1 || turning} aria-label={t("Pagina successiva")}><ArrowRight size={18}/></button></div>
      <p className="sr-only" aria-live="polite">{labels[page]}. {language === "en" ? "Page" : "Pagina"} {page + 1} {language === "en" ? "of" : "di"} {count}.</p>
    </main>
  </div>;
}
