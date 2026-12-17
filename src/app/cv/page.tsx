import type { Metadata } from "next";
import { Nav } from "@/ui/nav";
import { Footer } from "@/ui/footer";
import { Divider } from "@/ui/divider";
import { CvOrgList, CvSection } from "@/ui/cv-section";
import {
  communityLeadership,
  cvSummary,
  education,
  speaking,
  speakingIntro,
  growthExperience,
  coachingPrograms,
  careerCoaching,
  careerCoachingIntro,
} from "@/constants/cv";

export const metadata: Metadata = {
  title: "CV | Tarin",
  description: "Experience, community leadership, speaking, and education of Tarin Rickett.",
};

export default function CvPage() {
  return (
    <div className="body flex flex-col gap-8 bg-canvas min-h-screen">
      <Nav />
      <main className="main px-4 sm:px-8 max-w-4xl w-full mx-auto flex flex-col gap-10">
        <header className="cv-header flex flex-col gap-4">
          <h1 className="text-4xl font-bold">Tarin Rickett</h1>
          <p className="cv-header__summary">{cvSummary}</p>
        </header>

        <CvSection title="Growth Engineering">
          <CvOrgList orgs={growthExperience} />
        </CvSection>

        <CvSection title="Community Leadership">
          <CvOrgList orgs={communityLeadership} />
        </CvSection>

        <CvSection title="Coaching & Mentorship">
          <CvOrgList orgs={coachingPrograms} />
          <div className="cv-coaching flex flex-col gap-3">
            <h3>General Career Coaching</h3>
            <p>{careerCoachingIntro}</p>
            <ul className="cv-coaching__list grid sm:grid-cols-2 gap-x-8 gap-y-2 list-disc marker:text-accent pl-5">
              {careerCoaching.map((c) => (
                <li key={`${c.date}-${c.text}`}>
                  {c.text} <span className="text-sm opacity-70">| {c.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </CvSection>

        <CvSection title="Speaking & Knowledge Sharing">
          <p>{speakingIntro}</p>
          <ul className="cv-speaking flex flex-col gap-3">
            {speaking.map((t) => (
              <li
                key={`${t.event}-${t.date}-${t.title ?? t.role}`}
                className="cv-talk rounded-lg border-2 border-base bg-canvas px-4 py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
              >
                <div>
                  <span className="font-bold not-italic">{t.role}</span>
                  {t.title && <span>, “{t.title}”</span>}
                  <div className="text-sm opacity-70">{t.event}{t.location && ` | ${t.location}`}</div>
                  {t.links && (
                    <div className="cv-talk__links text-sm flex flex-wrap gap-x-3 mt-1">
                      {t.links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                  {t.feedback && (
                    <details className="cv-talk__feedback mt-2 text-sm">
                      <summary className="cursor-pointer underline underline-offset-2">attendee feedback</summary>
                      <ul className="flex flex-col gap-2 mt-2 border-l-4 border-accent pl-3">
                        {t.feedback.quotes.map((q) => (
                          <li key={q}>“{q}”</li>
                        ))}
                      </ul>
                      {t.feedback.note && <p className="mt-2">{t.feedback.note}</p>}
                    </details>
                  )}
                </div>
                <span className="text-sm not-italic opacity-70 whitespace-nowrap">{t.date}</span>
              </li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Education">
          <div className="flex flex-col gap-1">
            <h3>
              {education.school} <span className="text-base font-normal opacity-70">| {education.location}</span>
            </h3>
            <h4>{education.degree} <span className="not-italic text-base opacity-70">| {education.years}</span></h4>
            <p>{education.details}</p>
          </div>
        </CvSection>
      </main>
      <Divider />
      <Footer />
    </div>
  );
}
