// Chrome Storage API 封装
import { AIConfig, DEFAULT_CONFIG } from './types';

const STORAGE_KEYS = {
  AI_CONFIG: 'ai_config',
};

export const storage = {
  // 获取 AI 配置
  async getAIConfig(): Promise<AIConfig> {
    try {
      const result = await chrome.storage.sync.get(STORAGE_KEYS.AI_CONFIG);
      return result[STORAGE_KEYS.AI_CONFIG] || DEFAULT_CONFIG;
    } catch (error) {
      console.error('Failed to get AI config:', error);
      return DEFAULT_CONFIG;
    }
  },

  // 保存 AI 配置
  async setAIConfig(config: AIConfig): Promise<void> {
    try {
      await chrome.storage.sync.set({ [STORAGE_KEYS.AI_CONFIG]: config });
    } catch (error) {
      console.error('Failed to save AI config:', error);
      throw error;
    }
  },

  // 验证配置是否完整
  validateConfig(config: AIConfig): { valid: boolean; error?: string } {
    if (!config.apiKey.trim()) {
      return { valid: false, error: 'API Key 不能为空' };
    }
    if (!config.baseUrl.trim()) {
      return { valid: false, error: 'Base URL 不能为空' };
    }
    if (!config.model.trim()) {
      return { valid: false, error: 'Model 不能为空' };
    }
    return { valid: true };
  },
};
