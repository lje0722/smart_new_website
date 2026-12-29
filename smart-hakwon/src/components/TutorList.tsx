import type { Locale } from '../content/site';
import { imageUrl, useCollection, type TutorRow } from '../lib/wixCms';
import { CmsStatus } from './CmsStatus';

const lines = (s?: string) => (s ?? '').split('\n').map((l) => l.trim()).filter(Boolean);

function Photo({ tutor, className, lazy }: { tutor: TutorRow; className: string; lazy?: boolean }) {
  if (!tutor.photo) return null;
  const alt = tutor.nickname ? `${tutor.name} (${tutor.nickname})` : tutor.name;
  return <img className={className} src={imageUrl(tutor.photo, 744, 928)} alt={alt} width={744} height={928} loading={lazy ? 'lazy' : undefined} />;
}

/** Director and tutors from the "Tutors" collection in the Wix CMS. */
export function TutorList({ locale }: { locale: Locale }) {
  const tutors = useCollection('Tutors');
  if (!tutors || tutors === 'error') {
    return <section className="section"><CmsStatus locale={locale} error={tutors === 'error'} /></section>;
  }
  const role = (t: TutorRow) => (locale === 'ko' ? t.roleKo : t.roleEn);
  const bio = (t: TutorRow) => lines(locale === 'ko' ? t.bioKo : t.bioEn);
  return (
    <>
      {tutors.filter((t) => t.director).map((t) => (
        <section className="section" style={{ paddingBottom: 0 }} key={t._id}>
          <div className="wrap split" style={{ alignItems: 'center', paddingBottom: '56px', borderBottom: '1px solid var(--line)' }}>
            <Photo tutor={t} className="tutor-photo director-photo" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <span className="eyebrow">{role(t)}</span>
              <h2 className="serif" style={{ fontSize: '32px' }}>{t.name}{t.nickname && <>{' '}<span style={{ color: 'var(--muted)', fontSize: '22px' }}>({t.nickname})</span></>}</h2>
              <ul className="list">{bio(t).map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </div>
        </section>
      ))}
      <section className="section" style={{ paddingTop: '56px' }}>
        <div className="wrap">
          <div className="grid g4">
            {tutors.filter((t) => !t.director).map((t) => (
              <div className="tutor" key={t._id}>
                <Photo tutor={t} className="tutor-photo" lazy />
                <div className="body">
                  <span className="name">{t.name}</span>
                  <span className="role">{role(t)}</span>
                  <ul>{bio(t).map((l) => <li key={l}>{l}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
