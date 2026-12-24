// node render.js torana | pustaka (used on the website), or an earlier design: firdaus | poruwa | kovil | church | beach | sithumina | swarna | kirula | esala   Renders every picture into out/<theme>/. s = scene, n = lighting passes (more is smoother), w = width, sh = shadow, q = quality
const { spawnSync } = require('child_process'), fs = require('fs'), theme = process.argv[2] || 'firdaus', dir = 'out/' + theme;
fs.mkdirSync(dir, { recursive: true });
const pages = [...['t', 'm', 'b'].map(k => [`arch-${k}`, `s=arch${k}&n=80&w=860&q=.84`]), ["card", "s=card&n=60&w=600&q=.84"], ["frame", "s=pf&n=80&w=760&q=.84"], ["wall-l", "s=walll&n=50&w=600&q=.8"], ["wall-d", "s=walld&n=50&w=600&q=.8"], ["bloom", "s=bloom&n=90&w=320"], ["petal", "s=petal&n=50&w=96"]];
const jobs = {
  // The two designs on the website
  torana: [["doors", "s=doors&n=100&w=1080&q=.8"], ["doors-s", "s=doors&n=60&w=420&q=.8"], ["knob", "s=knob&n=90&w=420&sh=1.6"], ["toran", "s=toran&n=80&w=1000&q=.84&sh=.8"], ["lamp", "s=lamp&n=90&w=420&q=.84"], ...pages],
  pustaka: [["desk", "s=desk&n=90&w=1080&q=.8"], ["desk-s", "s=desk&n=50&w=420&q=.8"], ["book", "s=bookc&n=100&w=900&q=.84"], ["page", "s=bookp&n=70&w=900&q=.84&sh=2"], ["tassel", "s=tassel&n=90&w=420&q=.84"], ["rod", "s=rod&n=60&w=860&q=.84"], ...pages]
}[theme] || [
  ['frame', 's=frame&n=150&w=1080&q=.82'], ['frame-s', 's=frame&n=80&w=480&q=.8'],
  ['flap-t', 's=flapt&n=90&w=900&sh=1'], ['flap-b', 's=flapb&n=90&w=900&sh=1'], ['flap-l', 's=flapl&n=60&w=900&sh=1'], ['flap-r', 's=flapr&n=60&w=900&sh=1'],
  ['band', 's=band&n=80&w=900'], ['seal', 's=seal&n=120&w=420&sh=1.6'], ['garland', 's=garland&n=100&w=900'], ['petal', 's=petal&n=50&w=96'], ['bloom', 's=bloom&n=90&w=320'],
  // The pages inside: a wall, two different tops and a foot, so a page fits any screen shape
  ['wall', 's=wall&n=40&w=600&q=.8'], ...['heada', 'headb', 'foot'].map(p => [p, `s=${p}&n=50&w=860&q=.84`]),
  // The bow: 12 pictures from tied (f=0) to undone (f=1), then one sheet
  ...Array.from({ length: 12 }, (_, i) => ['b' + i, `s=bow&n=60&w=600&sh=1&q=.95&f=${(i / 11).toFixed(3)}`]), ['bow', `sheet=${dir}/b&c=12`], ['envelope', `envelope=${dir}`]
];
const r = spawnSync(process.execPath, ['run.js', '9400', ...jobs.flatMap(([f, q]) => [`${dir}/${f}.webp`, `${q}&th=${theme}`])], { stdio: 'inherit' });
for (let i = 0; i < 12; i++) fs.rmSync(`${dir}/b${i}.webp`, { force: true });
process.exit(r.status ?? 1);
