const { useState, useEffect, createContext, useContext } = React;
const h = React.createElement;
const Zoom = createContext(() => {});
const A = 'assets/';

const SECTIONS = [
  { id: 'overview', nav: 'Overview' },
  { id: 'research', nav: '01 / Research', label: 'Grounded in research' },
  { id: 'process', nav: '02 / Process', label: 'Process & collaboration' },
  { id: 'prototypes', nav: '03 / Prototypes', label: 'Early prototypes' },
  { id: 'design-system', nav: '04 / Design system', label: 'Design system' },
  { id: 'testing', nav: '05 / Testing', label: 'Testing & learning' },
  { id: 'demonstration', nav: '06 / Video demo', label: 'Video demonstration' },
  { id: 'reflection', nav: '07 / Reflection', label: 'Reflection' },
];

const SWATCHES = [
  ['Background colour', '#121212', '#f5f5f5'], ['Panel colour', '#1e1e1e', '#f5f5f5'],
  ['Primary text colour', '#f5f5f5', '#121212'], ['Accent colour', '#c1121f', '#ffffff'],
  ['Secondary text colour', '#bdbdbd', '#121212'], ['Border colour', '#2a2a2a', '#f5f5f5'],
];

const SPRINTS = [
  ['S1', 'Planning & concept', 'Weeks 4–5', 'Chose the concept and defined the cast.'],
  ['S2', 'Skeleton', 'Weeks 6–7', 'Paper, Balsamiq and Figma prototypes.'],
  ['S3', 'Narrative & comic production', 'Easter–Week 8', 'Scripted chapters for both perspectives.'],
  ['S4', 'Integration', 'Weeks 9–11', 'Built the site in HTML, CSS and JavaScript.'],
  ['S5', 'Testing & submission', 'Weeks 12–14', 'Final testing, submission and copyright appendix.'],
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

function Palette() {
  const [msg, setMsg] = useState('');
  const copy = (hex) => {
    try { navigator.clipboard.writeText(hex); } catch (_) {}
    setMsg('Copied ' + hex);
    setTimeout(() => setMsg(''), 1500);
  };
  return h('div', null,
    h('div', { className: 'swatches' }, SWATCHES.map(([n, bg, fg]) =>
      h('button', { key: n, className: 'sw', style: { background: bg, color: fg }, onClick: () => copy(bg), 'aria-label': 'Copy ' + n + ' ' + bg },
        n, h('small', null, bg)))),
    msg && h('div', { className: 'toast', role: 'status' }, msg));
}

function Sec({ id, dark, children }) {
  const s = SECTIONS.find((x) => x.id === id);
  return h('section', { id, className: 'sec' + (dark ? ' dark' : '') },
    h('div', { className: 'wrap' }, s.label && h('p', { className: 'eyebrow' }, s.nav.split(' / ')[0] + '  ' + s.label), children));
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
    ['Timeline', ['14 weeks']],
    ['Collaboration', ['Team of four']],
    ['Role', ['UI Designer', 'Project Coordinator']],
    ['Tools', ['Figma', 'Balsamiq', 'Google Sheets']],
  ];
  return h('div', { id: 'overview', className: 'wrap' },
    h('div', { className: 'cs-hero' },
      h('h1', null, 'Who Poisoned Pippy?'),
      h('p', { className: 'cs-sub' }, 'An interactive murder mystery in the browser, told from two sides.'),
      h(Fig, { src: A + 'homepage_main_pip.gif', alt: 'The Who Poisoned Pippy? homepage, with the title and two suspects drawn in white line art on black', label: 'Add ' + A + 'homepage_main_pip.gif' })),
    h('dl', { className: 'meta' }, meta.map(([k, v]) => h('div', { key: k }, h('dt', null, k), v.map((line) => h('dd', { key: line }, line))))),
    h('div', { className: 'intro' },
      h('p', { className: 'eyebrow' }, 'Overview & contribution'),
      h('p', null, 'Co-leading website design and layout within a team of four. Managed project documentation and supported team collaboration through Agile methodologies to create an engaging interactive mystery experience.')),
    h('p', { className: 'eyebrow' }, 'Impact'),
    Glance([['Shortlisted', 'for the showcase'], ['78%', 'final project mark']]));
}

function Page() {
  return h(React.Fragment, null,
    h(Hero),

    h(Sec, { id: 'research' },
      h('p', { className: 'lede', style: { marginBottom: 32 } }, 'The concept was grounded in Murray’s (1997) framework for compelling digital narrative: agency, immersion and transformation.'),
      h('div', { className: 'cols3', style: { marginTop: 0 } }, [
        ['Agency', 'Players choose which clues to examine.'],
        ['Immersion', 'Scripted dialogue and scene composition place the player inside a suspect’s perspective.'],
        ['Transformation', 'The second perspective reveals new information and changes the player’s reading of events.'],
      ].map(Mini)),
      h('p', { className: 'lede', style: { marginTop: 48 } }, 'The two-perspective structure answers what Murray calls an “encyclopedic” experience: no single viewpoint is sufficient. The full picture only emerges once both accounts have been weighed against each other, mirroring how real investigations work.'),
      h('div', { className: 'pair', style: { marginTop: 0 } },
        h('div', null, h('h3', null, 'The Boat'), h('p', null, 'SBS & The Pixel Hunt, 2015. A story told as scrolling comic panels in a browser. This informed the chapter-by-chapter structure, preventing players from skipping ahead.')),
        h('div', null, h('h3', null, 'Duck Detective: The Secret Salami'), h('p', null, 'Happy Broccoli Games, 2024. Short, character-specific dialogue carries personality, motive and unreliability without long exposition, the model for how each suspect speaks.'))),
      h('div', { style: { marginTop: 48 } },
        h(Fig, { src: A + 'Formative_Flowchart_drawio.png', alt: 'Flowchart: pick a suspect’s perspective, see all perspectives, then pick who did the murder', label: 'Add ' + A + 'Formative_Flowchart_drawio.png', caption: 'Early investigation flow · Detail from the original planning diagram' }))),

    h(Sec, { id: 'process' },
      h('h2', null, 'Running the project with agile methodologies.'),
      h('p', { className: 'lede' }, 'As project coordinator, I helped keep a 14-week project spanning visual art, writing, interface design and front-end development moving in parallel. Five sprints let design, scripting and development progress together instead of waiting on each other.'),
      h('div', { className: 'panel' },
        h('header', null, h('h3', null, 'Five sprints'), h('p', null, '14 weeks, team of four')),
        h('ul', null, SPRINTS.map(([k, t, w, d]) =>
          h('li', { key: k }, h('span', null, k), h('div', null, h('b', null, t + ' · ' + w), h('br'), d))))),
      h('div', { className: 'refl', style: { marginTop: 64 } },
        h('h3', null, 'Keeping the whole team in view'),
        h('p', null, 'As project coordinator, we didn’t have a way to track our progress, so I created and maintained a shared task tracker in Google Sheets. Every task had a named owner, a priority and a weekly status, so anyone could see where the project stood and step in early when something was stuck.')),
      h(Fig, { src: A + 'task_tracker.png', alt: 'Google Sheets task tracker with assignee, role, status, priority and due date columns', label: 'Add ' + A + 'task_tracker.png', caption: 'Task tracker · Prioritisation, ownership and weekly status across the sprints' })),

    h(Sec, { id: 'prototypes' },
      h('h2', null, 'From paper sketches to interface wireframes.'),
      h('p', { className: 'lede' }, 'We worked low-tech first: paper, then Balsamiq, then Figma, then HTML and CSS. A 12-column grid was adopted at the wireframe stage and carried into the final build, cutting down on translation errors later.'),
      h(Carousel, { slides: [
        { src: A + 'relationship_pip.png', alt: 'Hand-drawn relationship map linking Maximus, Meowtrix and Pippy', title: 'Relationship map', text: 'Hand-mapped who lied to whom, and who had a reason to want Pippy gone.' },
        { src: A + 'Case_file_-2.png', alt: 'Suspect case file for Madame Meowtrix with five locked evidence slots', title: 'Character dossier', text: 'Concepts for the case file, with locked evidence slots that fill as players investigate.' },
        { src: A + 'balsamiq_1.png', alt: 'Balsamiq wireframes: launch page, opening story and choose perspective screen, with team comments', title: 'Low-fidelity wireframes', text: 'Launch page, opening story and perspective selection, refined with team comments before Figma.' }] })),

    h(Sec, { id: 'design-system' },
      h('h2', null, 'Defining the visual language before development.'),
      h('p', { className: 'lede' }, 'Before development began, I worked with the team to define the design system in Figma: colour, typography and core UI components, so everyone designing or building a page shared the same reference.'),
      h('p', { className: 'lede' }, 'The palette uses a near-black background and dark panels for a noir tone, off-white text for legibility without harsh contrast, and a single deep-red accent (#C1121F) for interactive elements, highlighted names and clues. This teaches players to read red as interactive without needing instructions.'),
      h(Palette),
      // TYPOGRAPHY: replace with your own typography image
      h('div', { style: { marginTop: 48 } },
        h(Fig, { src: A + 'typography.png', alt: 'Design system typography', label: 'Add ' + A + 'typography.png', caption: 'Design system · Typography' })),
      h('p', { className: 'lede', style: { marginTop: 40, marginBottom: 0 } }, 'Base type sizes were set in Figma as fixed pixel values, then translated into fluid clamp() values in CSS. This preserved the proportional relationship between headings, subheadings and body text across screen sizes.')),

    h(Sec, { id: 'testing' },
      h('h2', null, 'Watching real visitors investigate.'),
      h('p', { className: 'lede' }, 'Who Poisoned Pippy? was exhibited at the Interactive Media Showcase on a public display, for visitors to pick up and play without instructions from the team. Watching them became a form of guerrilla testing: informal usability observation of real visitors, rather than a structured session.'),
      h('div', { className: 'compare' },
        h(Fig, { src: A + 'whopoisonedpip_showcase.jpeg', alt: 'The game on a monitor at the showcase, with crime scene tape on a black curtain behind', label: 'Add ' + A + 'whopoisonedpip_showcase.jpeg', caption: 'Interactive Media Showcase · Public-display play' }),
        h(Fig, { src: A + 'player_dropoff.gif', alt: 'Screen recording of the end of the page, where players had to select the next page', label: 'Add ' + A + 'player_dropoff.gif', caption: 'Where players dropped off · End of the page' })),
      h('div', { className: 'refl', style: { marginTop: 64 } },
        h('h3', null, 'If I had more time'),
        h('p', null, 'I would focus on whether the experience makes sense to users. At the showcase I watched several players drop off when they reached the end of the page and had to select the next page to continue.'))),

    h(Sec, { id: 'demonstration', dark: true },
      h('h2', null, 'Video demonstration'),
      h('p', { className: 'lede' }, 'A preview of the interactive mystery experience and its two-perspective narrative.'),
      h('video', { className: 'video', controls: true, playsInline: true, preload: 'metadata', 'aria-label': 'Screen recording of Who Poisoned Pippy? being played' },
        h('source', { src: A + 'video_whopoisonedpippy.mp4', type: 'video/mp4' })),
      h('p', { className: 'pitch-cap' }, 'Walkthrough · Exploring scenes, collecting clues and submitting a verdict')),

    h(Sec, { id: 'reflection' },
      h('h2', null, 'Designing for accessibility and feasibility, not just aesthetics.'),
      h('p', { className: 'lede' }, 'The biggest lesson came from an animated gradient background that shifted as players scrolled. It looked atmospheric in early prototypes, but proved difficult to build and introduced accessibility problems.'),
      h('div', { className: 'refl' },
        h('h3', null, 'A small visual touch became a real blocker'),
        h('p', null, 'The animated gradient repeatedly appeared as a blocker in scrum meetings. It took several sessions to behave consistently across pages, consuming more time than expected. The team had not flagged that risk before the idea was locked into the early design.'),
        h('h3', null, 'Atmosphere cannot come at the cost of access'),
        h('p', null, 'Testing against WCAG 2.2 showed that the gradient reduced contrast between the background and comic text, particularly during transitions. The continuously moving background also raised a pauseability concern. The team dropped the animation and kept a static, scroll-triggered version that retained the mood shift without dragging down contrast.'),
        h(Fig, { src: A + 'animated_gradient.gif', alt: 'Screen recording of the animated gradient background reducing contrast behind comic text', label: 'Add ' + A + 'animated_gradient.gif', caption: 'The animated gradient background · Why it failed accessibility checks' }),
        h('h3', null, 'Bring development into wireframing earlier'),
        h('p', null, 'Next time, involve developers while ideas are still being sketched rather than after designs are signed off. Agree on fallback approaches before an effect becomes a blocker, make compromises explicit, and observe real people using the build sooner.'))));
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