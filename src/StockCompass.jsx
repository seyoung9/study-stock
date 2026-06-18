import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  BookOpen, Check, ChevronRight, ChevronLeft, X, Newspaper, Lightbulb,
  Plus, Trash2, GraduationCap, AlertTriangle, NotebookPen, Settings,
} from "lucide-react";

/* ============================================================
   디자인 토큰 — 화이트 미니멀
   ============================================================ */
const C = {
  bg: "#FFFFFF", tint: "#F7F8FA", tint2: "#F0F1F4", border: "#EAEBEF",
  ink: "#17181B", soft: "#6B6F76", faint: "#9CA1A9",
  accent: "#4F46E5", accentSoft: "#EEF0FF",
  good: "#15936B", goodSoft: "#E7F4EE", warn: "#B0791B", warnSoft: "#F8F0DD",
  white: "#FFFFFF",
};
const FONT = "'Inter', system-ui, -apple-system, 'Apple SD Gothic Neo', 'Pretendard', 'Malgun Gothic', sans-serif";
const wb = { wordBreak: "keep-all" };

/* ============================================================
   커리큘럼 — 정말 기초부터 (4단계 × 5레슨 = 20)
   ============================================================ */
const CURRICULUM = [
  {
    stage: "1단계 · 첫걸음", desc: "주식이 처음이라면 여기부터.",
    lessons: [
      { id: "1-1", t: "주식이 대체 뭔가요?", m: 3,
        body: ["주식은 '회사의 아주 작은 조각'이다. 삼성전자 주식 1주를 사면, 너는 삼성전자라는 회사의 아주 작은 일부를 소유한 주인이 된다.",
                "회사가 잘 돼서 가치가 오르면 네 조각의 값도 오른다. 그 오른 값에 팔면 차익이 생기고, 회사가 이익을 나눠주면 '배당'으로 현금도 받는다.",
                "즉 주식 투자는 '잘 될 것 같은 회사의 조각을 미리 사두는 것'이다. 도박이 아니라, 좋은 회사의 동업자가 되는 일에 가깝다."],
        points: ["주식 = 회사의 소유권 조각", "값이 오르면 차익, 이익 나누면 배당", "좋은 회사의 동업자가 된다는 마음가짐"],
        trap: "'빨리 큰돈 벌기'로 시작하면 도박이 된다. 주식은 천천히 불리는 도구다." },
      { id: "1-2", t: "증권 계좌 만들기", m: 3,
        body: ["주식을 사려면 '증권 계좌'가 필요하다. 은행 계좌와 별개로, 증권사 앱(토스증권·키움·미래에셋 등)에서 비대면으로 5분이면 만든다.",
                "계좌를 만들 때 '거래 수수료'가 낮은 곳을 고르면 좋다. 사고팔 때마다 떼는 작은 돈인데, 자주 거래하면 쌓인다.",
                "계좌를 만들고 내 은행에서 그 증권 계좌로 돈을 옮기면(입금), 그 돈으로 주식을 살 수 있다."],
        points: ["증권사 앱에서 비대면 개설(5분)", "수수료 낮은 곳 선택", "은행 → 증권계좌로 입금해야 매수 가능"],
        trap: "처음부터 큰돈 입금하지 마라. 잃어도 되는 적은 돈으로 시작한다." },
      { id: "1-3", t: "잃어도 되는 돈만", m: 2,
        body: ["이건 가장 중요한 규칙이다. 주식에는 '생활비·비상금·곧 쓸 돈'을 절대 넣지 않는다.",
                "주가는 단기적으로 오르내린다. 급하게 돈이 필요할 때 하필 떨어져 있으면, 손해를 보고도 팔 수밖에 없다.",
                "'1년 넘게 안 써도 되는 여윳돈'으로만 한다. 그래야 떨어져도 버틸 수 있고, 마음이 흔들리지 않는다."],
        points: ["생활비·비상금 절대 금지", "1년 이상 안 쓸 여윳돈으로만", "여유가 있어야 판단도 흔들리지 않는다"],
        trap: "'이번만 빌려서' 투자하는 순간 판단력이 무너진다. 빚투는 초보 파산의 지름길." },
      { id: "1-4", t: "주문하는 법 (호가·체결)", m: 4,
        body: ["주식은 '사려는 사람'과 '팔려는 사람'이 가격으로 만나야 거래된다. 이 가격표가 '호가창'이다.",
                "내가 '이 가격에 사겠다'고 주문을 넣으면, 그 가격에 팔겠다는 사람이 있을 때 거래가 '체결'된다. 체결돼야 비로소 내 주식이 된다.",
                "거래량이 많은 큰 회사는 원하는 가격에 금방 체결된다. 거래량이 적은 종목은 사거나 팔고 싶어도 상대가 없어 안 될 수 있다."],
        points: ["호가 = 사고팔려는 가격표", "체결돼야 내 주식이 된다", "거래량 많은 종목이 사고팔기 쉽다"],
        trap: "거래량 적은 종목은 '팔고 싶을 때 못 파는' 위험이 있다." },
      { id: "1-5", t: "시장가 vs 지정가", m: 3,
        body: ["주문 방법은 크게 두 가지다. '시장가'는 지금 거래되는 값에 무조건 즉시 체결한다. 빠르지만 생각보다 비싸게 살 수 있다.",
                "'지정가'는 '나는 딱 이 가격에만 사겠다'고 정하는 것이다. 그 가격이 와야 체결되지만, 원치 않는 가격에 끌려가지 않는다.",
                "초보는 급한 마음에 시장가로 비싸게 사는 실수를 자주 한다. 웬만하면 지정가로, 내가 정한 가격에 사는 습관을 들이자."],
        points: ["시장가 = 즉시 체결, 가격은 양보", "지정가 = 내가 정한 가격에만", "초보는 지정가 습관이 안전"],
        trap: "급등할 때 시장가로 따라 사면 꼭대기에서 잡기 쉽다." },
    ],
  },
  {
    stage: "2단계 · 종목 고르기", desc: "뭘 살지 판단하는 눈.",
    lessons: [
      { id: "2-1", t: "개별주 vs ETF", m: 4,
        body: ["'개별주'는 삼성전자처럼 회사 하나의 주식이다. 그 회사가 잘되면 크게 벌지만, 그 회사가 휘청이면 크게 잃는다.",
                "'ETF'는 수십~수백 개 회사를 한 바구니에 담아 통째로 사는 상품이다. 한 회사가 망해도 나머지가 받쳐줘서 충격이 작다.",
                "초보는 ETF부터 권한다. 종목 하나를 깊이 분석할 자신이 없어도, 시장 전체에 골고루 투자하는 효과를 누릴 수 있기 때문이다."],
        points: ["개별주 = 회사 하나(고위험·고수익)", "ETF = 여러 회사 묶음(분산·안정)", "초보는 ETF부터 시작 추천"],
        trap: "'한 종목 몰빵으로 대박'은 초보가 가장 크게 잃는 패턴이다." },
      { id: "2-2", t: "이 회사 뭐 하는 곳이지?", m: 3,
        body: ["종목을 사기 전에 딱 하나만 답해보자. '이 회사가 무엇으로 돈을 버는지' 한 문장으로 말할 수 있는가?",
                "예: '애플은 아이폰을 판다', 'KODEX 200은 한국 대형주 200개 묶음이다'. 이걸 설명 못 하면 아직 살 준비가 안 된 거다.",
                "남이 좋다고 해서, 이름이 익숙해서 사는 건 도박이다. 내가 이해한 회사만 사야 떨어져도 흔들리지 않는다."],
        points: ["'무엇으로 돈 버는지' 한 문장 설명 가능해야", "이해 못 하면 사지 않는다", "남의 추천·익숙함만으로 사지 않기"],
        trap: "'잘 모르지만 오른다니까' 사는 게 리딩방 호구의 시작이다." },
      { id: "2-3", t: "시가총액과 거래량", m: 3,
        body: ["'시가총액'은 회사의 전체 몸값이다(주가 × 총 주식 수). 클수록 대체로 안정적이고 덜 출렁인다.",
                "초보는 시가총액이 큰 '대형주'부터 익히는 게 안전하다. 작은 회사(소형주)는 변동이 크고 정보도 적어 위험하다.",
                "'거래량'은 하루에 얼마나 사고팔렸는지다. 거래량이 충분해야 내가 원할 때 사고팔 수 있다."],
        points: ["시가총액 = 회사 전체 몸값", "초보는 대형주부터", "거래량 충분해야 매매가 자유롭다"],
        trap: "시총 작고 거래 적은 '잡주'는 급등 뒤 못 빠져나오기 쉽다." },
      { id: "2-4", t: "PER·PBR 쉽게 이해하기", m: 4,
        body: ["PER은 '이익 대비 주가가 비싼가'를 보는 잣대다. 회사가 버는 이익에 비해 주가가 높으면 PER이 크다(비싸다는 신호일 수 있음).",
                "PBR은 '회사가 가진 재산 대비 주가'다. 1보다 작으면 재산보다 싸게 거래되는 셈이지만, 싼 데는 이유가 있을 수도 있다.",
                "중요한 건 '같은 업종끼리 비교'할 때 의미가 있다는 점이다. 숫자 하나만 보고 싸다/비싸다 단정하면 안 된다."],
        points: ["PER = 이익 대비 주가", "PBR = 재산 대비 주가", "같은 업종끼리 비교해야 의미 있음"],
        trap: "'PER 낮으니 무조건 싸다'는 착각. 낮은 데는 이유가 있을 수 있다." },
      { id: "2-5", t: "배당이란?", m: 3,
        body: ["배당은 회사가 번 이익의 일부를 주주에게 현금으로 나눠주는 것이다. 주식을 갖고만 있어도 정기적으로 돈이 들어온다.",
                "배당을 주는 회사는 대체로 안정적이고 성숙한 기업이 많다. 주가가 크게 안 올라도 배당이라는 현금 흐름이 생긴다.",
                "천천히·안정적으로 불리고 싶은 초보에게 배당주는 마음 편한 선택이 될 수 있다."],
        points: ["배당 = 이익을 현금으로 나눠줌", "안정적 기업이 많다", "장기·안정 지향에 적합"],
        trap: "배당률만 보고 사면 안 된다. 회사가 흔들리면 배당도 끊긴다." },
    ],
  },
  {
    stage: "3단계 · 리스크 관리", desc: "잃지 않는 법이 버는 법보다 먼저.",
    lessons: [
      { id: "3-1", t: "분산투자 — 계란을 나눠 담기", m: 3,
        body: ["'계란을 한 바구니에 담지 마라'는 투자의 제1원칙이다. 한 종목에 전 재산을 넣으면, 그 하나가 무너질 때 전부 잃는다.",
                "여러 종목·여러 분야에 나눠 담으면, 하나가 떨어져도 다른 게 받쳐준다. 전체가 한 번에 죽지 않게 하는 게 핵심이다.",
                "100만원이라면 한두 종목 몰빵보다, 분산된 ETF나 3종목 이상으로 나누는 게 안전하다."],
        points: ["한 종목 몰빵 금지", "여러 곳에 나눠 충격 분산", "ETF는 그 자체로 분산 효과"],
        trap: "'확신하는 한 종목'일수록 몰빵 유혹이 크다. 확신과 분산은 별개다." },
      { id: "3-2", t: "변동성 이해하기", m: 3,
        body: ["주가는 위아래로 출렁인다. 이 출렁임의 정도가 '변동성'이다. 변동성이 크면 빨리 벌 수도, 빨리 잃을 수도 있다.",
                "초보일수록 변동성이 큰 종목(테마주·소형주·코인성 종목)은 멀리하는 게 좋다. 심장이 버티질 못해 잘못된 결정을 내린다.",
                "며칠 오르내리는 건 정상이다. 매일의 등락에 일희일비하면 지친다. 큰 방향만 보자."],
        points: ["변동성 = 가격 출렁임의 정도", "초보는 변동성 큰 종목 회피", "매일 등락에 흔들리지 않기"],
        trap: "변동성을 '기회'로만 보면 도박이 된다. 초보에겐 먼저 '위험'이다." },
      { id: "3-3", t: "손절·목표 미리 정하기", m: 4,
        body: ["사기 전에 두 가지를 정해두자. '얼마까지 오르면 (일부) 판다'(목표), '얼마까지 떨어지면 판다'(손절).",
                "이 기준을 미리 안 정하면, 막상 떨어질 때 '조금만 더 기다리면 오르겠지' 하다가 더 크게 잃는다. 감정이 판단을 지배한다.",
                "기준은 사기 전, 머리가 차가울 때 글로 적어두는 게 좋다. 그 기준에 닿으면 감정 빼고 실행한다."],
        points: ["살 때 목표가·손절가를 미리 정한다", "기준 없으면 감정에 휘둘린다", "차가울 때 적어두고 그대로 실행"],
        trap: "'손절은 지는 거니까 안 해'가 가장 흔한 큰 손실의 원인이다." },
      { id: "3-4", t: "물타기의 함정", m: 3,
        body: ["'물타기'는 떨어진 종목을 더 사서 평균 매입가를 낮추는 행위다. 평단가는 낮아지지만, 위험은 오히려 커진다.",
                "왜냐면 떨어지는 데는 이유가 있을 수 있기 때문이다. 이유도 모른 채 더 사는 건 '떨어지는 칼날을 맨손으로 잡는 것'과 같다.",
                "물타기는 '산 이유가 여전히 살아있을 때만' 아주 신중히 한다. 그냥 손실이 아까워서 하는 물타기는 금물."],
        points: ["물타기 = 떨어진 걸 더 사 평단 낮추기", "위험이 오히려 커질 수 있다", "이유가 살아있을 때만 신중히"],
        trap: "'손실 만회하려' 무작정 물타기하면 손실만 키운다." },
      { id: "3-5", t: "수수료와 세금", m: 3,
        body: ["주식을 사고팔 때마다 증권사 수수료가, 팔 때는 거래세가 붙는다. 한 번은 작아 보여도 자주 거래하면 크게 쌓인다.",
                "특히 소액(100만원대)으로 단기 매매를 반복하면, 번 것보다 수수료·세금으로 빠지는 게 더 많을 수 있다.",
                "그래서 초보일수록 '자주 사고팔기'보다 '오래 들고 가기'가 수학적으로 유리하다."],
        points: ["매매마다 수수료·세금 발생", "잦은 단기매매는 비용에 먹힌다", "소액일수록 오래 들고 가기가 유리"],
        trap: "하루에도 몇 번씩 사고파는 '단타'는 초보에게 비용·심리 양쪽으로 독." },
    ],
  },
  {
    stage: "4단계 · 마음과 습관", desc: "결국 투자는 멘탈 게임.",
    lessons: [
      { id: "4-1", t: "공포와 탐욕", m: 3,
        body: ["사람은 남들이 살 때 같이 사고 싶고(탐욕), 떨어지면 무서워서 팔고 싶다(공포). 이 본능이 '비싸게 사서 싸게 파는' 실수를 만든다.",
                "시장이 뜨거울 때가 가장 위험하고, 모두가 겁먹었을 때 기회가 오는 경우가 많다. 본능과 반대로 가야 할 때가 있다.",
                "감정을 이기는 방법은 단 하나, '미리 정한 규칙대로 움직이는 것'이다."],
        points: ["탐욕·공포가 잘못된 매매를 만든다", "군중과 반대일 때가 많다", "규칙이 감정을 이긴다"],
        trap: "'다들 사니까 나도' 하는 순간 꼭대기인 경우가 많다." },
      { id: "4-2", t: "분할매수·적립식", m: 3,
        body: ["타이밍을 정확히 맞추는 건 전문가도 어렵다. 그래서 '한 번에 다 사지 않고 여러 번 나눠 사는' 분할매수가 강력하다.",
                "'적립식'은 매달 같은 금액을 꾸준히 사는 방식이다. 쌀 때 더 많이, 비쌀 때 덜 사게 되어 평단가가 자연스럽게 평탄해진다.",
                "타이밍을 못 잡는 초보에게 이건 가장 현실적이고 강력한 무기다."],
        points: ["한 번에 X, 나눠 사기(분할매수)", "매달 같은 금액(적립식)", "타이밍 못 잡는 초보의 최고 무기"],
        trap: "'지금이 바닥이다' 확신하고 한 방에 다 넣는 건 도박이다." },
      { id: "4-3", t: "복리와 시간", m: 3,
        body: ["복리는 '번 돈에 다시 이익이 붙는' 눈덩이 효과다. 시간이 길수록 위력이 폭발적으로 커진다.",
                "100만원이 작아 보여도, 꾸준함과 시간이 더해지면 의미 있는 돈이 된다. 핵심은 금액이 아니라 '오래 지속하는 것'.",
                "그래서 빨리 벌려고 무리하다 잃고 그만두는 것보다, 천천히 오래 살아남는 사람이 결국 이긴다."],
        points: ["복리 = 이익에 이익이 붙는 눈덩이", "시간이 길수록 강력", "금액보다 '오래 지속'이 핵심"],
        trap: "'빨리 두 배' 욕심이 복리의 시간을 끊어먹는다." },
      { id: "4-4", t: "리밸런싱", m: 3,
        body: ["시간이 지나면 잘 오른 종목의 비중이 너무 커진다. 그러면 어느새 '몰빵'과 비슷한 위험 상태가 된다.",
                "'리밸런싱'은 비중이 커진 걸 일부 팔고, 작아진 걸 채워 원래 계획한 비중으로 되돌리는 정리다.",
                "1년에 한두 번이면 충분하다. 오른 걸 일부 챙기고 위험을 일정하게 유지하는 건강한 습관이다."],
        points: ["오르면 한쪽 비중이 과해진다", "팔고 채워 계획 비중으로 복귀", "1년 1~2회면 충분"],
        trap: "리밸런싱 안 하면 어느새 한 종목 몰빵이 돼 있다." },
      { id: "4-5", t: "사기·리딩방 피하기", m: 3,
        body: ["'이거 사면 무조건 오른다', '확실한 정보가 있다'고 하면 100% 의심해라. 확실한 수익을 약속하는 건 전부 사기다.",
                "단톡방·리딩방·SNS 추천은 대부분 너를 '받아줄 호구'로 본다. 그들이 미리 사둔 걸 비싸게 떠넘기는 구조가 많다.",
                "원칙은 단순하다. 내가 이해하지 못한 종목은 사지 않는다. 남의 말이 아니라 내가 배운 기준으로 판단한다."],
        points: ["'무조건·확실'은 사기 신호", "리딩방·단톡방 추천 경계", "모르는 종목은 사지 않는다"],
        trap: "급等·고수익 인증에 혹하는 순간 이미 덫이다." },
    ],
  },
];
const ALL_LESSONS = CURRICULUM.flatMap((s) => s.lessons);

/* ============================================================
   데이터/저장
   ============================================================ */
const DATA_URL = "data.json";
const _mem = {};
const storage = {
  async get(k) {
    try { if (typeof window !== "undefined" && window.storage) return await window.storage.get(k); } catch { /* */ }
    try { const v = localStorage.getItem(k); return v == null ? null : { value: v }; } catch { /* */ }
    return k in _mem ? { value: _mem[k] } : null;
  },
  async set(k, v) {
    try { if (typeof window !== "undefined" && window.storage) return await window.storage.set(k, v); } catch { /* */ }
    try { localStorage.setItem(k, v); return; } catch { /* */ }
    _mem[k] = v;
  },
};
async function loadNews() {
  try { const r = await fetch(DATA_URL, { cache: "no-store" }); if (!r.ok) return null; const d = await r.json(); return d; }
  catch { return null; }
}

function useProgress() {
  const [done, setDone] = useState([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      try { const r = await storage.get("study:done"); if (alive && r?.value) setDone(JSON.parse(r.value)); } catch { /* */ }
      if (alive) setLoaded(true);
    })();
    return () => { alive = false; };
  }, []);
  const toggle = useCallback((id) => {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      storage.set("study:done", JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);
  return { done, toggle, loaded };
}

function useNotes() {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    let alive = true;
    (async () => { try { const r = await storage.get("study:notes"); if (alive && r?.value) setNotes(JSON.parse(r.value)); } catch { /* */ } })();
    return () => { alive = false; };
  }, []);
  const save = useCallback((next) => { setNotes(next); storage.set("study:notes", JSON.stringify(next)).catch(() => {}); }, []);
  return { notes, save };
}

/* ============================================================
   UI 원자
   ============================================================ */
function Panel({ children, style }) {
  return <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, boxShadow: "0 1px 2px rgba(16,17,26,0.03), 0 2px 8px rgba(16,17,26,0.04)", ...style }}>{children}</div>;
}
function Label({ children, right }) {
  return <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase", color: C.faint }}>{children}</span>{right}
  </div>;
}
function Bar({ pct }) {
  return <div style={{ height: 8, background: C.tint2, borderRadius: 99, overflow: "hidden" }}>
    <div style={{ width: `${pct}%`, height: "100%", background: C.accent, borderRadius: 99, transition: "width .4s" }} />
  </div>;
}

/* ============================================================
   레슨 읽기 화면
   ============================================================ */
function LessonView({ lesson, isDone, onToggle, onClose, onPrev, onNext }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: C.white, zIndex: 50, overflowY: "auto", fontFamily: FONT }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "16px 20px 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: C.white, paddingTop: 4, paddingBottom: 12, zIndex: 2 }}>
          <button onClick={onClose} style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", color: C.soft, fontSize: 14, fontFamily: FONT, fontWeight: 600 }}><ChevronLeft size={18} /> 목록</button>
          <span style={{ fontSize: 12, color: C.faint }}>{lesson.m}분 · {lesson.id}</span>
        </div>

        <h1 style={{ fontSize: 25, fontWeight: 720, color: C.ink, lineHeight: 1.35, letterSpacing: -0.4, margin: "8px 0 20px", ...wb }}>{lesson.t}</h1>

        {lesson.body.map((p, i) => (
          <p key={i} style={{ fontSize: 15.5, lineHeight: 1.8, color: C.ink, margin: "0 0 16px", ...wb }}>{p}</p>
        ))}

        <div style={{ background: C.accentSoft, borderRadius: 14, padding: 18, marginTop: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, marginBottom: 10, letterSpacing: 0.4 }}>핵심 요약</div>
          {lesson.points.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start", marginBottom: 8 }}>
              <Check size={16} color={C.accent} style={{ flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 14.5, color: C.ink, lineHeight: 1.55, ...wb }}>{p}</span>
            </div>
          ))}
        </div>

        <div style={{ background: C.warnSoft, borderRadius: 14, padding: 18, marginTop: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.warn, marginBottom: 8, display: "flex", alignItems: "center", gap: 5 }}><AlertTriangle size={14} /> 초보가 빠지는 함정</div>
          <span style={{ fontSize: 14.5, color: C.ink, lineHeight: 1.6, ...wb }}>{lesson.trap}</span>
        </div>

        <button onClick={() => onToggle(lesson.id)} style={{ width: "100%", marginTop: 24, padding: "14px", borderRadius: 12, border: "none", cursor: "pointer", fontSize: 15, fontWeight: 700, fontFamily: FONT, background: isDone ? C.goodSoft : C.ink, color: isDone ? C.good : C.white, display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
          {isDone ? <><Check size={18} /> 완료함 (다시 누르면 취소)</> : "이 레슨 완료 표시"}
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
          <button onClick={onPrev} disabled={!onPrev} style={{ background: "none", border: "none", cursor: onPrev ? "pointer" : "default", color: onPrev ? C.soft : C.faint, fontSize: 14, fontFamily: FONT, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3, opacity: onPrev ? 1 : 0.4 }}><ChevronLeft size={16} /> 이전</button>
          <button onClick={onNext} disabled={!onNext} style={{ background: "none", border: "none", cursor: onNext ? "pointer" : "default", color: onNext ? C.accent : C.faint, fontSize: 14, fontFamily: FONT, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 3, opacity: onNext ? 1 : 0.4 }}>다음 <ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   배우기 탭
   ============================================================ */
function LearnTab({ done, openLesson }) {
  const total = ALL_LESSONS.length;
  const doneCount = done.length;
  const pctDone = Math.round((doneCount / total) * 100);
  const nextLesson = ALL_LESSONS.find((l) => !done.includes(l.id));

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Panel style={{ background: C.ink, border: "none", color: C.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 12 }}>
          <GraduationCap size={18} color={C.white} />
          <span style={{ fontSize: 13, fontWeight: 600, color: "#C3C6E8" }}>나의 학습 진도</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 720, letterSpacing: -0.6 }}>{doneCount}<span style={{ fontSize: 17, color: "#9AA0C8" }}> / {total} 레슨</span></div>
        <div style={{ marginTop: 12, marginBottom: 6 }}><div style={{ height: 8, background: "rgba(255,255,255,0.15)", borderRadius: 99, overflow: "hidden" }}><div style={{ width: `${pctDone}%`, height: "100%", background: C.accent, borderRadius: 99, transition: "width .4s" }} /></div></div>
        {nextLesson ? (
          <button onClick={() => openLesson(nextLesson.id)} style={{ marginTop: 14, width: "100%", padding: "12px", borderRadius: 11, border: "none", cursor: "pointer", background: C.accent, color: C.white, fontSize: 14.5, fontWeight: 700, fontFamily: FONT }}>이어서 배우기 · {nextLesson.t}</button>
        ) : (
          <div style={{ marginTop: 14, fontSize: 14, color: "#C3C6E8" }}>🎉 모든 레슨을 끝냈다. 복습하거나 노트를 정리해보자.</div>
        )}
      </Panel>

      {CURRICULUM.map((stage) => {
        const sDone = stage.lessons.filter((l) => done.includes(l.id)).length;
        return (
          <Panel key={stage.stage}>
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 15, fontWeight: 720, color: C.ink }}>{stage.stage}</span>
                <span style={{ fontSize: 12, color: C.faint }}>{sDone}/{stage.lessons.length}</span>
              </div>
              <div style={{ fontSize: 13, color: C.soft, marginTop: 2, ...wb }}>{stage.desc}</div>
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              {stage.lessons.map((l) => {
                const d = done.includes(l.id);
                return (
                  <button key={l.id} onClick={() => openLesson(l.id)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 12px", borderRadius: 11, border: `1px solid ${C.border}`, background: C.white, cursor: "pointer", textAlign: "left", fontFamily: FONT, width: "100%" }}>
                    <span style={{ width: 22, height: 22, borderRadius: 99, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: d ? C.good : C.tint2 }}>
                      {d ? <Check size={14} color={C.white} /> : <span style={{ fontSize: 11, fontWeight: 700, color: C.soft }}>{l.id.split("-")[1]}</span>}
                    </span>
                    <span style={{ flex: 1, fontSize: 14.5, fontWeight: 600, color: C.ink, ...wb }}>{l.t}</span>
                    <span style={{ fontSize: 11, color: C.faint, whiteSpace: "nowrap" }}>{l.m}분</span>
                    <ChevronRight size={16} color={C.faint} />
                  </button>
                );
              })}
            </div>
          </Panel>
        );
      })}
    </div>
  );
}

/* ============================================================
   오늘 탭 (뉴스 교재 + 오늘의 개념)
   ============================================================ */
function TodayTab({ news, live, openLesson, done }) {
  // 오늘의 개념: 아직 안 배운 첫 레슨, 없으면 날짜 회전
  const concept = ALL_LESSONS.find((l) => !done.includes(l.id)) || ALL_LESSONS[new Date().getDate() % ALL_LESSONS.length];
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Panel style={{ background: C.accentSoft, border: "none", boxShadow: "none" }}>
        <Label>오늘의 개념</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
          <Lightbulb size={17} color={C.accent} />
          <span style={{ fontSize: 16, fontWeight: 720, color: C.ink }}>{concept.t}</span>
        </div>
        <div style={{ fontSize: 14, color: C.soft, lineHeight: 1.6, ...wb }}>{concept.body[0]}</div>
        <button onClick={() => openLesson(concept.id)} style={{ marginTop: 12, padding: "9px 14px", borderRadius: 10, border: "none", cursor: "pointer", background: C.accent, color: C.white, fontSize: 13.5, fontWeight: 700, fontFamily: FONT }}>레슨 읽기 →</button>
      </Panel>

      <Panel>
        <Label right={<span style={{ fontSize: 11, color: live ? C.good : C.faint }}>{live ? "실시간" : "예시"}</span>}>오늘의 증시 뉴스</Label>
        <div style={{ fontSize: 12.5, color: C.soft, marginBottom: 14, lineHeight: 1.5, ...wb }}>뉴스를 '교재'로 보자. 모르는 단어가 나오면 배우기 탭에서 찾아보면 된다.</div>
        <div style={{ display: "grid", gap: 14 }}>
          {news.length === 0 ? (
            <div style={{ fontSize: 13.5, color: C.faint }}>뉴스를 불러오는 중이거나 아직 없다.</div>
          ) : news.map((n, i) => (
            <div key={i} style={{ paddingBottom: i < news.length - 1 ? 14 : 0, borderBottom: i < news.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ fontSize: 15, fontWeight: 620, color: C.ink, lineHeight: 1.45, ...wb }}>{n.title}</div>
              <div style={{ fontSize: 11.5, color: C.faint, marginTop: 4 }}>{n.source} · {n.time}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ============================================================
   노트 탭 (간단 개인 기록)
   ============================================================ */
function NotesTab({ notes, save }) {
  const [text, setText] = useState("");
  const add = () => { if (!text.trim()) return; save([{ id: Date.now(), text: text.trim(), date: new Date().toLocaleDateString("ko-KR") }, ...notes]); setText(""); };
  const remove = (id) => save(notes.filter((n) => n.id !== id));
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Panel>
        <Label>새 메모</Label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="배운 것, 관심 종목, 떠오른 생각을 자유롭게…" rows={3}
          style={{ width: "100%", border: `1px solid ${C.border}`, borderRadius: 11, padding: 12, fontSize: 14.5, fontFamily: FONT, color: C.ink, resize: "vertical", boxSizing: "border-box", lineHeight: 1.6 }} />
        <button onClick={add} style={{ marginTop: 10, padding: "10px 16px", borderRadius: 10, border: "none", cursor: "pointer", background: C.ink, color: C.white, fontSize: 14, fontWeight: 700, fontFamily: FONT, display: "inline-flex", alignItems: "center", gap: 6 }}><Plus size={16} /> 저장</button>
      </Panel>
      {notes.length === 0 ? (
        <Panel style={{ textAlign: "center", color: C.faint, fontSize: 13.5 }}>아직 메모가 없다. 배운 걸 한 줄씩 적어두면 복습에 좋다.</Panel>
      ) : notes.map((n) => (
        <Panel key={n.id} style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <div style={{ fontSize: 14.5, color: C.ink, lineHeight: 1.6, whiteSpace: "pre-wrap", ...wb }}>{n.text}</div>
            <button onClick={() => remove(n.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.faint, flexShrink: 0, height: "fit-content" }}><Trash2 size={15} /></button>
          </div>
          <div style={{ fontSize: 11.5, color: C.faint, marginTop: 8 }}>{n.date}</div>
        </Panel>
      ))}
    </div>
  );
}

/* ============================================================
   설정
   ============================================================ */
function SettingsView() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Panel style={{ background: C.accentSoft, border: "none", boxShadow: "none" }}>
        <Label><span style={{ color: C.accent }}>앱으로 설치 · 가족 공유</span></Label>
        <div style={{ fontSize: 14, color: C.ink, lineHeight: 1.75, ...wb }}>
          이 링크를 가족에게 보내면 각자 폰에서 자기 진도·노트로 공부할 수 있다(각 기기에 저장, 안 섞임). 설정·로그인·키 전부 불필요.<br />
          · <b>아이폰 사파리</b>: 공유 → "홈 화면에 추가"<br />
          · <b>안드로이드 크롬</b>: 메뉴(⋮) → "앱 설치"
        </div>
      </Panel>
      <Panel>
        <Label>이 앱은?</Label>
        <div style={{ fontSize: 14, color: C.soft, lineHeight: 1.7, ...wb }}>
          증권사 앱이 '거래'를 한다면, 이 앱은 '공부'를 돕는다. 주식 초보가 단계별로 기초를 배우고, 오늘의 뉴스를 교재 삼아 이해를 넓히는 학습 도구다. 실제 매매·자산관리는 증권사 앱에서 하자.
        </div>
      </Panel>
      <div style={{ fontSize: 11, color: C.faint, lineHeight: 1.6, padding: "0 4px", ...wb }}>
        교육·정보 제공 목적이며 투자 권유·자문이 아닙니다. 모든 투자 결정과 책임은 본인에게 있습니다.
      </div>
    </div>
  );
}

/* ============================================================
   루트
   ============================================================ */
const TABS = [
  { id: "learn", label: "배우기", icon: BookOpen },
  { id: "today", label: "오늘", icon: Newspaper },
  { id: "notes", label: "노트", icon: NotebookPen },
];

export default function StockCompass() {
  const [tab, setTab] = useState("learn");
  const [news, setNews] = useState([]);
  const [live, setLive] = useState(false);
  const [openId, setOpenId] = useState(null);
  const { done, toggle, loaded } = useProgress();
  const { notes, save } = useNotes();

  useEffect(() => {
    let alive = true;
    (async () => {
      const d = await loadNews();
      if (!alive || !d) return;
      if (Array.isArray(d.news) && d.news.length) { setNews(d.news); setLive(true); }
    })();
    return () => { alive = false; };
  }, []);

  const go = (id) => { setTab(id); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const openLesson = (id) => setOpenId(id);

  const idx = openId ? ALL_LESSONS.findIndex((l) => l.id === openId) : -1;
  const lesson = idx >= 0 ? ALL_LESSONS[idx] : null;

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: FONT, color: C.ink, WebkitFontSmoothing: "antialiased" }}>
      <header style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", position: "sticky", top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 24, height: 24, borderRadius: 7, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center" }}><GraduationCap size={15} color={C.white} /></div>
          <span style={{ fontSize: 16, fontWeight: 720, letterSpacing: -0.3 }}>주식 첫걸음</span>
          <button onClick={() => go("settings")} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: tab === "settings" ? C.ink : C.faint, padding: 4 }}><Settings size={19} /></button>
        </div>
        {tab !== "settings" && (
          <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 20px 10px" }}>
            <div style={{ display: "flex", gap: 4, background: C.tint, padding: 4, borderRadius: 11 }}>
              {TABS.map((t) => {
                const on = tab === t.id;
                return <button key={t.id} onClick={() => go(t.id)} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 600, fontFamily: FONT, background: on ? C.white : "transparent", color: on ? C.ink : C.soft, boxShadow: on ? "0 1px 2px rgba(0,0,0,0.06)" : "none", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5 }}><t.icon size={15} /> {t.label}</button>;
              })}
            </div>
          </div>
        )}
      </header>

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "16px 20px 44px" }}>
        {tab === "learn" && <LearnTab done={done} openLesson={openLesson} />}
        {tab === "today" && <TodayTab news={news} live={live} openLesson={openLesson} done={done} />}
        {tab === "notes" && <NotesTab notes={notes} save={save} />}
        {tab === "settings" && <SettingsView />}
      </main>

      {lesson && (
        <LessonView
          lesson={lesson}
          isDone={done.includes(lesson.id)}
          onToggle={toggle}
          onClose={() => setOpenId(null)}
          onPrev={idx > 0 ? () => setOpenId(ALL_LESSONS[idx - 1].id) : null}
          onNext={idx < ALL_LESSONS.length - 1 ? () => setOpenId(ALL_LESSONS[idx + 1].id) : null}
        />
      )}
    </div>
  );
}
