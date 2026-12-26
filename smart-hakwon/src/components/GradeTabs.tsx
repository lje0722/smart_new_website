import { useId, useState, type ReactNode } from 'react';
import { ScheduleTable } from './ScheduleTable';
import type { ScheduleBand } from '../content/timetables';

interface GradeTabsProps {
  /** Accessible name of the tab list, e.g. "Grade band". */
  ariaLabel: string;
  bands: ScheduleBand[];
  /** Short labels (e.g. "G12"): several tabs share a row on phones. */
  compact?: boolean;
  /** Band selected at first; the first band when missing or unknown. */
  initialId?: string | null;
  /** Replaces the default single table for the selected band. */
  renderPanel?: (band: ScheduleBand, panelProps: { id: string; 'aria-labelledby': string }) => ReactNode;
}

/**
 * Grade-band switcher used on the Timetable and Intensive Class pages.
 * Buttons select which band's table is shown (same behaviour as the design's tabs).
 * Supports arrow-key navigation between tabs.
 */
export function GradeTabs({ ariaLabel, bands, compact, initialId, renderPanel }: GradeTabsProps) {
  const [active, setActive] = useState((bands.find((b) => b.id === initialId) ?? bands[0])?.id ?? '');
  const baseId = useId();

  const focusTab = (index: number) => {
    const next = bands[(index + bands.length) % bands.length];
    setActive(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  return (
    <>
      <div className={compact ? 'tabs compact' : 'tabs'} role="tablist" aria-label={ariaLabel}>
        {bands.map((band, i) => (
          <button
            key={band.id}
            id={`${baseId}-tab-${band.id}`}
            type="button"
            className="tab"
            role="tab"
            aria-selected={active === band.id}
            aria-controls={`${baseId}-panel-${band.id}`}
            tabIndex={active === band.id ? 0 : -1}
            onClick={() => setActive(band.id)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') focusTab(i + 1);
              if (e.key === 'ArrowLeft') focusTab(i - 1);
            }}
          >
            {band.title ?? band.label}
            {band.grades && <small>{band.grades}</small>}
          </button>
        ))}
      </div>
      {bands.map((band) =>
        band.id !== active ? null : renderPanel ? (
          renderPanel(band, { id: `${baseId}-panel-${band.id}`, 'aria-labelledby': `${baseId}-tab-${band.id}` })
        ) : (
          <ScheduleTable
            key={band.id}
            id={`${baseId}-panel-${band.id}`}
            labelledBy={`${baseId}-tab-${band.id}`}
            band={band}
          />
        ),
      )}
    </>
  );
}
