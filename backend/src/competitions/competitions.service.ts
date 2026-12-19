import { Injectable, Logger } from "@nestjs/common";

export type CompetitionDifficulty = "入门" | "中等" | "进阶";

export interface CompetitionItem {
  id: string;
  name: string;
  platform: string;
  category: string;
  difficulty: CompetitionDifficulty;
  deadline: string;
  deadlineDate: string;
  url: string;
  note: string;
}

export interface CompetitionResponse {
  updatedAt: string | null;
  competitions: CompetitionItem[];
}

interface CacheEntry {
  expiresAt: number;
  value: CompetitionResponse;
}

const CACHE_TTL_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 12_000;
const KAGGLE_LIST_URL =
  "https://www.kaggle.com/api/i/competitions.CompetitionService/ListCompetitions";
const TIANCHI_LIST_URL =
  "https://tianchi.aliyun.com/v3/proxy/competition/api/race/page?visualTab=&raceName=&pageNum=1&isActive=1";

function formatDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function toDate(value: unknown): Date | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const result = new Date(value);
  return Number.isNaN(result.getTime()) ? null : result;
}

function plainText(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text || fallback;
}

function difficultyFor(category: string, name = ""): CompetitionDifficulty {
  const text = `${category} ${name}`.toLocaleLowerCase();
  if (/(入门|daily|getting.?started|beginner|practice)/i.test(text)) return "入门";
  if (/(llm|nlp|agent|强化|research|研究|大模型|智能体)/i.test(text)) return "进阶";
  return "中等";
}

function categoryForKaggle(categories: unknown): string {
  if (!Array.isArray(categories)) return "机器学习";
  const names = categories
    .map((item) => {
      if (!item || typeof item !== "object") return "";
      const value = item as { displayName?: unknown; name?: unknown };
      return typeof value.displayName === "string"
        ? value.displayName
        : typeof value.name === "string"
          ? value.name
          : "";
    })
    .filter(Boolean)
    .slice(0, 2);
  return names.join(" / ") || "机器学习";
}

@Injectable()
export class CompetitionsService {
  private readonly logger = new Logger(CompetitionsService.name);
  private cache: CacheEntry | null = null;
  private refreshing: Promise<CompetitionResponse> | null = null;

  async list(): Promise<CompetitionResponse> {
    if (this.cache && this.cache.expiresAt > Date.now()) return this.cache.value;
    if (this.refreshing) return this.refreshing;

    this.refreshing = this.refresh().finally(() => {
      this.refreshing = null;
    });

    try {
      return await this.refreshing;
    } catch (error) {
      this.logger.warn(`竞赛平台同步失败：${String(error)}`);
      if (this.cache) return this.cache.value;
      return { updatedAt: null, competitions: [] };
    }
  }

  private async refresh(): Promise<CompetitionResponse> {
    const now = new Date();
    const [kaggle, tianchi] = await Promise.allSettled([
      this.fetchKaggle(now),
      this.fetchTianchi(now),
    ]);
    const competitions = [
      ...(kaggle.status === "fulfilled" ? kaggle.value : []),
      ...(tianchi.status === "fulfilled" ? tianchi.value : []),
    ].sort((a, b) => a.deadlineDate.localeCompare(b.deadlineDate));

    if (competitions.length === 0) {
      throw new Error("没有从竞赛平台取得开放赛题");
    }

    const value = { updatedAt: new Date().toISOString(), competitions };
    this.cache = { expiresAt: Date.now() + CACHE_TTL_MS, value };
    return value;
  }

  private async fetchJson(url: string, init?: RequestInit): Promise<unknown> {
    const response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: {
        accept: "application/json",
        "user-agent": "DSA-Association-Competition-Index/1.0",
        ...init?.headers,
      },
    });
    if (!response.ok) throw new Error(`${url} 返回 ${response.status}`);
    return response.json();
  }

  private async fetchKaggle(now: Date): Promise<CompetitionItem[]> {
    const payload = await this.fetchJson(KAGGLE_LIST_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pageSize: 1000 }),
    });
    const rows =
      payload && typeof payload === "object" && Array.isArray((payload as { competitions?: unknown }).competitions)
        ? (payload as { competitions: unknown[] }).competitions
        : [];

    return rows
      .map((row): CompetitionItem | null => {
        if (!row || typeof row !== "object") return null;
        const item = row as {
          id?: unknown;
          competitionName?: unknown;
          title?: unknown;
          briefDescription?: unknown;
          deadline?: unknown;
          categories?: unknown;
          launched?: unknown;
        };
        const deadline = toDate(item.deadline);
        if (!deadline || deadline <= now || item.launched === false) return null;
        const category = categoryForKaggle(item.categories);
        const name = plainText(item.title, "Kaggle 公开赛");
        const slug = typeof item.competitionName === "string" ? item.competitionName : "";
        if (!slug) return null;
        return {
          id: `kaggle-${String(item.id ?? slug)}`,
          name,
          platform: "Kaggle",
          category,
          difficulty: difficultyFor(category, name),
          deadline: formatDate(deadline),
          deadlineDate: deadline.toISOString(),
          url: `https://www.kaggle.com/competitions/${encodeURIComponent(slug)}`,
          note: plainText(item.briefDescription, "打开 Kaggle 查看赛题、数据集和提交规则。"),
        };
      })
      .filter((item): item is CompetitionItem => item !== null)
      .sort((a, b) => a.deadlineDate.localeCompare(b.deadlineDate))
      .slice(0, 12);
  }

  private async fetchTianchi(now: Date): Promise<CompetitionItem[]> {
    const payload = await this.fetchJson(TIANCHI_LIST_URL);
    const objectPayload = payload && typeof payload === "object"
      ? (payload as { data?: unknown })
      : {};
    const data =
      objectPayload.data && typeof objectPayload.data === "object"
        ? (objectPayload.data as { list?: unknown[] })
        : { list: [] };
    const rows = Array.isArray(data.list) ? data.list : [];
    const categories: Record<number, string> = {
      1: "AI 大模型",
      2: "数据算法",
      3: "工程开发",
      4: "日常学习",
    };

    return rows
      .map((row): CompetitionItem | null => {
        if (!row || typeof row !== "object") return null;
        const item = row as {
          raceId?: unknown;
          name?: unknown;
          introduction?: unknown;
          raceEndTime?: unknown;
          signupEndTime?: unknown;
          raceListStatus?: unknown;
          visualTab?: unknown;
        };
        const end = toDate(item.raceEndTime);
        const signupEnd = toDate(item.signupEndTime) ?? end;
        if (!end || end <= now || !signupEnd || signupEnd <= now) return null;
        if (item.raceListStatus === 2 || item.raceListStatus === 3) return null;
        const name = plainText(item.name, "天池开放赛题");
        const category = categories[Number(item.visualTab)] ?? "天池竞赛";
        const id = typeof item.raceId === "number" || typeof item.raceId === "string" ? item.raceId : name;
        return {
          id: `tianchi-${String(id)}`,
          name,
          platform: "阿里云天池",
          category,
          difficulty: difficultyFor(category, name),
          deadline: formatDate(signupEnd),
          deadlineDate: signupEnd.toISOString(),
          url: `https://tianchi.aliyun.com/competition/entrance/${encodeURIComponent(String(id))}`,
          note: plainText(item.introduction, "打开天池查看赛题说明、数据和提交方式。"),
        };
      })
      .filter((item): item is CompetitionItem => item !== null)
      .sort((a, b) => a.deadlineDate.localeCompare(b.deadlineDate));
  }
}
