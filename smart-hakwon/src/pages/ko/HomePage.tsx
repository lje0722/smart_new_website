import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import heroImg from '../../assets/about-classroom.jpg';
import studyRoomImg from '../../assets/study-room.jpg';

/**
 * 홈 — Smart Hakwon
 * Converted from the Claude Design artboard "Main-ko.dc.html".
 */
export default function HomePage() {
  return (
    <Layout locale="ko" page="home" title="홈 — Smart Hakwon">
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <span className="pill">싱가포르 오차드 로드 · 2016년 설립</span>
            <h1>IB·IGCSE 수학, 커리큘럼을 정확히 아는 강사에게</h1>
            <p className="ko" lang="ko">2017년부터 IB·IGCSE 수학 전문 — 국제학교 학생을 위한 정규반</p>
            <p className="lead">초등부터 Grade 12까지, IGCSE Additional Math부터 IB Math AA HL까지. 정규반은 주 1회 120분 수업이며, 한 반은 7~15명입니다.</p>
            <div className="actions"><Link className="btn btn-primary" to="/ko/timetable">시간표 보기</Link><Link className="btn btn-ghost" to="/ko/contact">상담 문의</Link></div>
          </div>
          <img className="photo hero-img" src={heroImg} alt="스마트학원 강사가 화이트보드 앞에서 수업하는 모습" width="2541" height="1000" />
        </div>
      </section>
      <div className="trust">
        <div><b>2016년부터</b><span>오차드 로드에서</span></div>
        <div><b>강사 5명</b><span>학력과 경력 공개</span></div>
        <div><b>한 반 7–15명</b><span>과정별로 다름</span></div>
        <div><b>120분 수업</b><span>주 1회</span></div>
      </div>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">스마트학원을 선택하는 이유</span>
            <h2>스마트학원에서는 이렇게 배웁니다</h2>
          </div>
          <div className="grid g3">
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" /></svg></div>
              <h3>학년별 단계 수업</h3>
              <p>반이 여러 개인 학년은 A, B, C 등 단계로 나눠 학생에게 맞는 속도로 배웁니다.</p>
            </div>
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <rect x="3" y="4.5" width="18" height="16" rx="2" />
  <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
</svg></div>
              <h3>학교·시험 시기별 분반</h3>
              <p>UWC, OFS, 11월 시험 학교별로 반을 나눠 자녀의 학교 진도와 일정에 맞춥니다.</p>
            </div>
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5V6a2 2 0 0 1 2-2h13v14.5" /><path d="M6 19.5h13" /><path d="M4 19.5A2 2 0 0 0 6 21.5" /></svg></div>
              <h3>누가 가르치는지 공개합니다</h3>
              <p>Imperial College London, Oxford, Columbia, NUS 출신 강사진입니다. 강사별 학력과 경력을 확인하세요.</p>
              <Link className="link" to="/ko/tutors">강사진 보기 →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">과정</span>
            <h2>우리 아이는 어떤 과정일까요?</h2>
          </div>
          <div className="grid g4">
            <Link className="card gate" to="/ko/timetable?course=lower">
              <h3>초등 – G8</h3>
              <p>IGCSE를 준비하는 수학과 Pre-Algebra 과정입니다.</p>
              <span className="link">수업 시간 보기 →</span>
            </Link>
            <Link className="card gate" to="/ko/timetable?course=igcse">
              <h3>G9–10 · IGCSE</h3>
              <p>Additional Math와 Extended Math를 단계별 반으로 배웁니다. IB Math AA HL 선행반도 있습니다.</p>
              <span className="link">수업 시간 보기 →</span>
            </Link>
            <Link className="card gate" to="/ko/timetable?course=ib">
              <h3>G11–12 · IB</h3>
              <p>Math AA HL과 SL 과정입니다. 학교와 시험 시기(UWC, OFS, 11월)별로 반을 나눕니다.</p>
              <span className="link">수업 시간 보기 →</span>
            </Link>
            <Link className="card gate" to="/ko/intensive">
              <h3>방학 특강</h3>
              <p>Grade 5–12 대상 방학 집중 과정입니다.</p>
              <span className="link">방학 특강 보기 →</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split study">
          <img src={studyRoomImg} alt="창가를 향해 책상이 놓인 스마트학원 자습실" width="1080" height="720" loading="lazy" />
          <div>
            <span className="eyebrow">수업 밖에서도</span>
            <h2>공부 습관까지 함께 만듭니다</h2>
            <h3>자습실</h3>
            <p>수업 전후는 물론 수업이 없는 날에도 재원생이 와서 공부할 수 있습니다.</p>
            <h3>매일 1시간, Zoom Dok</h3>
            <p>선생님과 학생들이 같은 Zoom 방에 모여 1시간 동안 자율학습을 합니다. 각자 그날 공부할 내용을 정하고, 끝날 때까지 집중합니다.</p>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">수강 후기</span>
            <h2>목표를 이룬 학생들의 이야기</h2>
          </div>
          <div className="testi">
            <p className="quote">“스마트학원은 수학에 대한 애정을 키우고 넓힌 곳이자, 제 삶에 여러모로 영향을 준 곳이었습니다.”</p>
            <p className="who">—{' '}<b>Kim</b>{' '}· Imperial College London 수학과</p>
            <details className="more">
              <summary>전체 후기 읽기{' '}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
              <div className="full">
                <p>약 2년 반 동안 학원에 다녔는데, 매주 토요일 Sunny 선생님을 만나 수학을 배우러 가는 날이 늘 기다려졌습니다. 선생님은 언제나 질문을 장려하셨고, 매 수업마다 질문을 해결할 시간을 충분히 주셨습니다. 덕분에 각자의 발목을 잡던 부분을 정확히 짚을 수 있었고, 다른 친구들이 어려워하는 부분도 함께 들으며 더 철저히 준비할 수 있었습니다.</p>
                <p>시험 대비로는 풍부한 단원별 문제와 꼼꼼하게 정리된 단원 노트가 큰 도움이 되었습니다. 모의고사, 파이널 요약, 화요일 튜토리얼 같은 추가 세션도 많아서 각자 필요한 만큼 시간을 들여 준비할 수 있었습니다.</p>
                <p>무엇보다 스마트학원이 제게 특별한 이유는 모든 학생과 그 성장을 살피는 Sunny 선생님의 관심과 배려입니다. 그 안에서 더 노력하는 것이 전혀 부끄럽지 않고 진심으로 응원받는다고 느꼈습니다. 선생님은 모든 학생의 롤모델이자 언제나 곁에 있어 주는 친구 같은 분입니다.</p>
                <p className="note-src">원문 영어, 번역</p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </Layout>
  );
}
