import ForestClearing from './ForestClearing';
import { treeBody, treeGround, treeTopper } from './treeArt';

const glyphClasses = {
  '/': 'tree-outline',
  '\\': 'tree-outline',
  _: 'tree-outline',
  '^': 'tree-needle',
  '~': 'tree-garland',
  o: 'tree-bauble-red',
  '@': 'tree-bauble-gold',
  '*': 'tree-light tree-light-warm',
  '+': 'tree-light tree-light-cool',
  '|': 'tree-trunk',
  '%': 'tree-trunk',
  '[': 'tree-present-edge',
  ']': 'tree-present-edge',
  '=': 'tree-present-gold',
  '#': 'tree-present-red',
  x: 'tree-present-ribbon',
  '.': 'tree-snow',
};

export default function AsciiTree() {
  return (
    <figure
      className="tree"
      role="img"
      aria-label="An ASCII Christmas tree with a golden star, colorful ornaments, and gifts in a snowy forest clearing"
    >
      <ForestClearing />

      <pre className="tree-art" aria-hidden="true">
        <span className="tree-topper">{treeTopper}</span>
        {'\n'}
        {Array.from(treeBody, (glyph, index) => {
          const className = glyphClasses[glyph];

          if (!className) {
            return glyph;
          }

          return (
            <span className={className} key={index}>
              {glyph}
            </span>
          );
        })}
        {'\n'}
        <span className="tree-snow">{treeGround}</span>
      </pre>
    </figure>
  );
}
