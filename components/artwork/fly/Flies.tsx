import { asciiGlyphs } from "../shared/glyphs";
import styles from "./Flies.module.css";

// Each digit is a density in the same 0–9 palette as the larger creatures.
function rows(...lines: string[]) {
  return lines
    .map((line) => Array.from(line, (digit) => asciiGlyphs[Number(digit)]).join(""))
    .join("\n");
}

const wings = rows("0000574", "04536026", "510143006", "035335667");
const body = rows("0002476986", "00797999998", "0026798885");
const head = rows("0488", "9909", "0787", "0035");
const legs = rows("0047066067054", "06000605008006");

function Fly() {
  return (
    <span className={styles.fly}>
      <span className={styles.wings}>{wings}</span>
      <span className={styles.body}>{body}</span>
      <span className={styles.head}>{head}</span>
      <span className={styles.legs}>{legs}</span>
    </span>
  );
}

export function Flies() {
  return (
    <div className={styles.swarm} aria-hidden="true">
      <Fly />
      <Fly />
      <Fly />
    </div>
  );
}
