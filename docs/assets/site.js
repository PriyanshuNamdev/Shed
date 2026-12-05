// Shed website behaviour: App Store link, nav state and the scroll story.
// The 3D iPhone lives in phone3d.js.

// Replace with the real App Store link once Shed is live,
// for example "https://apps.apple.com/app/id1234567890".
const APP_STORE_URL = '#download';

// Until the real link is set, the badges say "Coming soon": the hero badge jumps
// to the closing section and the closing badge is not a link at all.
const appIsLive = /^https:\/\/apps\.apple\.com\//.test(APP_STORE_URL);
document.querySelectorAll('[data-app-store]').forEach((link) => {
  if (appIsLive) link.href = APP_STORE_URL;
  else if (link.hasAttribute('data-app-store-final')) link.removeAttribute('href');
});
document.querySelectorAll('[data-coming-soon]').forEach((note) => {
  note.hidden = appIsLive;
});

const nav = document.querySelector('.site-nav');
const onNavScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 8);
onNavScroll();
window.addEventListener('scroll', onNavScroll, { passive: true });

// Logo bloom: the nav logo blooms just after the page appears; the closing
// logo blooms when it scrolls into view. CSS turns the motion off for
// reduced motion, so the logo then simply appears fanned.
document.querySelectorAll('.logo').forEach((logo) => {
  const bloom = () => logo.classList.add('is-bloomed');
  if (logo.classList.contains('logo-closing') && 'IntersectionObserver' in window) {
    const watch = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        bloom();
        watch.disconnect();
      }
    }, { threshold: 0.6 });
    watch.observe(logo);
  } else {
    setTimeout(bloom, 250);
  }
});

// The scroll story: as each step scrolls in, the phone changes to that step's
// screenshot and the demo library meter shrinks by what the step clears.
(() => {
  const stage = document.querySelector('.stage');
  const steps = [...document.querySelectorAll('[data-step]')];
  if (!stage || !steps.length) return;

  const START = { photos: 70.2, videos: 2130, shots: 9.8 }; // MB, the demo library in the screenshots
  const START_TOTAL = START.photos + START.videos + START.shots;

  // The flat phone's screenshots, used when the 3D phone isn't running.
  const screens = new Map(
    [...stage.querySelectorAll('img[data-screen]')].map((img) => [img.dataset.screen, img])
  );
  const valueEl = stage.querySelector('[data-library-value]');
  const unitEl = stage.querySelector('[data-library-unit]');
  const segs = Object.fromEntries(
    [...stage.querySelectorAll('[data-seg]')].map((el) => [el.dataset.seg, el])
  );
  const legend = Object.fromEntries(
    [...stage.querySelectorAll('[data-legend]')].map((el) => [el.dataset.legend, el])
  );
  const meterEl = stage.querySelector('[data-meter]');
  const phoneEl = stage.querySelector('[data-slot="story"]');

  // Copy fades out before it reaches the phone or the meter, so nothing overlaps.
  const copies = [...document.querySelectorAll('.beat-copy')];

  const narrow = window.matchMedia('(max-width: 860px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Ease in and out, so screens cross-fade smoothly and the meter settles gently.
  const smooth = (t) => t * t * (3 - 2 * t);
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // Where the copy rests (its sticky top, set in CSS as --settle).
  let settle = 0;
  const measureSettle = () => {
    settle = parseFloat(getComputedStyle(copies[0]).top) || window.innerHeight * 0.3;
  };

  // How far a step has played, from the step's top: it plays while the step's
  // copy rises into its resting place, so text and screen change together.
  // Reduced motion switches steps outright.
  const stepProgress = (top, vh) => {
    const begin = narrow.matches ? vh : settle + vh * 0.35;
    const t = clamp((begin - top) / Math.max(1, begin - settle));
    return reduceMotion.matches ? (t >= 0.5 ? 1 : 0) : smooth(t);
  };

  // phone3d.js reads the same progress to change the 3D phone's screen.
  window.shedStory = {
    progress: () => {
      const vh = window.innerHeight;
      return steps.map((step) => stepProgress(step.getBoundingClientRect().top, vh));
    },
  };

  const number = (digits) =>
    new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const fmt = { gb: number(2), mb1: number(1), mb0: number(0) };

  const formatSize = (mb) => {
    if (mb >= 1000) return { value: fmt.gb.format(mb / 1000), unit: 'GB' };
    if (mb < 0.05) return { value: '0', unit: 'MB' };
    return { value: (mb < 100 ? fmt.mb1 : fmt.mb0).format(mb), unit: 'MB' };
  };
  const label = (mb) => {
    const s = formatSize(mb);
    return `${s.value} ${s.unit}`;
  };

  let frame = 0;

  const render = () => {
    frame = 0;
    const vh = window.innerHeight;
    const totals = { ...START };

    // Read every position first, then write, so the browser lays out once per frame.
    const stepTops = steps.map((step) => step.getBoundingClientRect().top);
    const copyRects = copies.map((el) => el.getBoundingClientRect());
    const meterTop = meterEl.getBoundingClientRect().top;
    const phoneBottom = phoneEl.getBoundingClientRect().bottom;
    const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;
    const storyTop = stage.parentElement.getBoundingClientRect().top;

    meterEl.classList.toggle('is-shown', storyTop < vh * 0.12);

    steps.forEach((step, i) => {
      const e = stepProgress(stepTops[i], vh);

      // Each step's screenshot fades in over the last one.
      const img = screens.get(step.dataset.screen);
      if (img) img.style.opacity = e.toFixed(3);

      totals.photos += Number(step.dataset.photos || 0) * e;
      totals.videos += Number(step.dataset.videos || 0) * e;
      totals.shots += Number(step.dataset.shots || 0) * e;
    });

    copies.forEach((el, i) => {
      const r = copyRects[i];
      // Leaving: fades as it rises off its resting place, gone before it
      // reaches the nav (wide) or slides under the phone (narrow).
      const span = narrow.matches ? Math.max(48, settle - phoneBottom + 24) : Math.max(48, settle - navBottom);
      const leave = clamp((settle - 1 - r.top) / span);
      // Arriving on wide screens: hidden while it passes the meter, and fully
      // shown only once it's at least 40px clear of it.
      const arrive = narrow.matches ? 0 : clamp((r.bottom - (meterTop - 40)) / 32);
      el.style.opacity = (1 - Math.max(leave, arrive)).toFixed(3);
    });

    const total = totals.photos + totals.videos + totals.shots;
    const freed = START_TOTAL - total;
    const size = formatSize(total);
    if (valueEl.textContent !== size.value) valueEl.textContent = size.value;
    if (unitEl.textContent !== size.unit) unitEl.textContent = size.unit;

    segs.photos.style.flexGrow = totals.photos.toFixed(2);
    segs.videos.style.flexGrow = totals.videos.toFixed(2);
    segs.shots.style.flexGrow = Math.max(totals.shots, 0).toFixed(2);
    segs.freed.style.flexGrow = Math.max(freed, 0).toFixed(2);
    // A sliver of outline reads as a stray "0", so the freed segment appears once it has some width.
    segs.freed.style.opacity = freed / START_TOTAL > 0.03 ? '1' : '0';

    legend.photos.textContent = label(totals.photos);
    legend.videos.textContent = label(totals.videos);
    legend.shots.textContent = label(Math.max(totals.shots, 0));
    legend.freed.textContent = label(Math.max(freed, 0));
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  // The phone and the copy keep clear of the meter, whose height changes as its legend wraps.
  const measureMeter = () => {
    document.documentElement.style.setProperty('--meter-h', `${Math.ceil(meterEl.offsetHeight)}px`);
  };

  const measure = () => {
    measureMeter();
    measureSettle();
  };

  measure();
  render();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => {
    measure();
    schedule();
  });
  document.fonts?.ready.then(() => {
    measure();
    schedule();
  });
  reduceMotion.addEventListener?.('change', schedule);
})();
