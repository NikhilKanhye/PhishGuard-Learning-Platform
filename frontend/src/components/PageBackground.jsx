import React from 'react';
import './pageBackground.css';
/* Animated, purely decorative backgrounds - one scene per page.
 * Pass the page key (login, register, forgot, reset, dashboard, lessons,
 * scenarios, quiz, records, manage, questions, users, reports).
 * Every scene mixes page-specific icons with the shared phishing-awareness
 * motif (envelopes with warning flags, shields, hooks). */
const RED = '#e5606d';
const ICONS = {
  mail: <>
    <rect x="12" y="26" width="76" height="52" rx="8" fill="#fff" fillOpacity=".8" />
    <path d="M16 32L50 58L84 32" />
  </>,
  phish: <>
    <rect x="10" y="30" width="72" height="50" rx="8" fill="#fff" fillOpacity=".8" />
    <path d="M14 36L46 60L78 36" />
    <circle cx="82" cy="28" r="14" fill="#f06a76" stroke="none" />
    <path d="M82 21v8m0 5v1" stroke="#fff" strokeWidth="5" />
  </>,
  shield: <>
    <path d="M50 10L82 22V48C82 68 68 82 50 90C32 82 18 68 18 48V22Z" fill="#fff" fillOpacity=".75" />
    <path d="M36 50L47 61L66 38" />
  </>,
  lock: <>
    <rect x="24" y="44" width="52" height="40" rx="8" fill="#fff" fillOpacity=".8" />
    <path d="M34 44V32a16 16 0 0 1 32 0V44" />
    <circle cx="50" cy="62" r="5" />
    <path d="M50 67V74" />
  </>,
  key: <>
    <circle cx="28" cy="50" r="15" fill="#fff" fillOpacity=".8" />
    <path d="M43 50H90M74 50V64M84 50V59" />
  </>,
  hook: <>
    <circle cx="50" cy="8" r="4" />
    <path d="M50 12V62C50 90 86 90 86 60M78 68L86 58L94 68" />
  </>,
  bars: <>
    <path d="M12 86H88" />
    <rect x="20" y="52" width="16" height="34" rx="3" fill="#fff" fillOpacity=".8" />
    <rect x="42" y="34" width="16" height="52" rx="3" fill="#fff" fillOpacity=".8" />
    <rect x="64" y="16" width="16" height="70" rx="3" fill="#fff" fillOpacity=".8" />
  </>,
  gear: <>
    <circle cx="50" cy="50" r="24" fill="#fff" fillOpacity=".8" />
    <circle cx="50" cy="50" r="9" />
    <path d="M50 8V22M50 78V92M8 50H22M78 50H92M20 20L30 30M70 70L80 80M80 20L70 30M30 70L20 80" strokeWidth="9" />
  </>,
  user: <>
    <circle cx="50" cy="34" r="15" fill="#fff" fillOpacity=".8" />
    <path d="M20 88C20 64 34 58 50 58C66 58 80 64 80 88Z" fill="#fff" fillOpacity=".8" />
  </>,
  book: <>
    <path d="M50 24C38 16 22 16 10 22V78C22 72 38 72 50 80C62 72 78 72 90 78V22C78 16 62 16 50 24Z" fill="#fff" fillOpacity=".8" />
    <path d="M50 24V80" />
  </>,
  bulb: <>
    <path d="M50 10a26 26 0 0 0-14 48V68H64V58A26 26 0 0 0 50 10Z" fill="#fff" fillOpacity=".8" />
    <path d="M40 78H60M44 88H56" />
  </>,
  question: <>
    <path d="M32 36C32 10 70 10 68 36C67 52 50 50 50 66" />
    <circle cx="50" cy="84" r="4" fill="currentColor" />
  </>,
  check: <path d="M20 52L42 74L82 26" strokeWidth="9" />,
  cross: <path d="M24 24L76 76M76 24L24 76" strokeWidth="9" />,
  clock: <>
    <circle cx="50" cy="50" r="38" fill="#fff" fillOpacity=".8" />
    <path d="M50 26V50L68 62" />
  </>,
  magnifier: <>
    <circle cx="42" cy="42" r="28" fill="#fff" fillOpacity=".6" />
    <path d="M63 63L90 90" strokeWidth="8" />
  </>,
  clipboard: <>
    <rect x="22" y="18" width="56" height="72" rx="8" fill="#fff" fillOpacity=".8" />
    <rect x="38" y="8" width="24" height="16" rx="5" fill="#fff" />
    <path d="M36 46H64M36 60H64M36 74H52" />
  </>,
  refresh: <>
    <path d="M82 50A32 32 0 1 1 68 24" />
    <path d="M84 10V32H62" />
  </>,
  flag: <>
    <path d="M28 90V12" />
    <path d="M28 14H80L68 32L80 50H28Z" fill="#f06a76" fillOpacity=".55" />
  </>,
  doc: <>
    <rect x="22" y="10" width="56" height="80" rx="6" fill="#fff" fillOpacity=".8" />
    <path d="M34 34H66M34 50H66M34 66H54" />
  </>,
  pie: <>
    <circle cx="50" cy="50" r="38" fill="#fff" fillOpacity=".8" />
    <path d="M50 50V12M50 50L83 69" />
  </>,
  pencil: <>
    <path d="M18 82L26 56L66 16L84 34L44 74Z" fill="#fff" fillOpacity=".8" />
    <path d="M58 24L76 42" />
  </>,
  badge: <>
    <circle cx="50" cy="38" r="26" fill="#fff" fillOpacity=".8" />
    <path d="M38 60L32 92L50 82L68 92L62 60M40 38L48 46L62 30" />
  </>,
  trend: <>
    <path d="M10 78L38 50L56 64L88 26" />
    <path d="M68 26H88V46" />
  </>,
  sliders: <>
    <path d="M14 28H86M14 50H86M14 72H86" />
    <circle cx="34" cy="28" r="8" fill="#fff" />
    <circle cx="66" cy="50" r="8" fill="#fff" />
    <circle cx="44" cy="72" r="8" fill="#fff" />
  </>,
};
const PAL = {
  login: ['#eaf3ff', '#f1ecff', '#4f6fe0', '#7b5cd6'],
  register: ['#e6f8f0', '#ebf4ff', '#1c9e7e', '#3b8fd0'],
  forgot: ['#fff3e2', '#fdecf0', '#d98a2b', '#e0607a'],
  reset: ['#e4f6f8', '#e9eeff', '#1798a6', '#5470d6'],
  dashboard: ['#eeeafd', '#e6f3ff', '#6b4dd7', '#25b3ca'],
  lessons: ['#e8f6ee', '#e9f1ff', '#2f8f6a', '#386ac4'],
  scenarios: ['#ffeee6', '#fdeaf3', '#df664f', '#c04a8a'],
  quiz: ['#f2ebff', '#ffeceb', '#7650c5', '#ef6d5a'],
  records: ['#fff4e0', '#f3ecfb', '#bd7a24', '#7a5ac9'],
  manage: ['#e6f0fb', '#e6f6f3', '#276e9d', '#1c9e8e'],
  questions: ['#eaeffb', '#f2eafb', '#4a63c4', '#9a5ac0'],
  users: ['#e5f3fb', '#e8f6ee', '#1f7fae', '#2f9e6a'],
  reports: ['#fff6e5', '#e8f3ff', '#c4851f', '#2a78b8'],
};
/* Small reusable animated pieces */
const Flow = ({ d, c, o = .5 }) => <path className="fl" d={d} fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" opacity={o} />;
const Line = ({ d,
  c,
  w = 5,
  t = 7,
  dl = 0,
  o = .5
}) => <path className="a dw" pathLength="1" d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} style={{ '--t': t + 's', '--d': dl + 's' }} />;
const Ring = ({ x,
  y,
  r,
  c,
  t = 14,
  rev
}) => <circle className={'a ' + (rev ? 'spr' : 'sp')} cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth="2.5" strokeDasharray="10 14" opacity=".45" style={{ '--t': t + 's' }} />;
const Bar = ({ x,
  y,
  w = 38,
  h,
  c,
  d = 0
}) => <rect className="a gr" x={x} y={y - h} width={w} height={h} rx="8" fill={c} opacity=".4" style={{ '--t': '4.5s', '--d': d + 's' }} />;
const Tog = ({ x,
  y,
  c,
  d = 0
}) => <g transform={`translate(${x} ${y})`} opacity=".65">
    <rect width="76" height="38" rx="19" fill="#fff" stroke={c} strokeWidth="3" />
    <circle className="a tg" cx="57" cy="19" r="13" fill={c} style={{ '--t': '5s', '--d': d + 's' }} />
  </g>;
const Field = ({ x,
  y,
  c,
  d = 0
}) => <g transform={`translate(${x} ${y})`} opacity=".75">
    <g className="a f" style={{ '--t': '6s', '--d': d + 's' }}>
      <rect width="290" height="52" rx="14" fill="#fff" stroke={c} strokeWidth="2.5" strokeOpacity=".5" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <circle key={i} cx={30 + i * 24} cy="26" r="6" fill={c} opacity=".6" />)}
    </g>
  </g>;
const Card = ({ x,
  y,
  d,
  c
}) => <g transform={`translate(${x} ${y})`}>
    <g className="a rs" style={{ '--t': '11s', '--d': d + 's' }}>
      <rect width="260" height="74" rx="14" fill="#fff" fillOpacity=".85" stroke={c} strokeOpacity=".5" strokeWidth="2.5" />
      <circle cx="34" cy="37" r="14" fill={c} opacity=".35" />
      <path d="M62 28H200M62 46H160" stroke={c} strokeWidth="6" strokeLinecap="round" opacity=".35" />
      <circle cx="228" cy="37" r="12" fill="#f06a76" />
      <path d="M228 31v8m0 4v1" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </g>
  </g>;
const Opts = ({ x, y, c }) => ['A', 'B', 'C', 'D'].map((l, i) => <g key={l} transform={`translate(${x + i * 68} ${y})`} opacity=".7">
  <circle r="26" fill="#fff" stroke={c} strokeWidth="3" />
  <text textAnchor="middle" y="8" fontSize="22" fontWeight="700" fill={c} fontFamily="DM Sans,sans-serif">
    {l}
  </text>
  {i === 1 && <g className="a pop" style={{ '--t': '6s' }}>
    <circle r="26" fill={c} />
    <path d="M-11 0L-3 9L12-8" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>}
</g>);
/* Scenes: items are [icon, x, y, scale, animation, colour(0 accent,1 second,2 red,3 slate), seconds, delay]
 * Layout note: page content is an opaque column on the left, so the big "hero" artwork sits in the
 * right-hand strip (app pages) or the top/bottom bands (auth pages), where it stays visible. */
const SCENES = {
  // Sign in background.
  login: {
    items: [['lock', 1180, 85, 1.6, 'pp', 0, 5], ['hook', 640, 45, 1.4, 'dg', 1, 4], ['hook', 900, 40, 1.1, 'dg', 1, 5, -1], ['lock', 420, 100, .9, 'f', 1, 7, -3], ['phish', 880, 825, 1.1, 'f', 2, 6], ['key', 1360, 815, 1.1, 'f', 0, 7, -2], ['shield', 250, 810, 1.4, 'f', 0, 6, -1], ['user', 760, 830, .8, 'f', 3, 6]],
    extra: (A, B) => <>
      <Ring x={1180} y={85} r={115} c={A} />
      <Ring x={1180} y={85} r={158} c={B} t={22} rev />
      <Field x={420} y={790} c={A} />
      <Field x={1000} y={790} c={B} d={-2} />
    </>
  },
  // Register background.
  register: {
    items: [['user', 1180, 85, 1.6, 'pp', 0, 5], ['user', 930, 70, .8, 'f', 1, 6], ['user', 1390, 75, .8, 'f', 0, 7, -2], ['badge', 640, 60, 1, 'f', 1, 6], ['shield', 700, 815, 1.3, 'pp', 0, 5, -1], ['user', 930, 830, .9, 'f', 1, 6], ['user', 1300, 825, .9, 'f', 0, 7, -2], ['check', 1110, 820, 1, 'pop', 0, 6], ['check', 430, 820, .9, 'pop', 0, 7, -3], ['clipboard', 250, 805, 1.1, 'f', 1, 7]],
    extra: (A, B) => <>
      <Flow d="M1180 85L930 70" c={A} />
      <Flow d="M1180 85L1390 75" c={B} />
      <Flow d="M700 815L930 830" c={A} />
      <Flow d="M930 830L1300 825" c={B} />
      <Ring x={1180} y={85} r={120} c={A} />
    </>
  },
  // Forgot password background.
  forgot: {
    items: [['key', 1180, 85, 1.6, 'f', 0, 6], ['question', 900, 60, 1, 'bob', 1, 5], ['question', 1380, 90, 1, 'bob', 2, 6, -2], ['question', 500, 70, .9, 'bob', 0, 5, -1], ['magnifier', 1150, 815, 1.2, 'sw', 1, 7], ['key', 700, 820, 1, 'f', 1, 6, -2], ['lock', 250, 805, 1.1, 'f', 0, 7], ['mail', 900, 825, 1, 'f', 3, 6, -1], ['phish', 1370, 805, 1, 'f', 2, 6, -3]],
    extra: (A, B) => <>
      <Ring x={1180} y={85} r={118} c={A} t={18} />
      <Flow d="M900 60Q1040 30 1180 85" c={B} />
    </>
  },
  // Reset password background.
  reset: {
    items: [['refresh', 1180, 85, 1.6, 'sp', 0, 12], ['lock', 1180, 85, .65, 'pp', 1, 4], ['refresh', 500, 70, .8, 'spr', 1, 14], ['key', 900, 820, 1, 'f', 0, 6], ['check', 1300, 815, 1, 'pop', 0, 6], ['shield', 250, 805, 1.2, 'f', 0, 6, -1], ['lock', 1100, 825, .9, 'f', 1, 7, -2], ['refresh', 600, 825, .9, 'sp', 0, 9]],
    extra: (A, B) => <>
      <Bar x={760} y={130} w={28} h={60} c={RED} d={0} />
      <Bar x={800} y={130} w={28} h={60} c="#e6a440" d={.4} />
      <Bar x={840} y={130} w={28} h={60} c={B} d={.8} />
      <Bar x={880} y={130} w={28} h={60} c={A} d={1.2} />
      <Ring x={1180} y={85} r={130} c={B} t={20} rev />
    </>
  },
  // Dashboard background.
  dashboard: {
    items: [['shield', 1295, 290, 2.3, 'pp', 0, 5], ['pie', 1300, 95, 1, 'sp', 1, 30], ['phish', 1230, 560, 1.3, 'f', 2, 6, -2], ['user', 1330, 640, .9, 'f', 3, 6], ['trend', 1000, 55, 1, 'f', 1, 6], ['phish', 300, 200, 1.2, 'f', 2, 6, -1], ['bars', 300, 800, 1, 'f', 0, 7]],
    extra: (A, B) => <>
      <Line d="M700 90L800 55L900 80L1000 40L1100 70L1190 28" c={B} w={6} />
      <Ring x={1295} y={290} r={150} c={A} />
      <Ring x={1295} y={290} r={190} c={B} t={24} rev />
      <Bar x={1190} y={880} w={30} h={110} c={A} d={0} />
      <Bar x={1232} y={880} w={30} h={170} c={B} d={.5} />
      <Bar x={1274} y={880} w={30} h={100} c={A} d={1} />
      <Bar x={1316} y={880} w={30} h={210} c={B} d={1.5} />
      <Bar x={1358} y={880} w={30} h={150} c={A} d={2} />
    </>
  },
  // Awareness lessons background.
  lessons: {
    items: [['book', 1295, 290, 2.3, 'f', 0, 7], ['bulb', 1295, 90, 1.2, 'pp', 1, 4], ['flag', 1240, 600, 1.4, 'f', 2, 6], ['magnifier', 1290, 770, 1.5, 'sw', 0, 8], ['check', 1000, 55, .9, 'pop', 0, 6], ['bulb', 850, 55, .8, 'pp', 1, 5, -2], ['badge', 300, 190, 1.3, 'f', 1, 6, -1], ['phish', 300, 770, 1.2, 'f', 2, 6, -2], ['book', 300, 480, 1, 'f', 1, 8]],
    extra: (A, B) => <>
      <Line d="M1215 450H1390" c={A} t={6} />
      <Line d="M1215 480H1350" c={B} t={6} dl={.6} />
      <Line d="M1215 510H1380" c={A} t={6} dl={1.2} />
    </>
  },
  // Phishing scenarios background.
  scenarios: {
    items: [['phish', 1295, 235, 2, 'f', 2, 6], ['hook', 880, 50, 1.5, 'dg', 2, 4], ['hook', 1060, 45, 1.1, 'dg', 2, 5, -1], ['magnifier', 1300, 800, 1.2, 'sw', 0, 8], ['shield', 300, 780, 1.4, 'pp', 1, 5], ['phish', 300, 200, 1.1, 'dv', 2, 14]],
    extra: (A, B) => <>
      <Card x={1165} y={430} d={0} c={A} />
      <Card x={1165} y={550} d={-4} c={B} />
      <Card x={1165} y={670} d={-8} c={A} />
    </>
  },
  // Knowledge quiz background.
  quiz: {
    items: [['question', 1295, 285, 2.6, 'bob', 0, 5], ['bulb', 1295, 80, 1.1, 'pp', 1, 4], ['check', 1330, 640, 1.2, 'pop', 0, 6], ['cross', 1230, 740, 1.1, 'pop', 2, 7, -3], ['clock', 1340, 830, .9, 'pp', 1, 5, -2], ['check', 950, 55, .9, 'pop', 0, 7, -1], ['cross', 1100, 55, .8, 'pop', 2, 6, -4], ['clipboard', 300, 780, 1.3, 'f', 1, 7]],
    extra: (A, B) => <>
      <Opts x={1190} y={520} c={A} />
      <Ring x={1295} y={285} r={150} c={B} t={20} />
    </>
  },
  // Training records background.
  records: {
    items: [['clipboard', 1295, 285, 2.3, 'f', 0, 7], ['clock', 1295, 90, 1.1, 'pp', 1, 5], ['badge', 1300, 760, 1.3, 'f', 1, 6, -1], ['check', 950, 55, .9, 'pop', 0, 6], ['trend', 800, 55, .9, 'f', 1, 7, -1], ['shield', 300, 780, 1.4, 'f', 1, 6], ['phish', 300, 200, 1.1, 'f', 2, 6, -2]],
    extra: (A, B) => <>
      <Line d="M1190 490H1400" c={A} t={8} />
      <Line d="M1190 540H1370" c={B} t={8} dl={.7} />
      <Line d="M1190 590H1390" c={A} t={8} dl={1.4} />
      <Line d="M1190 640H1340" c={B} t={8} dl={2.1} />
      <Flow d="M1165 110V830" c={B} o={.3} />
    </>
  },
  // Manage scenarios background.
  manage: {
    items: [['gear', 1290, 250, 2.2, 'sp', 0, 18], ['gear', 1205, 430, 1.1, 'spr', 1, 12], ['gear', 1370, 440, .9, 'spr', 1, 9], ['mail', 1300, 65, .7, 'f', 3, 6], ['pencil', 1290, 580, 1.3, 'f', 0, 6, -1], ['phish', 1250, 700, 1.3, 'f', 2, 6, -2], ['hook', 900, 50, 1.1, 'dg', 2, 5], ['doc', 300, 200, 1.2, 'f', 1, 7], ['clipboard', 300, 780, 1.2, 'f', 0, 7, -2]],
    extra: (A, B) => <>
      <Line d="M1190 800H1390" c={A} t={7} />
      <Line d="M1190 830H1340" c={B} t={7} dl={.8} />
      <Line d="M1190 860H1370" c={A} t={7} dl={1.6} />
    </>
  },
  // Manage quiz background.
  questions: {
    items: [['question', 1295, 270, 2.2, 'bob', 0, 5], ['sliders', 1290, 510, 1.5, 'f', 1, 7], ['gear', 1230, 670, 1.2, 'sp', 1, 16], ['pencil', 1300, 810, 1.1, 'f', 1, 6, -1], ['question', 900, 55, .8, 'bob', 1, 6, -2], ['check', 1050, 60, .9, 'pop', 0, 6], ['clipboard', 300, 780, 1.3, 'f', 0, 7], ['cross', 300, 200, .9, 'pop', 2, 7, -2]],
    extra: (A, B) => <>
      <Tog x={1190} y={85} c={A} />
      <Tog x={1310} y={620} c={B} d={-2} />
      <Tog x={1200} y={760} c={A} d={-3} />
      <Ring x={1295} y={270} r={150} c={B} t={18} rev />
    </>
  },
  // Employees background.
  users: {
    items: [['user', 1295, 300, 2.3, 'pp', 0, 5], ['user', 1200, 95, 1, 'f', 1, 6], ['user', 1390, 115, .9, 'f', 1, 7, -2], ['user', 1220, 580, 1.1, 'f', 0, 6, -1], ['user', 1380, 590, 1, 'f', 1, 7, -3], ['user', 1300, 770, 1.1, 'f', 0, 6], ['badge', 1050, 55, .9, 'pp', 1, 5, -1], ['shield', 300, 780, 1.4, 'pp', 0, 5], ['phish', 300, 200, 1.2, 'f', 2, 6, -2]],
    extra: (A, B) => <>
      <Flow d="M1295 300L1200 95" c={A} />
      <Flow d="M1295 300L1390 115" c={B} />
      <Flow d="M1295 300L1220 580" c={A} />
      <Flow d="M1295 300L1380 590" c={B} />
      <Flow d="M1220 580L1300 770" c={A} />
      <Ring x={1295} y={300} r={150} c={A} t={20} />
    </>
  },
  // Performance reports background.
  reports: {
    items: [['bars', 1295, 290, 2.3, 'gr', 0, 5], ['pie', 1295, 90, 1.1, 'sp', 1, 24], ['trend', 1250, 560, 1.3, 'f', 0, 6, -1], ['doc', 1300, 700, 1.2, 'f', 1, 7, -2], ['magnifier', 1210, 830, .9, 'sw', 0, 8], ['check', 950, 55, .9, 'pop', 0, 6], ['phish', 300, 780, 1.2, 'f', 2, 6, -2], ['shield', 300, 200, 1.2, 'f', 0, 6]],
    extra: (A, B) => <>
      <Line d="M650 90L760 50L870 80L980 35L1090 70L1190 30" c={B} w={6} />
      <Line d="M650 120L760 95L870 110L980 75L1090 100L1190 65" c={A} w={4} dl={1} />
    </>
  },
};
// Renders the background illustration for the selected page.
export default function PageBackground({ scene = 'dashboard' }) {

  const key = SCENES[scene] ? scene : 'dashboard';
  const S = SCENES[key];
  const [c1, c2, A, B] = PAL[key];
  const col = [A, B, RED, '#6f86a8'];
  return <div className={'pgbg pgbg-' + key} key={key} aria-hidden="true" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>

        {Object.entries(ICONS).map(([k, v]) => <symbol key={k} id={'pgi-' + k} viewBox="0 0 100 100">
          <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            {v}
          </g>
        </symbol>)}

        <radialGradient id="pgbg-blob">
          <stop stopColor={A} stopOpacity=".28" />
          <stop offset="1" stopColor={A} stopOpacity="0" />
        </radialGradient>

        <radialGradient id="pgbg-blob2">
          <stop stopColor={B} stopOpacity=".26" />
          <stop offset="1" stopColor={B} stopOpacity="0" />
        </radialGradient>

        <pattern id="pgbg-dots" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill={A} opacity=".22" />
        </pattern>
      </defs>
      <rect width="1440" height="900" fill="url(#pgbg-dots)" />
      <circle className="a bl" cx="1150" cy="260" r="360" fill="url(#pgbg-blob)" style={{ '--t': '16s' }} />
      <circle className="a bl" cx="280" cy="720" r="320" fill="url(#pgbg-blob2)" style={{ '--t': '19s', '--d': '-6s' }} />
      {S.extra(A, B)}
      {/* shared phishing-awareness motif: suspicious emails drifting past */}
      {[[260, 560, 0], [640, 300, -5], [900, 840, -9]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(.8)`} opacity=".4" color={RED}>
        <g className="a dv" style={{ '--t': '16s', '--d': d + 's' }}>
          <use href="#pgi-phish" x="-50" y="-50" width="100" height="100" />
        </g>
      </g>)}
      {S.items.map(([ic, x, y, s, an, ci, t = 6, d = 0], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity=".6" color={col[ci]}>
        <g className={'a ' + an} style={{ '--t': t + 's', '--d': d + 's' }}>
          <use href={'#pgi-' + ic} x="-50" y="-50" width="100" height="100" />
        </g>
      </g>)}
    </svg>
  </div>;
}

