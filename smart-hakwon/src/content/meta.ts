import type { Locale, PageKey } from './site';

/**
 * Title and description of each page, for search results and the browser tab.
 * `Layout` applies them in the browser; the build also writes them into one
 * HTML file per page (see vite.config.ts), so crawlers get them without running JS.
 */
export const pageMeta: Record<Locale, Record<PageKey, { title: string; description: string }>> = {
  en: {
    home: {
      title: 'Smart Hakwon | IB & IGCSE Math Classes in Singapore',
      description:
        'IB and IGCSE Math academy on Orchard Road, Singapore, for international school students. See the regular class timetable and fees for Grades 5–12.',
    },
    about: {
      title: 'About Us | Smart Hakwon',
      description:
        'Founded in 2016, Smart Hakwon has specialised in IB and IGCSE Math since 2017. Read about our director-led classes, teaching approach and study support.',
    },
    timetable: {
      title: 'Regular Class Timetable & Fees | Smart Hakwon',
      description:
        'Days, times, tutors and fees for our weekly 120-minute IB, IGCSE and Grade 5–8 Math classes on Orchard Road, Singapore.',
    },
    intensive: {
      title: 'Holiday Intensive Math Classes | Smart Hakwon',
      description:
        'IB and IGCSE Math intensive classes during the school holidays in Singapore. See the days, times and tutors for each grade.',
    },
    tutors: {
      title: 'Our Math Tutors | Smart Hakwon',
      description:
        'Meet our IB and IGCSE Math tutors, who studied at universities such as Imperial College London, Oxford, Columbia and NUS.',
    },
    contact: {
      title: 'Contact Us | Smart Hakwon',
      description:
        "Ask us about IB and IGCSE Math classes by WhatsApp, KakaoTalk or phone. We are at Far East Shopping Centre on Orchard Road, near Orchard MRT.",
    },
    careers: {
      title: 'Math Tutor Jobs in Singapore | Smart Hakwon',
      description:
        'Smart Hakwon is looking for experienced IB and IGCSE Math tutors in Singapore. See the role and apply online.',
    },
    privacy: {
      title: 'Privacy Policy | Smart Hakwon',
      description: "How Smart Hakwon collects, uses and manages personal data under Singapore's PDPA.",
    },
  },
  ko: {
    home: {
      title: '스마트학원 | 싱가포르 IB·IGCSE 수학 학원',
      description:
        '싱가포르 오차드 로드에 있는 국제학교 학생 대상 IB·IGCSE 수학 학원입니다. Grade 5–12 정규반 시간표와 수강료를 확인하세요.',
    },
    about: {
      title: '학원 소개 | 스마트학원',
      description:
        '2016년 설립, 2017년부터 IB·IGCSE 수학을 전문으로 가르쳐 온 싱가포르 스마트학원입니다. 원장 직강과 교육 철학, 학습 지원을 소개합니다.',
    },
    timetable: {
      title: '정규반 시간표·수강료 | 스마트학원',
      description:
        '싱가포르 스마트학원의 IB·IGCSE·Grade 5–8 수학 정규반 시간표입니다. 주 1회 120분 수업의 요일, 시간, 강사와 수강료를 확인하세요.',
    },
    intensive: {
      title: '방학 특강 시간표 | 스마트학원',
      description:
        '싱가포르 국제학교 학생을 위한 방학 IB·IGCSE 수학 특강입니다. 학년별 수업 요일, 시간, 강사를 확인하세요.',
    },
    tutors: {
      title: '수학 강사진 | 스마트학원',
      description:
        'Imperial College London, Oxford, Columbia, NUS 등에서 공부한 스마트학원 IB·IGCSE 수학 강사진의 학력과 경력을 소개합니다.',
    },
    contact: {
      title: '상담 문의·오시는 길 | 스마트학원',
      description:
        '카카오톡, WhatsApp, 전화로 IB·IGCSE 수학 수업을 문의하세요. 싱가포르 오차드역 근처 Far East Shopping Centre에 있습니다.',
    },
    careers: {
      title: '수학 강사 채용 | 스마트학원',
      description: '싱가포르 스마트학원에서 경력 있는 IB·IGCSE 수학 강사를 모십니다. 모집 내용을 확인하고 온라인으로 지원하세요.',
    },
    privacy: {
      title: '개인정보처리방침 | 스마트학원',
      description: '싱가포르 개인정보보호법(PDPA)에 따른 스마트학원의 개인정보 수집·이용·관리 안내입니다.',
    },
  },
};
