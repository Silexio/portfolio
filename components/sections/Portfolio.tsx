import Image from "next/image";
import { BookingButton } from "@/components/ui/BookingButton";
import { Btn } from "@/components/ui/Btn";
import { I18N, PORTFOLIO, PROJECTS, URLS } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import { t, type Bilingual } from "@/lib/i18n/utils";

type Project = (typeof PROJECTS)[number];

const GROUPS = ["client", "product", "personal"] as const;

/** Toutes les réalisations, regroupées par nature : un projet client ne se confond pas avec un projet personnel. */
export function Portfolio({ lang }: { lang: Locale }) {
  return (
    <>
      <nav
        className="wrap breadcrumb"
        aria-label={t(I18N.a11y.breadcrumb, lang)}
      >
        <ol>
          <li>
            <a className="link" href={`/${lang}`}>
              {t(I18N.service.home, lang)}
            </a>
          </li>
          <li aria-current="page">{t(PORTFOLIO.title, lang)}</li>
        </ol>
      </nav>

      <div className="wrap portfolio">
        <h1 className="display">{t(PORTFOLIO.title, lang)}</h1>
        <p className="lead portfolio__lead">{t(PORTFOLIO.lead, lang)}</p>

        {GROUPS.filter((kind) =>
          PROJECTS.some((project) => project.kind === kind),
        ).map((kind) => (
          <section
            key={kind}
            className="portfolio__group"
            aria-labelledby={`group-${kind}`}
          >
            <h2 id={`group-${kind}`} className="title">
              {t(PORTFOLIO.groups[kind], lang)}
            </h2>
            {PROJECTS.filter((project) => project.kind === kind).map(
              (project) => (
                <ProjectCase key={project.id} project={project} lang={lang} />
              ),
            )}
          </section>
        ))}

        <p className="work__contribution">
          {t(I18N.work.contribution, lang)}{" "}
          <Btn
            href={URLS.openrazer}
            variant="accent"
            srHint={t(I18N.a11y.newTab, lang)}
          >
            {t(I18N.work.contributionLink, lang)}
          </Btn>
        </p>

        <div className="cta-row portfolio__cta">
          <Btn href={`/${lang}#contact`} icon="arrow">
            {t(I18N.hero.cta, lang)}
          </Btn>
          <BookingButton variant="link">
            {t(I18N.contact.cal, lang)}
          </BookingButton>
        </div>
      </div>
    </>
  );
}

function ProjectCase({ project, lang }: { project: Project; lang: Locale }) {
  const i18n = I18N.work;
  const newTab = t(I18N.a11y.newTab, lang);
  const detail = project.case;
  return (
    <article
      id={project.id}
      className={`case${project.shot ? " case--shot" : ""}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="case__body">
        <div className="project__title-row">
          <h3 id={`${project.id}-title`} className="subtitle">
            {project.name}
          </h3>
          <span className="chip">{t(i18n.status[project.status], lang)}</span>
        </div>
        <p className="lead">{t(project.summary, lang)}</p>

        {detail && (
          <>
            <CaseText
              label={PORTFOLIO.context}
              text={detail.context}
              lang={lang}
            />
            {detail.problem && (
              <CaseText
                label={PORTFOLIO.problem}
                text={detail.problem}
                lang={lang}
              />
            )}
            <CaseText
              label={PORTFOLIO.solution}
              text={detail.solution}
              lang={lang}
            />
            <CaseList
              label={PORTFOLIO.architecture}
              items={detail.architecture}
              lang={lang}
            />
            <CaseList
              label={PORTFOLIO.results}
              items={detail.results}
              lang={lang}
            />
          </>
        )}

        <div>
          <h4 className="case__label">{t(PORTFOLIO.stack, lang)}</h4>
          <p className="project__stack">{project.stack.join(" · ")}</p>
        </div>

        <div className="project__actions">
          {project.site && (
            <Btn
              href={project.site}
              variant="accent"
              icon="external"
              srHint={newTab}
            >
              {t(i18n.site, lang)}
            </Btn>
          )}
          {project.install && (
            <Btn
              href={project.install}
              variant="accent"
              icon="download"
              srHint={newTab}
            >
              {t(i18n.install, lang)}
            </Btn>
          )}
          {project.repo && (
            <Btn href={project.repo} variant="link" icon="code" srHint={newTab}>
              {t(i18n.code, lang)}
            </Btn>
          )}
        </div>
      </div>

      {project.shot && (
        <div className="frame">
          <Image
            src={project.shot.src}
            alt={t(project.shot.alt, lang)}
            width={project.shot.width}
            height={project.shot.height}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      )}
    </article>
  );
}

function CaseText({
  label,
  text,
  lang,
}: {
  label: Bilingual;
  text: Bilingual;
  lang: Locale;
}) {
  return (
    <div>
      <h4 className="case__label">{t(label, lang)}</h4>
      <p>{t(text, lang)}</p>
    </div>
  );
}

function CaseList({
  label,
  items,
  lang,
}: {
  label: Bilingual;
  items: Bilingual[];
  lang: Locale;
}) {
  return (
    <div>
      <h4 className="case__label">{t(label, lang)}</h4>
      <ul className="situations">
        {items.map((item) => (
          <li key={item.fr}>{t(item, lang)}</li>
        ))}
      </ul>
    </div>
  );
}
