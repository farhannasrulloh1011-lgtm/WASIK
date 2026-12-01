import { useEffect } from "react";

const docTop = el => el.getBoundingClientRect().top + window.scrollY;

/**
 * Munculkan elemen `.reveal` saat masuk layar.
 * Penjaga "sweep" dipertahankan dari versi statis: bila IntersectionObserver
 * tidak sempat memanggil callback (tab beku/occluded), elemen di atas garis
 * bawah layar tetap ditampilkan — konten tidak pernah terkunci.
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    const items = [...document.querySelectorAll(".reveal:not(.visible)")];
    if (!items.length) return;

    let left = items.length;
    const show = el => {
      if (!el.classList.contains("visible")) {
        el.classList.add("visible");
        left -= 1;
      }
    };

    const sweep = () => {
      const line = window.scrollY + (window.innerHeight || document.documentElement.clientHeight);
      items.forEach(el => {
        if (!el.classList.contains("visible") && docTop(el) <= line) show(el);
      });
      if (!left) stop();
    };

    if (!("IntersectionObserver" in window)) {
      items.forEach(show);
      return;
    }

    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            show(e.target);
            obs.unobserve(e.target);
          }
        });
        if (!left) stop();
      },
      { threshold: 0.12 }
    );
    items.forEach(i => obs.observe(i));

    const t1 = setTimeout(sweep, 1200);
    const t2 = setTimeout(sweep, 4000);
    window.addEventListener("load", sweep, { once: true });
    window.addEventListener("scroll", sweep, { passive: true });

    function stop() {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("load", sweep);
      obs.disconnect();
    }

    return stop;
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
