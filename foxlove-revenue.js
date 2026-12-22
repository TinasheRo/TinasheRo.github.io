const { useState, useEffect } = React;
const h = React.createElement;
const FX = 'foxlove_assets/';

const SECTIONS = [
  { id: 'overview', nav: 'Overview' },
  { id: 'problem', nav: '01 / Challenge', num: '01', label: 'The challenge' },
  { id: 'research', nav: '02 / Research', num: '02', label: 'Research & discovery' },
  { id: 'journey', nav: '03 / Journey', num: '03', label: 'Defining the experience' },
  { id: 'mvp', nav: '04 / MVP', num: '04', label: 'MVP & iteration' },
  { id: 'collab', nav: '05 / Collaboration', num: '05', label: 'Working with engineering' },
  { id: 'testing', nav: '06 / Testing', num: '06', label: 'Evaluation' },
  { id: 'reflection', nav: '07 / Reflection', num: '07', label: 'Reflection' },
];

// shows a labelled space until the image exists in foxlove_assets/
function Fig({ f, alt, caption }) {
  const [ok, setOk] = useState(true);
  return h('figure', { className: 'fig' },
    ok ? h('a', { href: FX + f, target: '_blank', rel: 'noreferrer', 'aria-label': 'Open full size: ' + alt }, h('img', { src: FX + f, alt, loading: 'lazy', style: { display: 'block', width: '100%', height: 'auto' }, onError: () => setOk(false) }))
       : h('div', { className: 'fig-empty' }, 'Add ' + FX + f),
    caption && h('figcaption', { className: 'note' }, caption));
}

function Sec({ id, dark, title, lede, children }) {
  const s = SECTIONS.find((x) => x.id === id);
  return h('section', { id, className: 'sec' + (dark ? ' dark' : '') },
    h('div', { className: 'wrap' },
      h('p', { className: 'eyebrow' }, h('span', { className: 'num' }, s.num), s.label),
      h('h2', null, title),
      lede && h('p', { className: 'lede' }, lede),
      children));
}

function SubNav() {
  const [active, setActive] = useState('overview');
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-25% 0px -65% 0px' });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); el && io.observe(el); });
    const f = () => { const d = document.documentElement; setPct((d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100); };
    addEventListener('scroll', f, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', f); };
  }, []);
  return h('div', { className: 'subnav' },
    h('div', { className: 'wrap subnav-row' },
      h('a', { className: 'back', href: 'index.html#work' }, '← Back'),
      h('nav', { 'aria-label': 'Case study sections' },
        SECTIONS.map((s) => h('a', { key: s.id, href: '#' + s.id, className: active === s.id ? 'on' : '', 'aria-current': active === s.id ? 'true' : undefined }, s.nav)))),
    h('div', { className: 'bar', style: { width: pct + '%' } }));
}

const list = (items) => h('ol', { className: 'reqs', style: { listStyle: 'none', margin: '24px 0 0', padding: 0 } },
  items.map(([t, d], i) => h('li', { key: t }, h('span', { className: 'n' }, '0' + (i + 1)), h('div', null, h('h3', null, t), h('p', null, d)))));

function Hero() {
  return h('div', { id: 'overview', className: 'wrap' },
    h('div', { className: 'cs-hero' },
      h('div', { className: 'pills' }, h('span', { className: 'tag' }, 'Product design'), h('span', { className: 'tag' }, 'B2B AI insights'), h('span', { className: 'tag hot' }, 'Case study')),
      h('h1', null, 'Foxlove'),
      h(Fig, { f: 'hero.png', alt: 'Account manager dashboard with summary figures, account cards and recent activity', caption: 'Account manager dashboard. Client name changed.' })),
    h('dl', { className: 'meta' }, [['Role', 'Founding Product Designer'], ['Worked with', 'Founder, project manager and engineers']].map(([k, v]) =>
      h('div', { key: k }, h('dt', null, k), h('dd', null, v)))),
    h('div', { className: 'intro' },
      h('p', { className: 'eyebrow' }, 'The project'),
      h('p', null, 'Foxlove is an early-stage B2B product: an AI insight layer for consulting firms that serve other businesses. I lead design and product experience, from interviews and synthesis through to prototypes, developer handoff and testing. The project is ongoing.')));
}

function App() {
  return h('div', { className: 'dw' },
    h(SubNav),
    h('main', null,
      h(Hero),
      h(Sec, { id: 'problem', dark: true, title: 'One platform, several kinds of user', lede: 'Account managers, potential users and contributors use different parts of Foxlove. In an early-stage startup, direction and scope also change quickly, so design has to keep pace without losing sight of those people.' }),
      h(Sec, { id: 'research', title: 'Understanding pain points.', lede: 'To understand the frustrations of account managers and contributors, I used open-ended qualitative interviews and gathered feedback on early prototypes. I ran most of the sessions, taking notes and recording them. I then revisited both and used affinity mapping to group recurring points and things that stood out to me. These groups highlighted challenges around capturing client knowledge, missing context and the effort of using another tool, and they shaped our design priorities.' },
        h(Fig, { f: 'affinity-map.png', alt: 'Affinity map of interview and prototype feedback', caption: 'Affinity map of interview and prototype feedback, recreated and anonymised from my research notes.' })),
      h(Sec, { id: 'journey', title: 'Reconsidering the account manager journey.', lede: 'The original flow stopped making sense as the product developed. Input from the researcher and stakeholders suggested people needed a simpler way to give input and get on with their day.' },
        h(Fig, { f: 'user-flow.png', alt: 'User flow from sign in to each role homepage, then the delivery team logging steps', caption: 'Working user flow: sign in, choose a role, then log an insight or view impact.' }),
        h(Fig, { f: 'account-view.png', alt: 'Account page listing insights by type, contributor, confidence, date and status', caption: 'Account view: insights gathered in one table with a status for each. Client name changed.' }),
        h('p', { className: 'note' }, 'Design exploration. These screens have not been validated as an improvement.')),
      h(Sec, { id: 'mvp', title: 'Prioritising what matters.', lede: 'Not every feature belongs in a first release.' },
        list([['Focus the first release', 'I worked through structure and functionality with the team and helped deprioritise what wasn’t essential.'], ['Explore quickly', 'I make early mock-ups at pace, sometimes using AI tools for initial ideas. They are not final design; I evaluate them and make the design decisions.'], ['Adapt to change', 'As scope and direction shift, I revisit the look, structure and priorities with the founder, project manager and engineers.']]),
        h(Fig, { f: 'moodboard.png', alt: 'Moodboard of heading and table references from other products', caption: 'Moodboard: references for headings and tables.' }),
        h(Fig, { f: 'contributor-flow.png', alt: 'Contributor flow: home, insight, add insight, anything else, back to home', caption: 'Contributor flow: add one insight or several, then return home.' }),
        h(Fig, { f: 'insight-input.png', alt: 'Insight form with scenario buttons, a preview of what the account manager will see and an anonymous toggle', caption: 'Scenario prompts, a preview of what the account manager will see, and an anonymity option.' }),
        h(Fig, { f: 'impact.png', alt: 'Contributor impact page with insight counts, badges and a muted pipeline value', caption: 'Contributor impact: badges and counts lead, and pipeline value is muted so it matters less.' })),
      h(Sec, { id: 'collab', title: 'Designs the team can build.', lede: 'I present prototypes and decisions to the founder and engineers and support developer handoff. A design has to make behaviour, structure and priorities clear, as well as how a screen looks.' },
        h(Fig, { f: 'handoff.png', alt: 'Admin users table in the engineering build', caption: 'Reviewing the admin build with engineering. Personal details blurred.' })),
      h(Sec, { id: 'testing', title: 'Testing the evolving experience.', lede: 'I’m currently running remote think-aloud sessions, separate from the earlier discovery interviews. Findings will inform the next iterations.' },
        h('div', { className: 'strip' }, [['Remote', 'Format'], ['Think aloud', 'Method'], ['Ongoing', 'Status']].map(([b, s]) => h('div', { key: s }, h('b', null, b), h('span', null, s)))),
        list([['Interpretation', 'How participants read the interface and what they expect.'], ['Navigation', 'How they move through the experience and where they struggle.'], ['Understanding', 'Whether the available functionality is clear.']])),
      h(Sec, { id: 'reflection', title: 'What I’m learning.' },
        h('div', { className: 'refl' },
          h('p', null, 'As Founding Product Designer, I’ve taken responsibility for design where the direction isn’t always fixed and decisions are made together. I’ve grown in presenting decisions, working with engineers, responding to changing priorities and connecting research to product choices.'),
          h('p', null, 'I’ve also learned to separate exploring a direction from having evidence that it works.'),
          h('h3', null, 'What I’ll do next.'),
          h('p', null, 'Use the think-aloud findings to identify usability issues and decide what to change in the next iteration.')))),
    h(SiteFooter));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
