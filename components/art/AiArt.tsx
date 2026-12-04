import { ArtLight } from "@/components/art/shared";
import { cssVars } from "@/lib/css";
import { ART } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import { t } from "@/lib/i18n/utils";

const HUB = { x: 342, y: 210 };
const DOC = { x: 40, width: 160, height: 64, top: 100, gap: 14 };
const ANSWER = { x: 444, y: 112, width: 200, height: 196 };
const ANSWER_LINES = [152, 136, 104];

const docY = (i: number) => DOC.top + i * (DOC.height + DOC.gap);

/**
 * Les documents remontent vers la pierre, la réponse s'écrit, la source s'allume en dernier :
 * ce que fait un assistant qui cite. Réutilise `.art-pulse` et `.art-cell`, déjà animées.
 */
export function AiArt({ lang }: { lang: Locale }) {
  const ai = ART.ai;
  const toHub = ai.docs
    .map(
      (_, i) =>
        `M${DOC.x + DOC.width} ${docY(i) + DOC.height / 2}L${HUB.x} ${HUB.y}`,
    )
    .join("");
  const toAnswer = `M${HUB.x} ${HUB.y}L${ANSWER.x} ${HUB.y}`;
  return (
    <svg viewBox="0 0 684 420" fill="none">
      <ArtLight id="ai" />
      <path className="art-spoke" d={toHub + toAnswer} />
      <path className="art-pulse" d={toHub + toAnswer} />

      {ai.docs.map((doc, i) => (
        <g key={doc.fr}>
          <rect
            className="art-paper"
            x={DOC.x}
            y={docY(i)}
            width={DOC.width}
            height={DOC.height}
            rx="12"
          />
          <text
            className="art-label art-label--sm"
            x={DOC.x + 22}
            y={docY(i) + 30}
          >
            {t(doc, lang)}
          </text>
          <rect
            className="art-line"
            x={DOC.x + 22}
            y={docY(i) + 42}
            width="96"
            height="6"
            rx="3"
          />
        </g>
      ))}

      <circle className="art-hub" cx={HUB.x} cy={HUB.y} r="46" />
      <use
        href="#silexio-mark"
        x={HUB.x - 30}
        y={HUB.y - 30}
        width="60"
        height="60"
      />

      <rect
        className="art-paper"
        x={ANSWER.x}
        y={ANSWER.y}
        width={ANSWER.width}
        height={ANSWER.height}
        rx="16"
      />
      <text
        className="art-label art-label--sm"
        x={ANSWER.x + 20}
        y={ANSWER.y + 34}
      >
        {t(ai.answer, lang)}
      </text>
      <rect
        className="art-line"
        x={ANSWER.x}
        y={ANSWER.y + 50}
        width={ANSWER.width}
        height="1.5"
      />
      {ANSWER_LINES.map((width, i) => (
        <rect
          key={width}
          className="art-line art-cell"
          style={cssVars({ "--i": i })}
          x={ANSWER.x + 20}
          y={ANSWER.y + 70 + i * 22}
          width={width}
          height="7"
          rx="3"
        />
      ))}
      <g className="art-cell" style={cssVars({ "--i": ANSWER_LINES.length })}>
        <rect
          className="art-ink"
          x={ANSWER.x + 14}
          y={ANSWER.y + 140}
          width={ANSWER.width - 28}
          height="36"
          rx="8"
        />
        <text
          className="art-label art-label--sm art-label--ink"
          x={ANSWER.x + ANSWER.width / 2}
          y={ANSWER.y + 163}
          textAnchor="middle"
        >
          {t(ai.source, lang)}
        </text>
      </g>
    </svg>
  );
}
