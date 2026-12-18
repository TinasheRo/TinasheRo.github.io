const { useState, useEffect, createContext, useContext } = React;
const h = React.createElement;
const Zoom = createContext(() => {});
const RD = 'resource_direc_assets/';

const SECTIONS = [
  { id: 'overview', nav: 'Overview' },
  { id: 'problem', nav: '01 / Problem', label: 'Problem space' },
  { id: 'discovery', nav: '02 / Discovery', label: 'Discovery & research' },
  { id: 'prototyping', nav: '03 / Prototyping', label: 'Low-fi prototypes' },
  { id: 'requirements', nav: '04 / Requirements', label: 'Requirements' },
  { id: 'hifi', nav: '05 / High-Fidelity', label: 'High-fidelity & branding' },
  { id: 'impact', nav: '06 / Impact', label: 'Impact & results' },
  { id: 'reflection', nav: '07 / Reflection', label: 'Reflection' },
];

const Mini = ([title, text]) => h('div', { className: 'mini', key: title }, h('h4', null, title), h('p', null, text));

function Fig({ src, alt, caption, label }) {
  const [ok, setOk] = useState(true);
  const zoom = useContext(Zoom);
  return h('figure', { className: 'fig' },
    ok
      ? h('button', { className: 'fig-btn', onClick: () => zoom({ src, alt, caption }), 'aria-label': 'Enlarge image: ' + alt },
          h('img', { src, alt, onError: () => setOk(false) }))
      : h('div', { className: 'fig-empty' }, label || alt),
    caption && h('figcaption', null, caption));
}

function Pitch() {
  const [ok, setOk] = useState(true);
  return ok
    ? h('video', { className: 'video', controls: true, preload: 'metadata', playsInline: true, 'aria-label': 'Video pitch of the Student Resource Directory' },
        h('source', { src: RD + 'pitch.mp4', type: 'video/mp4', onError: () => setOk(false) }))
    : h(Fig, { src: RD + 'hifi-foundations-demo.gif', alt: 'The Student Resource Directory showing Year 1 modules, software and hardware for Foundations of Interactive Media' });
}

function Carousel({ slides }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const s = slides[i];
  const go = (d) => setI((i + d + n) % n);
  return h('div', { className: 'car', role: 'group', 'aria-roledescription': 'carousel', 'aria-label': 'Prototype iterations' },
    h('div', { className: 'car-row' },
      h('button', { type: 'button', className: 'car-btn', onClick: () => go(-1), 'aria-label': 'Previous slide' }, '←'),
      h(Fig, { key: i, src: s.src, alt: s.alt, label: 'Add ' + s.src }),
      h('button', { type: 'button', className: 'car-btn', onClick: () => go(1), 'aria-label': 'Next slide' }, '→')),
    h('div', { className: 'car-text', 'aria-live': 'polite' },
      h('p', { className: 'car-count' }, (i + 1) + ' / ' + n),
      h('h3', null, s.title),
      h('p', null, s.text)));
}

function Sec({ id, dark, children }) {
  const s = SECTIONS.find((x) => x.id === id);
  return h('section', { id, className: 'sec' + (dark ? ' dark' : '') },
    h('div', { className: 'wrap' }, s.label && h('p', { className: 'eyebrow' }, id === 'reflection' ? '07 ' + s.label : s.nav.split(' / ')[0] + '  ' + s.label), children));
}

function useActive() {
  const [active, setActive] = useState('overview');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-25% 0px -65% 0px' });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

function SiteHeader() {
  const links = [['Work', 'index.html#work'], ['About', 'about.html'], ['Play', 'play.html'], ['Resume', 'Roseanne_Hwami_CV.pdf']];
  return h('header', { className: 'cs-header wrap' },
    h('a', { className: 'brand', href: 'index.html', 'aria-label': 'Rose + Anne, home' },
      h('img', { className: 'brand-mark', src: 'assets/Brand__rose.svg', alt: '', width: 23, height: 23 }), 'Rose + Anne'),
    h('nav', { className: 'nav', 'aria-label': 'Main' },
      links.map(([l, href]) => h('a', { key: l, href, ...(l === 'Resume' && { target: '_blank', rel: 'noreferrer' }) }, l))));
}

function SubNav({ active }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const f = () => { const d = document.documentElement; setPct((d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100); };
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return h('div', { className: 'subnav' },
    h('div', { className: 'wrap subnav-row' },
      h('a', { className: 'back', href: 'index.html#work' }, '← Back'),
      h('nav', { 'aria-label': 'Case study sections' },
        SECTIONS.map((s) => h('a', { key: s.id, href: '#' + s.id, className: active === s.id ? 'on' : '', 'aria-current': active === s.id ? 'true' : undefined }, s.nav)))),
    h('div', { className: 'bar', style: { width: pct + '%' } }));
}

const Glance = (items, note) => h(React.Fragment, null,
  h('div', { className: 'glance' }, items.map(([b, l]) => h('div', { key: l }, h('b', null, b), h('span', null, l)))),
  note && h('p', { className: 'note glance-note' }, note));

function Hero() {
  const meta = [
    ['Timeline', ['2 months']],
    ['Collaboration', ['Manager and co-worker (fellow designer)']],
    ['Role', ['Co-Product Designer', 'Co-Web Developer']],
    ['Tools', ['Figma', 'Sheets', 'GitHub Pages (to ship)']],
  ];
  return h('div', { id: 'overview', className: 'wrap' },
    h('div', { className: 'cs-hero' },
      h('h1', null, 'The Student Resource Directory'),
      h('p', { className: 'cs-sub' }, 'Turning scattered information into one place where students can find what they need and save time.'),
      h(Pitch)),
    h('dl', { className: 'meta' }, meta.map(([k, v]) => h('div', { key: k }, h('dt', null, k), v.map((line) => h('dd', { key: line }, line))))),
    h('div', { className: 'intro' },
      h('p', { className: 'eyebrow' }, 'Overview & contribution'),
      h('p', null, 'The directory is a page where students can quickly find their software, hardware and information before their module even starts, giving them a head start. I co-led the strategy and direction of the product, and built and shipped the central resource directory as a live site.')),
    h('p', { className: 'eyebrow' }, 'Impact'),
    Glance([['60', 'users in the first two months'], ['328', 'visits 2 months after launch'], ['12', 'modules brought into one structure']]));
}

function Requirements() {
  return h(Sec, { id: 'requirements' },
    h('h2', null, 'Requirements before coding.'),
    h('div', { className: 'compare', style: { marginTop: 32 } },
      h(Fig, { src: RD + 'requirements-functional.png', alt: 'Planning sheet listing functional requirements FR1 to FR9', label: 'Add ' + RD + 'requirements-functional.png', caption: 'Functional requirements' }),
      h(Fig, { src: RD + 'requirements-non-functional.png', alt: 'Planning sheet listing non-functional requirements NFR1 to NFR8', label: 'Add ' + RD + 'requirements-non-functional.png', caption: 'Non-functional requirements' })),
    h('div', { className: 'pair' },
      h('div', null, h('h3', null, 'Where it got difficult'), h('p', null, 'NFR1 was an issue. At first I struggled to work in Bootstrap in a way that would scale. Building one module page was straightforward, but keeping every page consistent as more modules were added was not.')),
      h('div', null, h('h3', null, 'How I solved it'), h('p', null, 'I researched how Bootstrap projects are structured, started from existing templates and tweaked them to fit the directory. That gave us one reusable layout for every module.'))));
}

function Impact() {
  const stats = [['60', 'unique users', 'Students who visited the directory.'], ['328', 'visits in two months', 'Visits in the first two months after launch.'], ['12', 'modules in one structure', 'Software, hardware and resources gathered into a single structure.']];
  return h(Sec, { id: 'impact' },
    h('h2', null, 'Real students, using it.'),
    h('p', { className: 'lede' }, 'The directory went live for Interactive Media students at the University of York and was used from the start.'),
    h('div', { className: 'impact' }, stats.map(([n, l, d]) =>
      h('div', { className: 'stat', key: l }, h('b', null, n), l, h('p', null, d)))),
    h('blockquote', { className: 'quote-light' },
      '“A well designed, smooth resource.” “It is all working as expected, and no issues so far!”',
      h('cite', null, 'Feedback from University of York staff after handover')),
    h('div', { className: 'pair' },
      h('div', null, h('h3', null, 'Less hunting'), h('p', null, 'Students can check what software and hardware a module needs in one place, instead of opening each module page to find out.')),
      h('div', null, h('h3', null, 'Easy to extend'), h('p', null, 'Because every module uses the same template, staff can add new modules without redesigning anything.'))));
}

function Page() {
  return h(React.Fragment, null,
    h(Hero),
    h(Sec, { id: 'problem', dark: true },
      h('h2', { className: 'prob-h' }, 'Interactive Media students were spending more time hunting for software and hardware information than actually learning how to use it.'),
      h('p', { className: 'prob-end' }, 'My job was to turn scattered information into a single place where it is accessible for students and lecturers.')),
    h(Sec, { id: 'discovery' },
      h('p', { className: 'lede' }, 'To understand the existing experience, I audited 12+ Interactive Media modules and investigated how students accessed software, hardware and learning resources.'),
      h(Fig, { src: RD + 'audit-sheet.png', alt: 'Content audit spreadsheet listing each module’s software and hardware, whether it is mentioned on the page, its purpose, and where it is used', label: 'Add ' + RD + 'audit-sheet.png', caption: 'Content audit · Google Sheets' })),
    h(Sec, { id: 'prototyping' },
      h('h2', null, 'Prototyping a simpler way to find resources.'),
      h(Carousel, { slides: [
        { src: RD + 'sketch-paper-layout.png', alt: 'Paper sketch of the directory layout', title: 'Paper sketch', text: 'A year heading, module list and content area.' },
        { src: RD + 'sketch-content-structure.png', alt: 'Sketch of the content structure for each resource', title: 'Content structure', text: 'Resource name, purpose, use in assessment, link and software version.' },
        { src: RD + 'lofi-initial.png', alt: 'Initial wireframe with dropdown-led navigation', title: 'Initial approach', text: 'A central directory of software, hardware and learning tools. Feedback from my lecturer showed it needed too many clicks to reach the right resource.' },
        { src: RD + 'lofi-revised.png', alt: 'Revised wireframe with year tabs, grouped modules and download buttons', title: 'Revised approach', text: 'I used the law of proximity to group modules, making the navigation easier to scan.' }] })),
    h(Requirements),
    h(Sec, { id: 'hifi' },
      h('h2', null, 'A familiar university experience.'),
      h('div', { className: 'compare' },
        h(Fig, { src: RD + 'hifi-creative-coding.png', alt: 'High-fidelity directory for Creative Coding I showing required and useful software', label: 'Add ' + RD + 'hifi-creative-coding.png', caption: 'Creative Coding I · Year 1' }),
        h(Fig, { src: RD + 'hifi-foundations-demo.gif', alt: 'Animated walkthrough of the directory for Foundations of Interactive Media', label: 'Add ' + RD + 'hifi-foundations-demo.gif', caption: 'Foundations of Interactive Media · Year 1' })),
      h('div', { className: 'compare', style: { marginTop: 40 } },
        h(Fig, { src: RD + 'ds-colour-type.png', alt: 'Design system: colour palette and typography', label: 'Add ' + RD + 'ds-colour-type.png', caption: 'Design system · Colour & typography' }),
        h(Fig, { src: RD + 'ds-components.png', alt: 'Design system: buttons, year tabs, sidebar and resource cards', label: 'Add ' + RD + 'ds-components.png', caption: 'Design system · Components' }))),
    h(Impact),
    h(Sec, { id: 'reflection' },
      h('h2', null, 'Reflection'),
      h('p', { className: 'lede' }, 'We had two months to bring the Resource Directory to life, and I’m proud of how far we got. Seeing it go live and knowing students were already accessing it made the work feel worthwhile. But looking back, there are definitely things I’d love to have explored further.'),
      h('div', { className: 'refl' },
        h('h3', null, 'Learning to communicate my ideas'),
        h('p', null, 'One thing I learnt was how important it is to show my thinking, not just the final design. Creating different iterations of the directory helped me explain my design decisions to my manager, get feedback and make changes along the way. It made me realise that design is also about being able to communicate why something works, not just how it looks.'),
        h('h3', null, 'Looking beyond the numbers'),
        h('p', null, 'Seeing 60 unique users and 328 visits in the first two months was exciting because it showed that people were using the directory. However, I only had access to Google Analytics, so I couldn’t really understand what the experience was like for students.'),
        h('p', null, 'If I had more time, I’d love to introduce a short feedback survey through the VLE and carry out usability testing. I’d want to know whether students could easily find what they needed, what they found confusing and what could be improved. I think this would have given me a much better understanding of the directory’s impact.'),
        h('h3', null, 'What I’d do differently'),
        h('p', null, 'During development, I came across some challenges with navigation. It made me realise that I needed to think more about how everything connects before getting into the coding. If I did this project again, I’d spend more time planning the navigation and testing it before implementation.'),
        h('p', null, 'Working remotely was also a learning experience. I had to manage my own tasks, stay organised and communicate with others to keep things moving. It helped me become more independent while recognising when collaboration was needed.'),
        h('p', null, 'Overall, I’m proud that we took something that started as scattered information and turned it into a live resource that students can actually use. It’s taught me that getting a product live is only part of the process. There’s always more to learn from the people using it, and that’s something I’d carry into my next project.'))));
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [item]);
  if (!item) return null;
  return h('div', { className: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': item.alt, onClick: onClose },
    h('button', { className: 'lb-x', onClick: onClose, 'aria-label': 'Close image' }, '×'),
    h('img', { src: item.src, alt: item.alt, onClick: (e) => e.stopPropagation() }),
    item.caption && h('p', null, item.caption));
}

function App() {
  const [zoom, setZoom] = useState(null);
  const active = useActive();
  return h(Zoom.Provider, { value: setZoom },
    h(SiteHeader), h(SubNav, { active }),
    h('main', null, h(Page)),
    h(SiteFooter),
    h(Lightbox, { item: zoom, onClose: () => setZoom(null) }));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));