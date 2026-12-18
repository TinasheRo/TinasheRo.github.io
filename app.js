const h = React.createElement;

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: 'about.html' },
  { label: 'Play', href: 'play.html' },
  { label: 'Email', href: 'mailto:roseannehwami@gmail.com' },
  { label: 'Resume', href: 'Roseanne_Hwami_CV.pdf', external: true },
];

const PROJECTS = [
  {
    title: 'Resource Directory',
    href: 'resource-directory.html',
    read: '5 mins',
    cta: 'View client work',
    tags: 'UX Design · Development',
    image: 'resource_direc_assets/res_direct_mockup.png',
    alt: 'Resource Directory showing software lists by year of study',
    text: 'A central hub helping Interactive Media students find the tools, software and resources they need for their studies. 60 unique users · 328 visits in the first 2 months.',
  },
  {
    title: 'Foxlove Revenue',
    href: 'foxlove-revenue.html',
    read: '7 mins',
    slug: 'foxlove',
    locked: true,
    tags: 'UX Research · B2B SaaS',
    image: 'assets/foxlove_laptop_mockup.jpg',
    alt: 'Foxlove Revenue sign-in screen',
    text: 'Led research and product design as the sole designer, interviewing 12 target users and translating insights into iterative designs and developer-ready handoffs.',
  },

    {
    title: 'Who Poisoned Pippy?',
    href: 'who-poisoned-pippy.html',
    read: '7 mins',
    tags: 'Interactive narrative · UX design',
    image: 'assets/who_poisoned_pip_mockup.gif',
    alt: 'Who Poisoned Pippy? homepage animation: hand-drawn comic panels in black and white with the text “Help us solve this case”',
    text: 'An interactive comic murder mystery told from two suspects’ perspectives. Designed the navigation and UI and laid out the comic chapters in a team of four.',
  },
  {
    title: 'Deep within',
    comingSoon: true,
    tags: 'UX design · Research',
    image: 'assets/Deep_within_mockup.png',
    alt: 'Three Deep within screens: Explore Meditation, Your mood Journal and an AI chat offering support',
    text: "A meditation and self-care app designed to support users' wellbeing through guided sessions and mood journalling. Evaluated the prototype using think-aloud usability testing to identify navigation issues and inform design improvements.",
  },

];

function Flourish() {
  const blade = (deg) => h('path', { key: deg, d: 'M12 12 L11 1.5 Q17 4 12 12 Z', transform: 'rotate(' + deg + ' 12 12)' });
  return h('svg', { className: 'flourish', viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' },
    [0, 60, 120, 180, 240, 300].map(blade));
}

function Header() {
  return h('header', { className: 'site-header wrap' },
    h('a', { className: 'brand', href: '/', 'aria-label': 'Rose + Anne, home' },
      h('img', { className: 'brand-mark', src: 'assets/Brand__rose.svg', alt: '', width: 23, height: 23 }), 'Rose + Anne'),
    h('nav', { className: 'nav', 'aria-label': 'Main' },
      NAV.map((n) =>
        h('a', { key: n.label, href: n.href, ...(n.external && { target: '_blank', rel: 'noreferrer' }) }, n.label))));
}

function Hero() {
  return h('section', { className: 'hero-bg' },
    h('div', { className: 'hero wrap' },
      h('h1', null, 'I design thoughtful digital experiences that put people first. Based in Manchester, UK.'),
      h('p', null, 'I’m a final-year Interactive Media student at the University of York, interested in how psychology and design shape the way people interact with technology.'),
      h('p', null, 'Currently, I work at Foxlove, an early-stage B2B SaaS startup, where I wear multiple hats across product design, user research and marketing, taking products from idea to working prototype.')));
}

function ProjectCard({ project, onLocked }) {
  if (project.comingSoon) {
    return h('li', null,
      h('article', null,
        h('div', { className: 'card-media soon' },
          h('span', { className: 'card-img' },
            h('img', { src: project.image, alt: project.alt }),
            h('span', { className: 'card-overlay' },
              h('span', { className: 'card-title' }, project.title),
              h('span', { className: 'tags' }, project.tags),
              h('span', { className: 'card-cta' }, 'Coming soon'))))));
  }
  return h('li', null,
    h('article', null,
      h('a', {
        className: 'card-media', href: project.href || '#', 'aria-label': 'View ' + project.title + (project.locked ? ' (password protected)' : ''),
        onClick: project.locked ? (e) => { e.preventDefault(); onLocked(project, e.currentTarget); } : undefined,
      },
        h('span', { className: 'read-time' }, project.read + ' read'),
        h('span', { className: 'card-img' },
          h('img', { src: project.image, alt: project.alt }),
          h('span', { className: 'card-overlay', 'aria-hidden': 'true' },
            h('span', { className: 'card-title' }, project.title),
            h('span', { className: 'tags' }, project.tags),
            h('span', { className: 'card-cta' }, project.locked ? 'Enter password' : (project.cta || 'View case study'), h('span', { className: 'arrow' }, ' →')))))));
}

function Work({ onLocked }) {
  return h('section', { id: 'work', className: 'work wrap' },
    h('h2', null, 'Selected work'),
    h('ul', { className: 'cards' },
      PROJECTS.map((p, i) => h(ProjectCard, { key: p.title, project: p, index: i, onLocked }))));
}


const PASSWORD = 'tpq515';

function PasswordModal({ project, onClose }) {
  const [value, setValue] = React.useState('');
  const [show, setShow] = React.useState(false);
  const [error, setError] = React.useState(false);
  const input = React.useRef(null);
  React.useEffect(() => {
    input.current.focus();
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, []);
  const submit = (e) => {
    e.preventDefault();
    if (value === PASSWORD) {
      try { sessionStorage.setItem('unlocked:' + project.slug, '1'); } catch (_) {}
      location.href = project.href;
    } else {
      setError(true);
      input.current.focus();
    }
  };
  return h('div', { className: 'modal-backdrop', onMouseDown: (e) => e.target === e.currentTarget && onClose() },
    h('div', { className: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'modal-title' },
      h('div', { className: 'modal-top' },
        h('p', { className: 'modal-eyebrow' }, 'Protected client work'),
        h('button', { className: 'modal-x', onClick: onClose, 'aria-label': 'Close' }, '×')),
      h('h2', { id: 'modal-title' }, project.title),
      h('p', { className: 'modal-text' }, 'This client work is password protected. Enter the password to view the project.'),
      h('form', { onSubmit: submit, noValidate: true },
        h('label', { htmlFor: 'pw' }, 'Password'),
        h('div', { className: 'pw-field' + (error ? ' bad' : '') },
          h('input', {
            id: 'pw', ref: input, type: show ? 'text' : 'password', value, placeholder: 'Enter password',
            autoComplete: 'off', 'aria-invalid': error, 'aria-describedby': error ? 'pw-err' : undefined,
            onChange: (e) => { setValue(e.target.value); setError(false); },
          }),
          h('button', { type: 'button', className: 'pw-show', onClick: () => setShow(!show), 'aria-pressed': show }, show ? 'Hide' : 'Show')),
        error && h('p', { id: 'pw-err', className: 'pw-err', role: 'alert' }, 'That password isn’t right. Please try again.'),
        h('button', { type: 'submit', className: 'pw-go' }, 'View case study →')),
      h('p', { className: 'modal-help' }, 'Need access? ',
        h('a', { href: 'mailto:roseannehwami@gmail.com?subject=' + encodeURIComponent(project.title + ' case study access') }, 'Get in touch.'))));
}

// Blob layout for the whole home page (positions are fractions of the page's width and height)
const PAGE_BLOBS = [
  { hx: 0.12, hy: 0.06, ax: 0.20, ay: 0.04, px: 17000, py: 23000, ph: 0.0, pull: 0.30 },
  { hx: 0.50, hy: 0.03, ax: 0.24, ay: 0.03, px: 21000, py: 15000, ph: 2.0, pull: 0.24 },
  { hx: 0.85, hy: 0.08, ax: 0.16, ay: 0.04, px: 19000, py: 27000, ph: 4.0, pull: 0.38 },
  { hx: 0.25, hy: 0.42, ax: 0.22, ay: 0.05, px: 23000, py: 19000, ph: 1.0, pull: 0.28 },
  { hx: 0.78, hy: 0.62, ax: 0.18, ay: 0.05, px: 18000, py: 25000, ph: 3.0, pull: 0.34 },
  { hx: 0.20, hy: 0.84, ax: 0.22, ay: 0.04, px: 25000, py: 17000, ph: 5.0, pull: 0.26 },
];

function App() {
  const blobs = React.useRef(null);
  useHeroBlobs(blobs, PAGE_BLOBS);
  const [lock, setLock] = React.useState(null);
  const close = () => { lock && lock.el && lock.el.focus(); setLock(null); };
  return h(React.Fragment, null,
    h('div', { className: 'page-bg' },
      h('div', { className: 'blobs', ref: blobs, 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i'), h('i'), h('i')),
      h(Header),
      h('main', null, h(Hero), h(Work, { onLocked: (project, el) => setLock({ project, el }) }))),
    h(SiteFooter),
    lock && h(PasswordModal, { project: lock.project, onClose: close }));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));