import './sky.css';

type SkyStar = readonly [across: number, down: number, glyph: '.' | '+'];
type Snowflake = readonly [across: number, secondsIntoFall: number];

const stars: readonly SkyStar[] = [
  [7, 17, '+'],
  [12, 72, '.'],
  [18, 30, '.'],
  [24, 55, '.'],
  [28, 12, '.'],
  [35, 29, '+'],
  [40, 85, '.'],
  [59, 82, '.'],
  [65, 24, '.'],
  [72, 65, '.'],
  [76, 11, '.'],
  [83, 37, '+'],
  [91, 67, '.'],
  [93, 18, '.'],
];

const snowflakes: readonly Snowflake[] = [
  [3, 5],
  [8, 15],
  [12, 9],
  [17, 3],
  [21, 17],
  [25, 12],
  [29, 6],
  [33, 1],
  [37, 14],
  [41, 5],
  [46, 16],
  [51, 10],
  [56, 4],
  [60, 19],
  [65, 8],
  [69, 13],
  [74, 3],
  [78, 16],
  [83, 6],
  [87, 12],
  [91, 2],
  [96, 17],
];

export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {stars.map(([across, down, glyph]) => (
        <span
          className="sky-star"
          key={across}
          style={{ left: `${across}%`, top: `${down}%` }}
        >
          {glyph}
        </span>
      ))}

      {snowflakes.map(([across, secondsIntoFall]) => (
        <span
          className="snowflake"
          key={across}
          style={{ left: `${across}%`, animationDelay: `-${secondsIntoFall}s` }}
        >
          *
        </span>
      ))}
    </div>
  );
}
