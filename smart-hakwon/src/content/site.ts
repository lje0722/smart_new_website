/**
 * Site-wide content: routes, navigation labels, contact details.
 *
 * Everything a non-developer is likely to change (menu names, phone number,
 * address, social links) lives here, separate from layout code. This also makes
 * it easy to map the content onto Wix CMS collections or Wix Studio text
 * elements later (see README → "Wix Studio Two").
 */

export type Locale = 'en' | 'ko';

export type PageKey =
  | 'home'
  | 'about'
  | 'timetable'
  | 'intensive'
  | 'tutors'
  | 'contact'
  | 'careers'
  | 'privacy';

const slugs: Record<PageKey, string> = {
  home: '',
  about: 'about',
  timetable: 'timetable',
  intensive: 'intensive',
  tutors: 'tutors',
  contact: 'contact',
  careers: 'careers',
  privacy: 'privacy',
};

/** URL for a page in a given language: en → /about, ko → /ko/about */
export function pathFor(page: PageKey, locale: Locale): string {
  const slug = slugs[page];
  if (locale === 'ko') return slug ? `/ko/${slug}` : '/ko';
  return slug ? `/${slug}` : '/';
}

export const pageSlugs = slugs;

/** Labels used in the header menu, mobile menu and footer. */
export const navLabels: Record<Locale, Record<PageKey, string>> = {
  en: {
    home: 'Home',
    about: 'About',
    timetable: 'Timetable',
    intensive: 'Intensive Class',
    tutors: 'Tutors',
    contact: 'Contact',
    careers: 'Careers',
    privacy: 'Privacy Policy',
  },
  ko: {
    home: '홈',
    about: '학원 소개',
    timetable: '시간표',
    intensive: '방학 특강',
    tutors: '강사진',
    contact: '상담 문의',
    careers: '채용',
    privacy: '개인정보처리방침',
  },
};

/** Order of the items in the main menu (header + mobile menu). */
export const mainNav: Exclude<PageKey, 'privacy'>[] = [
  'home',
  'about',
  'timetable',
  'intensive',
  'tutors',
  'contact',
  'careers',
];

/** Order of the items in the footer menu. */
export const footerNav: PageKey[] = [...mainNav, 'privacy'];

export const ui: Record<
  Locale,
  {
    cta: string;
    openMenu: string;
    switchLabel: string;
    switchAria: string;
    homeAria: string;
    kakao: string;
    form: {
      sending: string;
      sent: string;
      failed: string;
      incomplete: { contact: string; careers: string };
    };
    askTimetable: string;
    curriculum: string;
    kakaoButton: string;
    ctaTitle: string;
    ctaBody: string;
    ctaPage: string;
  }
> = {
  en: {
    cta: 'Book a Consultation',
    openMenu: 'Open menu',
    switchLabel: '한국어',
    switchAria: '한국어로 보기',
    homeAria: 'Smart Hakwon home',
    kakao: 'KakaoTalk: smarthakwon',
    form: {
      sending: 'Sending…',
      sent: 'Thank you. We have received your submission and will get back to you.',
      failed: 'Sorry, this could not be sent. Please check your details and try again, or message us on KakaoTalk or WhatsApp.',
      incomplete: {
        contact: 'Please enter an email address or a contact number so we can reply.',
        careers: 'Please choose at least one level you can teach.',
      },
    },
    curriculum: 'Curriculum',
    askTimetable: 'Not sure which class fits? Ask us.',
    kakaoButton: 'KakaoTalk',
    ctaTitle: 'Contact Us',
    ctaBody: "Tell us your child's grade and school, and we will recommend a suitable class.",
    ctaPage: 'Contact Page',
  },
  ko: {
    cta: '상담 신청',
    openMenu: '메뉴 열기',
    switchLabel: 'English',
    switchAria: 'View in English',
    homeAria: 'Smart Hakwon home',
    kakao: '카카오톡: smarthakwon',
    form: {
      sending: '보내는 중입니다…',
      sent: '감사합니다. 잘 접수되었습니다. 확인 후 연락드리겠습니다.',
      failed: '보내지 못했습니다. 입력하신 내용을 확인하신 뒤 다시 시도하시거나, 카카오톡 또는 WhatsApp으로 문의해 주세요.',
      incomplete: {
        contact: '답변을 드릴 수 있도록 이메일이나 연락처 중 하나를 입력해 주세요.',
        careers: '강의 가능 레벨을 하나 이상 선택해 주세요.',
      },
    },
    curriculum: '커리큘럼',
    askTimetable: '우리 아이에게 맞는 반이 궁금하신가요?',
    kakaoButton: '카카오톡',
    ctaTitle: '상담 문의',
    ctaBody: '자녀의 학년과 학교를 알려주시면 알맞은 반을 안내해 드립니다.',
    ctaPage: '상담 문의 페이지',
  },
};

export const contact = {
  brand: 'Smart Hakwon',
  addressLine1: '545 Orchard Road, #08-10,',
  addressLine2: 'Far East Shopping Centre, Singapore 238882',
  phone: '+65 8382 1389',
  whatsappUrl: 'https://wa.me/6583821389',
  /** KakaoTalk channel link. Leave empty until the academy provides it. */
  kakaoUrl: '',
  /** ID shown in the KakaoTalk window, for "Add Friends". */
  kakaoId: 'smarthakwon',
  /** QR image for that window (wide screens only), e.g. '/kakao-qr.png' with the file in public/. Hidden while empty. */
  kakaoQr: '',
  /** The src address of the Google Maps "Embed a map" code, shown on the Contact page. Hidden while empty. */
  mapEmbedUrl: 'https://maps.google.com/maps?q=Smart+hakwon+Academic+Centre&ll=1.305512,103.8300944&z=17&output=embed',
  /** Opening hours, e.g. 'Mon–Fri 14:00–21:30'. Hidden on the site while empty. */
  hours: { en: '', ko: '' },
  email: 'enquiry@smarthakwon.com',
  instagram: 'https://www.instagram.com/smarthakwon_/',
  copyright: '© 2026 Smart Hakwon Academic Centre. All rights reserved.',
};
