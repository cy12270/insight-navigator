import { NextResponse } from "next/server";

const MAX_READABLE_LENGTH = 200_000;
const READABLE_SELECTORS = [
  "article",
  "main",
  "section",
  "div[class*=content]",
  "div[id*=content]",
  "div[class*=main]",
  "div[id*=main]",
  "div[class*=article]",
  "div[id*=article]",
];

const sanitizeText = (text?: string | null) => text?.replace(/\s+/g, " ").trim() ?? "";

const extractReadableText = (html: string) => {
  let content = "";

  if (typeof DOMParser !== "undefined") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,noscript,header,footer,nav,form,aside").forEach((el) => el.remove());

    for (const selector of READABLE_SELECTORS) {
      const section = doc.querySelector(selector);
      const text = sanitizeText(section?.textContent ?? null);
      if (text.length > 200) {
        content = text;
        break;
      }
    }

    if (!content) {
      content = Array.from(doc.querySelectorAll("p, h1, h2, h3, h4, h5, li"))
        .map((el) => sanitizeText(el.textContent))
        .filter(Boolean)
        .join("\n\n");
    }
  }

  if (!content) {
    content = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  if (content.length > MAX_READABLE_LENGTH) {
    content = `${content.slice(0, MAX_READABLE_LENGTH)}...`;
  }

  return content;
};

const extractTitle = (url: string, html: string) => {
  if (typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const title = doc.querySelector("title")?.textContent?.trim();
    if (title) return title;
  }

  try {
    const parsed = new URL(url);
    return `${parsed.host}${parsed.pathname === "/" ? "" : parsed.pathname}`;
  } catch {
    return url;
  }
};

export async function POST(request: Request) {
  const body = await request.json();
  const url = String(body?.url ?? "").trim();

  if (!url) {
    return NextResponse.json({ error: "URL is required." }, { status: 400 });
  }

  let normalizedUrl;

  try {
    normalizedUrl = new URL(url).toString();
  } catch {
    return NextResponse.json({ error: "Invalid URL." }, { status: 400 });
  }

  const response = await fetch(normalizedUrl, {
    headers: { "User-Agent": "Insight Navigator / 1.0" },
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: `Failed to fetch URL (${response.status}).` },
      { status: 502 }
    );
  }

  const html = await response.text();
  const content = extractReadableText(html);

  if (!content || content.length < 20) {
    return NextResponse.json(
      { error: "No readable content could be extracted from this page." },
      { status: 422 }
    );
  }

  const title = extractTitle(normalizedUrl, html);
  return NextResponse.json({ title, content, sourceUrl: normalizedUrl });
}
