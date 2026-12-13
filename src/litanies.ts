import { CanvasTexture } from 'three';

const leaves = [
  [
    'О путниках',
    'У северных врат',
    'Господи, прими под свод Твой',
    'идущих дальними мостами.',
    'Дай им увидеть свет окна',
    'прежде, чем погаснет свет',
    'в их руках.',
    'Заказано двенадцать свечей.',
  ],
  [
    'О звонарях',
    'В канун затмения',
    'Помяни тех, кто нёс свой слух',
    'к великому колоколу.',
    'Пусть тишина, которую они',
    'унесли с собой, будет им',
    'легка.',
    'Воск выдан на три ночи.',
  ],
  [
    'О возвращении',
    'После вечерни',
    'Сохрани огонь в верхней зале',
    'для тех, кто ушёл за реку.',
    'Ибо последняя лодка',
    'всё ещё привязана у ступеней,',
    'а вода уже в притворе.',
    'Молебен повторить на заре.',
  ],
  [
    'О переписчиках',
    'Запись на полях',
    'Благослови руки, что хранили',
    'имена усопших. Даруй им',
    'покой, когда истлеет нить',
    'и все листы рассыплются',
    'по камням.',
    'Списано с мокрого листа.',
  ],
  [
    'О нижнем городе',
    'В неделю великой воды',
    'Погасли окна под мостом.',
    'Помяни всех, чьи имена',
    'унесены течением, и тех,',
    'чьи имена нам так и не',
    'стали известны.',
    'Книга утрачена.',
  ],
  [
    'О тишине',
    'Последняя запись',
    'Велено служить до тех пор,',
    'пока из дальнего придела',
    'отвечает хоть один голос.',
    'Сегодня после каждого стиха',
    'я слышал только свой.',
    'Свечей более не прошу.',
  ],
];

// Lay out the loose folios in one atlas so they remain legible without a HUD.
export function litanies() {
  const paper = document.createElement('canvas'),
    w = 768,
    h = 1152;
  paper.width = 3 * w;
  paper.height = h * 2;
  const c = paper.getContext('2d')!;
  c.textAlign = 'center';
  leaves.forEach(([title, date, ...lines], i) => {
    c.save();
    c.translate((i % 3) * w, Math.floor(i / 3) * h);
    const bg = c.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 706);
    bg.addColorStop(0, '#ffecbd');
    bg.addColorStop(0.83, '#ddbc86');
    bg.addColorStop(1, '#744326');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const red = '#8f2315',
      ink = '#291408';
    for (const n of [31, 37, 48]) {
      c.strokeStyle = n === 37 ? red : '#ac7444';
      c.lineWidth = n === 37 ? 4 : 2;
      c.strokeRect(n, n, w - n * 2, h - n * 2);
    }
    function line(text: string, y: number, font: string, color = ink) {
      c.font = font + ' Georgia, "Times New Roman", serif';
      c.fillStyle = color;
      c.fillText(text, w / 2, y, w - 139);
    }
    line('✧   ✠   ✧', 152, '60px', red);
    line(title, 256, 'bold 69px', red);
    line(date, 325, 'italic 41px');
    c.fillStyle = red;
    c.fillRect(139, 368, 490, 3);
    lines.slice(0, 5).forEach((text, j) => line(text, 463 + j * 80, '49px'));
    line('❦', 886, '69px', red);
    line(lines[5], 996, 'italic 40px', red);
    line('·  ' + ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + '  ·', 1070, '30px');
    c.restore();
  });
  const atlas = new CanvasTexture(paper);
  atlas.anisotropy = 4;
  return { value: atlas };
}
