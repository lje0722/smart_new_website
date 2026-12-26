/**
 * Timetable data for the Timetable and Intensive Class pages.
 * Edit rows here — the pages render them through <GradeTabs> / <ScheduleTable>.
 * Column keys double as CSS classes (c1 = course, gr = grade, cl = class,
 * dy = day, tm = time, tut = tutor) which drive the mobile card layout.
 */

export interface ScheduleColumn {
  key: string;
  label: string;
}

export interface ScheduleBand {
  id: string;
  label: string;
  /** Tab text on phones; the full label is used when missing. */
  short?: string;
  columns: ScheduleColumn[];
  rows: Record<string, string>[];
  /** Optional per-table column widths (CSS grid-template-columns). */
  gridTemplateColumns?: string;
}

/** Tuition fees per 120-minute lesson (SGD), shown under the regular timetable. */
export const tuitionFees: { grades: string; fee: string }[] = [
  { grades: 'G11–12', fee: 'S$130' },
  { grades: 'G9–10', fee: 'S$110' },
  { grades: 'G7–8', fee: 'S$100' },
  { grades: 'G5–6', fee: 'S$95' },
];

/** Class names left out on phones: empty ones and ones that only repeat the course name. */
export const phoneHiddenClasses = ['—', 'G10 Advanced', 'G10 선행반'];

/** Regroups grade bands into one tab per grade (G12, G11, …), in row order. */
export function splitByGrade(bands: ScheduleBand[]): ScheduleBand[] {
  const byGrade = new Map<string, ScheduleBand>();
  for (const band of bands) {
    for (const row of band.rows) {
      const existing = byGrade.get(row.gr);
      if (existing) existing.rows.push(row);
      else byGrade.set(row.gr, { ...band, id: row.gr, label: row.gr, rows: [row] });
    }
  }
  return [...byGrade.values()];
}

export const timetableTimetableEn: ScheduleBand[] = [
  {
    "id": "ib",
    "label": "G11–12 · IB Math",
    "short": "IB",
    "columns": [
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "cl",
        "label": "Class"
      },
      {
        "key": "dy",
        "label": "Day"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "Nov A",
        "dy": "Sun",
        "tm": "16:15–18:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "Nov B",
        "dy": "Sat",
        "tm": "16:15–18:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "OFS",
        "dy": "Sun",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "UWC Dover 1",
        "dy": "Sat",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "UWC Dover 2",
        "dy": "Fri",
        "tm": "19:15–21:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G12",
        "cl": "Nov",
        "dy": "Thu",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G12",
        "cl": "Combined",
        "dy": "Fri",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "Nov",
        "dy": "Sat",
        "tm": "09:00–11:00",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "OFS",
        "dy": "Sat",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC Dover 1",
        "dy": "Sat",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC Dover 2",
        "dy": "Sun",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC East",
        "dy": "Sat",
        "tm": "16:15–18:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G11",
        "cl": "CIS",
        "dy": "Wed",
        "tm": "19:15–21:15",
        "tut": "Grover"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G11",
        "cl": "Combined",
        "dy": "Mon",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G11",
        "cl": "Nov",
        "dy": "Sat",
        "tm": "11:15–13:15",
        "tut": "Serena"
      }
    ]
  },
  {
    "id": "igcse",
    "label": "G9–10 · IGCSE Math",
    "short": "IGCSE",
    "columns": [
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "cl",
        "label": "Class"
      },
      {
        "key": "dy",
        "label": "Day"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "c1": "IB Math AA HL (advanced)",
        "gr": "G10",
        "cl": "G10 Advanced",
        "dy": "Sun",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "Class S",
        "dy": "Tue",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "Class A",
        "dy": "Fri",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "Class B",
        "dy": "Fri",
        "tm": "17:00–19:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "Class C",
        "dy": "Wed",
        "tm": "17:00–19:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "Class D",
        "dy": "Thu",
        "tm": "19:15–21:15",
        "tut": "Serena"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Advanced Nov",
        "dy": "Sat",
        "tm": "14:00–16:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Class S",
        "dy": "Tue",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Class A",
        "dy": "Mon",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Class B",
        "dy": "Thu",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Class C",
        "dy": "Sat",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      }
    ]
  },
  {
    "id": "lower",
    "label": "G5–G8 Math",
    "short": "G5–G8",
    "columns": [
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "cl",
        "label": "Class"
      },
      {
        "key": "dy",
        "label": "Day"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "c1": "Math",
        "gr": "G8",
        "cl": "Class A",
        "dy": "Thu",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Math",
        "gr": "G8",
        "cl": "Class A2",
        "dy": "Tue",
        "tm": "19:15–21:15",
        "tut": "Serena"
      },
      {
        "c1": "Math",
        "gr": "G8",
        "cl": "Class B",
        "dy": "Sat",
        "tm": "14:00–16:00",
        "tut": "Serena"
      },
      {
        "c1": "Math",
        "gr": "G7",
        "cl": "Nov",
        "dy": "Wed",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Math",
        "gr": "G7",
        "cl": "Class A",
        "dy": "Sun",
        "tm": "14:00–16:00",
        "tut": "Nidhi"
      },
      {
        "c1": "Math",
        "gr": "G7",
        "cl": "Class B",
        "dy": "Sat",
        "tm": "16:15–18:15",
        "tut": "Serena"
      },
      {
        "c1": "Math",
        "gr": "G7",
        "cl": "Class C",
        "dy": "Sun",
        "tm": "16:15–18:15",
        "tut": "Nidhi"
      },
      {
        "c1": "Math",
        "gr": "G6",
        "cl": "Class A",
        "dy": "Thu",
        "tm": "17:00–19:00",
        "tut": "Nidhi"
      },
      {
        "c1": "Math",
        "gr": "G6",
        "cl": "Class B",
        "dy": "Sun",
        "tm": "11:15–13:15",
        "tut": "Nidhi"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "Class A",
        "dy": "Fri",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "Class B",
        "dy": "Tue",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "Class B2",
        "dy": "Sat",
        "tm": "09:00–11:00",
        "tut": "Serena"
      }
    ]
  }
];

export const timetableTimetableKo: ScheduleBand[] = [
  {
    "id": "ib",
    "label": "G11–12 · IB 수학",
    "short": "IB",
    "columns": [
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "cl",
        "label": "반"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "Nov A",
        "dy": "일",
        "tm": "16:15–18:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "Nov B",
        "dy": "토",
        "tm": "16:15–18:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "OFS",
        "dy": "일",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "UWC Dover 1",
        "dy": "토",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G12",
        "cl": "UWC Dover 2",
        "dy": "금",
        "tm": "19:15–21:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G12",
        "cl": "Nov",
        "dy": "목",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G12",
        "cl": "통합반",
        "dy": "금",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "Nov",
        "dy": "토",
        "tm": "09:00–11:00",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "OFS",
        "dy": "토",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC Dover 1",
        "dy": "토",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC Dover 2",
        "dy": "일",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "c1": "IB Math AA HL",
        "gr": "G11",
        "cl": "UWC East",
        "dy": "토",
        "tm": "16:15–18:15",
        "tut": "Alex"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G11",
        "cl": "CIS",
        "dy": "수",
        "tm": "19:15–21:15",
        "tut": "Grover"
      },
      {
        "c1": "IB Math AA SL",
        "gr": "G11",
        "cl": "통합반",
        "dy": "월",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G11",
        "cl": "Nov",
        "dy": "토",
        "tm": "11:15–13:15",
        "tut": "Serena"
      }
    ]
  },
  {
    "id": "igcse",
    "label": "G9–10 · IGCSE 수학",
    "short": "IGCSE",
    "columns": [
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "cl",
        "label": "반"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "c1": "IB Math AA HL (선행)",
        "gr": "G10",
        "cl": "G10 선행반",
        "dy": "일",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "S반",
        "dy": "화",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "A반",
        "dy": "금",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "B반",
        "dy": "금",
        "tm": "17:00–19:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "C반",
        "dy": "수",
        "tm": "17:00–19:00",
        "tut": "Sunny"
      },
      {
        "c1": "Additional Math",
        "gr": "G10",
        "cl": "D반",
        "dy": "목",
        "tm": "19:15–21:15",
        "tut": "Serena"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "Advanced Nov",
        "dy": "토",
        "tm": "14:00–16:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "S반",
        "dy": "화",
        "tm": "19:15–21:15",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "A반",
        "dy": "월",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "B반",
        "dy": "목",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Additional Math",
        "gr": "G9",
        "cl": "C반",
        "dy": "토",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      }
    ]
  },
  {
    "id": "lower",
    "label": "G5–G8 수학",
    "short": "G5–G8",
    "columns": [
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "cl",
        "label": "반"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "c1": "수학",
        "gr": "G8",
        "cl": "A반",
        "dy": "목",
        "tm": "17:00–19:00",
        "tut": "Alex"
      },
      {
        "c1": "수학",
        "gr": "G8",
        "cl": "A2반",
        "dy": "화",
        "tm": "19:15–21:15",
        "tut": "Serena"
      },
      {
        "c1": "수학",
        "gr": "G8",
        "cl": "B반",
        "dy": "토",
        "tm": "14:00–16:00",
        "tut": "Serena"
      },
      {
        "c1": "수학",
        "gr": "G7",
        "cl": "Nov",
        "dy": "수",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "수학",
        "gr": "G7",
        "cl": "A반",
        "dy": "일",
        "tm": "14:00–16:00",
        "tut": "Nidhi"
      },
      {
        "c1": "수학",
        "gr": "G7",
        "cl": "B반",
        "dy": "토",
        "tm": "16:15–18:15",
        "tut": "Serena"
      },
      {
        "c1": "수학",
        "gr": "G7",
        "cl": "C반",
        "dy": "일",
        "tm": "16:15–18:15",
        "tut": "Nidhi"
      },
      {
        "c1": "수학",
        "gr": "G6",
        "cl": "A반",
        "dy": "목",
        "tm": "17:00–19:00",
        "tut": "Nidhi"
      },
      {
        "c1": "수학",
        "gr": "G6",
        "cl": "B반",
        "dy": "일",
        "tm": "11:15–13:15",
        "tut": "Nidhi"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "A반",
        "dy": "금",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "B반",
        "dy": "화",
        "tm": "17:00–19:00",
        "tut": "Serena"
      },
      {
        "c1": "Pre-Algebra",
        "gr": "G5",
        "cl": "B2반",
        "dy": "토",
        "tm": "09:00–11:00",
        "tut": "Serena"
      }
    ]
  }
];

export const intensiveTimetableEn: ScheduleBand[] = [
  {
    "id": "ib",
    "label": "G11–12 · IB Math",
    "short": "IB",
    "columns": [
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "dy",
        "label": "Days"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "gr": "G12",
        "c1": "IB Math AA HL (UWC Dover)",
        "dy": "Mon / Wed / Fri",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "gr": "G12",
        "c1": "IB Math AA HL (OFS)",
        "dy": "Tue / Thu / Sat / Sun",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "gr": "G12",
        "c1": "IB Math AA SL",
        "dy": "Mon / Wed / Fri",
        "tm": "09:00–11:00",
        "tut": "Alex"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (Nov A)",
        "dy": "Mon / Wed / Fri",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (Nov B)",
        "dy": "Mon / Wed / Fri",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (UWC Dover)",
        "dy": "Tue / Thu / Sat",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (OFS · UWC East)",
        "dy": "Tue / Thu / Sat",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA SL",
        "dy": "Tue / Thu / Sat",
        "tm": "14:00–16:00",
        "tut": "Alex"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  },
  {
    "id": "igcse",
    "label": "G9–10 · IGCSE Math",
    "short": "IGCSE",
    "columns": [
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "dy",
        "label": "Days"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "gr": "G10",
        "c1": "Additional Math · Classes S/A/B",
        "dy": "Mon / Wed / Fri",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Class C",
        "dy": "Tue / Thu / Sat",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (first 3 weeks)",
        "dy": "Tue / Thu",
        "tm": "14:00–16:00",
        "tut": "Grover"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (first 3 weeks)",
        "dy": "Sun",
        "tm": "16:15–18:15",
        "tut": "Grover"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (last 2 weeks)",
        "dy": "Mon / Wed / Fri",
        "tm": "14:00–16:00",
        "tut": "Grover"
      },
      {
        "gr": "G9",
        "c1": "Additional Math · Advanced Nov",
        "dy": "Mon / Fri",
        "tm": "14:00–16:00",
        "tut": "Alex"
      },
      {
        "gr": "G9",
        "c1": "Additional Math · Class 1",
        "dy": "Tue / Thu / Sat",
        "tm": "16:15–18:15",
        "tut": "Alex"
      },
      {
        "gr": "G9",
        "c1": "Math · Class 2",
        "dy": "Tue / Thu / Sat",
        "tm": "09:00–11:00",
        "tut": "Serena"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  },
  {
    "id": "lower",
    "label": "G5–G8 Math",
    "short": "G5–G8",
    "columns": [
      {
        "key": "gr",
        "label": "Grade"
      },
      {
        "key": "c1",
        "label": "Course"
      },
      {
        "key": "dy",
        "label": "Days"
      },
      {
        "key": "tm",
        "label": "Time"
      },
      {
        "key": "tut",
        "label": "Tutor"
      }
    ],
    "rows": [
      {
        "gr": "G8",
        "c1": "Math",
        "dy": "Tue / Thu / Sat",
        "tm": "11:15–13:15",
        "tut": "Serena"
      },
      {
        "gr": "G7",
        "c1": "Math",
        "dy": "Tue / Thu / Sat",
        "tm": "14:00–16:00",
        "tut": "Nidhi"
      },
      {
        "gr": "G6",
        "c1": "Math",
        "dy": "Tue / Thu / Sat",
        "tm": "16:15–18:15",
        "tut": "Nidhi"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  }
];

export const intensiveTimetableKo: ScheduleBand[] = [
  {
    "id": "ib",
    "label": "G11–12 · IB 수학",
    "short": "IB",
    "columns": [
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "gr": "G12",
        "c1": "IB Math AA HL (UWC Dover)",
        "dy": "월 / 수 / 금",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "gr": "G12",
        "c1": "IB Math AA HL (OFS)",
        "dy": "화 / 목 / 토 / 일",
        "tm": "09:00–11:00",
        "tut": "Sunny"
      },
      {
        "gr": "G12",
        "c1": "IB Math AA SL",
        "dy": "월 / 수 / 금",
        "tm": "09:00–11:00",
        "tut": "Alex"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (Nov A)",
        "dy": "월 / 수 / 금",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (Nov B)",
        "dy": "월 / 수 / 금",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (UWC Dover)",
        "dy": "화 / 목 / 토",
        "tm": "11:15–13:15",
        "tut": "Sunny"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA HL (OFS · UWC East)",
        "dy": "화 / 목 / 토",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "gr": "G11",
        "c1": "IB Math AA SL",
        "dy": "화 / 목 / 토",
        "tm": "14:00–16:00",
        "tut": "Alex"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  },
  {
    "id": "igcse",
    "label": "G9–10 · IGCSE 수학",
    "short": "IGCSE",
    "columns": [
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "gr": "G10",
        "c1": "Additional Math · S/A/B반",
        "dy": "월 / 수 / 금",
        "tm": "11:15–13:15",
        "tut": "Alex"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · C반",
        "dy": "화 / 목 / 토",
        "tm": "14:00–16:00",
        "tut": "Sunny"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (첫 3주)",
        "dy": "화 / 목",
        "tm": "14:00–16:00",
        "tut": "Grover"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (첫 3주)",
        "dy": "일",
        "tm": "16:15–18:15",
        "tut": "Grover"
      },
      {
        "gr": "G10",
        "c1": "Additional Math · Nov (이후 2주)",
        "dy": "월 / 수 / 금",
        "tm": "14:00–16:00",
        "tut": "Grover"
      },
      {
        "gr": "G9",
        "c1": "Additional Math · Advanced Nov",
        "dy": "월 / 금",
        "tm": "14:00–16:00",
        "tut": "Alex"
      },
      {
        "gr": "G9",
        "c1": "Additional Math · 1반",
        "dy": "화 / 목 / 토",
        "tm": "16:15–18:15",
        "tut": "Alex"
      },
      {
        "gr": "G9",
        "c1": "Math · 2반",
        "dy": "화 / 목 / 토",
        "tm": "09:00–11:00",
        "tut": "Serena"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  },
  {
    "id": "lower",
    "label": "G5–G8 수학",
    "short": "G5–G8",
    "columns": [
      {
        "key": "gr",
        "label": "학년"
      },
      {
        "key": "c1",
        "label": "과목"
      },
      {
        "key": "dy",
        "label": "요일"
      },
      {
        "key": "tm",
        "label": "시간"
      },
      {
        "key": "tut",
        "label": "강사"
      }
    ],
    "rows": [
      {
        "gr": "G8",
        "c1": "수학",
        "dy": "화 / 목 / 토",
        "tm": "11:15–13:15",
        "tut": "Serena"
      },
      {
        "gr": "G7",
        "c1": "수학",
        "dy": "화 / 목 / 토",
        "tm": "14:00–16:00",
        "tut": "Nidhi"
      },
      {
        "gr": "G6",
        "c1": "수학",
        "dy": "화 / 목 / 토",
        "tm": "16:15–18:15",
        "tut": "Nidhi"
      }
    ],
    "gridTemplateColumns": ".5fr 1.6fr 1.2fr 1.2fr .8fr"
  }
];
