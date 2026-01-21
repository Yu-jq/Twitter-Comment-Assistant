// AI API 调用服务
import { AIConfig, TweetData, AnalysisResult } from './types';

export class AIService {
  private config: AIConfig;

  constructor(config: AIConfig) {
    this.config = config;
  }

  // 调用 AI API 分析推文
  async analyzeTweet(tweet: TweetData): Promise<AnalysisResult> {
    const prompt = this.buildPrompt(tweet);
    
    try {
      const response = await fetch(`${this.config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            {
              role: 'system',
              content: this.config.systemPrompt,
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          response_format: { type: 'json_object' },
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`API 请求失败: ${response.status} - ${error}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;

      if (!content) {
        throw new Error('AI 返回内容为空');
      }

      // 解析 JSON 响应
      const result = JSON.parse(content) as AnalysisResult;
      
      // 验证结果格式
      if (!result.translation || typeof result.score !== 'number' || !result.comments) {
        throw new Error('AI 返回格式不正确');
      }

      return result;
    } catch (error) {
      console.error('AI analysis failed:', error);
      throw error;
    }
  }

  // 构建分析提示词
  private buildPrompt(tweet: TweetData): string {
    return `请分析以下推文：

推文内容：
"""
${tweet.content}
"""

作者：@${tweet.author.username} (${tweet.author.displayName})
互动数据：${tweet.metrics.likes} 点赞，${tweet.metrics.retweets} 转发，${tweet.metrics.replies} 评论
语言：${tweet.language}
发布时间：${tweet.timestamp}

请根据系统提示词的格式输出 JSON 分析结果。`;
  }
}
