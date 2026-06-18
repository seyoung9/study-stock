// scripts/fetch-data.mjs
// 공부앱용: 한국어 증시 뉴스만 수집 (무료·API 키 없음).
// Google 뉴스 RSS(한국어) → public/data.json. 서버(Actions) 실행이라 CORS 없음.
// 실패해도 죽지 않고 빈 목록이라도 쓴다.

import { writeFileSync, mkdirSync } from "node:fs";
const UA = "Mozilla/5.0 (compatible; StudyBot/1.0)";

function decode(s = "") {
  return s.replace(/<!\[CDATA\[(.*?)\]\]>/gs, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/<[^>]+>/g, "").trim();
}
function pick(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return m ? decode(m[1]) : "";
}
function relTime(pub) {
  const h = Math.round((Date.now() - new Date(pub).getTime()) / 36e5);
  if (h < 1) return "방금 전";
  if (h < 24) return `${h}시간 전`;
  return `${Math.round(h / 24)}일 전`;
}

async function getNews(limit = 8) {
  // 신뢰할 수 있는 주요 경제·종합 언론사만 통과 (출처명에 이 단어가 포함되면 허용)
  const TRUSTED = [
    "연합뉴스", "연합인포맥스", "한국경제", "매일경제", "서울경제", "이데일리",
    "파이낸셜뉴스", "머니투데이", "한겨레", "경향신문", "조선일보", "중앙일보",
    "동아일보", "KBS", "MBC", "SBS", "YTN", "뉴스1", "뉴시스", "조선비즈", "아시아경제",
  ];
  const isTrusted = (src) => TRUSTED.some((t) => src.includes(t));
  try {
    const q = encodeURIComponent("증시 OR 주식 OR 코스피 OR 금리 OR 환율");
    const url = `https://news.google.com/rss/search?q=${q}&hl=ko&gl=KR&ceid=KR:ko`;
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const xml = await r.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
    const cutoff = Date.now() - 24 * 36e5;
    const trusted = [], rest = [];
    for (const b of items) {
      const rawTitle = pick(b, "title");
      const pub = pick(b, "pubDate");
      const source = pick(b, "source") || "뉴스";
      if (!rawTitle || !pub) continue;
      if (new Date(pub).getTime() < cutoff) continue;   // 24시간 이내만
      const title = rawTitle.replace(new RegExp(`\\s*-\\s*${source}$`), "").trim();
      (isTrusted(source) ? trusted : rest).push({ title, source, time: relTime(pub) });
    }
    // 신뢰 언론사 우선, 부족하면 최신 기사로 채움
    return [...trusted, ...rest].slice(0, limit);
  } catch (e) {
    console.warn("[news] 실패:", e.message);
    return [];
  }
}

async function main() {
  const news = await getNews();
  const data = { updatedAt: new Date().toISOString(), news };
  mkdirSync("public", { recursive: true });
  writeFileSync("public/data.json", JSON.stringify(data, null, 2));
  console.log(`data.json 완료: 뉴스 ${news.length}건`);
}
main();
