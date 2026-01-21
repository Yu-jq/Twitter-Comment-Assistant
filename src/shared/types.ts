// Chrome 扩展共享类型定义

export interface AIConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  systemPrompt: string;
}

export interface TweetData {
  id: string;
  author: {
    username: string;
    displayName: string;
    avatar: string;
  };
  content: string;
  language: string;
  metrics: {
    likes: number;
    retweets: number;
    replies: number;
  };
  media?: string[];
  timestamp: string;
  url: string;
}

export interface AnalysisResult {
  translation: string;
  score: number;
  reason: string;
  comments: string[];
  imagePrompt?: string;
}

export interface MessagePayload {
  type:
    | "CAPTURE_TWEET"
    | "ANALYZE_TWEET"
    | "OPEN_SIDEPANEL"
    | "TWEET_CAPTURED"
    | "ANALYSIS_COMPLETE"
    | "ERROR";
  data?: TweetData | AnalysisResult | unknown;
  error?: string;
}

export const DEFAULT_CONFIG: AIConfig = {
  apiKey: '',
  baseUrl: 'https://api.openai.com/v1',
  model: 'gpt-4',
  systemPrompt: `你是 Twitter/X 推文分析专家，帮助用户评估推文爆款潜力。

请分析以下推文并输出 JSON 格式结果：

{
  "translation": "推文的中文翻译",
  "score": 8,
  "reason": "评分理由（简述为什么值得或不值得评论，考虑话题热度、互动潜力、内容质量等）",
  "comments": [
    "推荐评论1（用推文原语言，要有价值、有趣或能引发讨论）",
    "推荐评论2",
    "推荐评论3"
  ],
  "imagePrompt": "如果适合配图回复，生成英文 AI 绘图提示词；否则为空字符串"
}

注意：
1. 评分范围 1-10，越高表示越值得评论
2. 评论要自然、有个性，避免模板化
3. 保持推文原语言生成评论`,
};
