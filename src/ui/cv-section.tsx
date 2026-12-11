import type { CvOrg } from "@/constants/cv";

/** Renders **bold** and [text](url) inline markup. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).map((part, i) => {
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        if (link) {
          return (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {link[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

export function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section flex flex-col gap-6">
      <h2 className="cv-section__title pb-2 border-b-4 border-accent">{title}</h2>
      {children}
    </section>
  );
}

export function CvOrgList({ orgs }: { orgs: CvOrg[] }) {
  return (
    <div className="cv-orgs flex flex-col gap-8">
      {orgs.map((org) => (
        <div key={org.org} className="cv-org flex flex-col gap-4">
          <h3 className="cv-org__name">
            {org.org} <span className="cv-org__location text-base font-normal opacity-70">| {org.location}</span>
          </h3>
          {org.roles.map((role) => (
            <div key={role.title} className="cv-role flex flex-col gap-2">
              <div className="cv-role__header flex flex-wrap items-baseline justify-between gap-x-4">
                <h4 className="cv-role__title">
                  {role.title}
                  {role.team && <span className="not-italic font-normal opacity-70">, {role.team}</span>}
                </h4>
                <span className="cv-role__dates text-sm not-italic opacity-70">{role.dates}</span>
              </div>
              {role.bullets.length > 0 && (
                <ul className="cv-role__bullets flex flex-col gap-2 list-disc marker:text-accent pl-5">
                  {role.bullets.map((b) => (
                    <li key={b}><Inline text={b} /></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
