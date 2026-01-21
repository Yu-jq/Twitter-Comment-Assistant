import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { storage } from '@/shared/storage';
import { AIConfig, DEFAULT_CONFIG } from '@/shared/types';
import { Save, CheckCircle2, AlertCircle } from 'lucide-react';

export function SettingsTab() {
  const [config, setConfig] = useState<AIConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const savedConfig = await storage.getAIConfig();
      setConfig(savedConfig);
    } catch (error) {
      console.error('Failed to load config:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);

    try {
      // 验证配置
      const validation = storage.validateConfig(config);
      if (!validation.valid) {
        setMessage({ type: 'error', text: validation.error || '配置验证失败' });
        return;
      }

      // 保存配置
      await storage.setAIConfig(config);
      setMessage({ type: 'success', text: '配置保存成功！' });

      // 3秒后清除提示
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: '保存失败，请重试' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setMessage(null);
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <p className="text-muted-foreground">加载中...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* API Key */}
      <div className="space-y-2">
        <Label htmlFor="apiKey">API Key *</Label>
        <Input
          id="apiKey"
          type="password"
          placeholder="sk-..."
          value={config.apiKey}
          onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          OpenAI / Claude / 其他兼容 API 的密钥
        </p>
      </div>

      {/* Base URL */}
      <div className="space-y-2">
        <Label htmlFor="baseUrl">Base URL *</Label>
        <Input
          id="baseUrl"
          type="url"
          placeholder="https://api.openai.com/v1"
          value={config.baseUrl}
          onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          API 端点地址，支持自定义代理
        </p>
      </div>

      {/* Model */}
      <div className="space-y-2">
        <Label htmlFor="model">Model *</Label>
        <Input
          id="model"
          placeholder="gpt-4"
          value={config.model}
          onChange={(e) => setConfig({ ...config, model: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          模型名称，如: gpt-4, gpt-3.5-turbo, claude-3-opus
        </p>
      </div>

      {/* 系统提示词 */}
      <div className="space-y-2">
        <Label htmlFor="systemPrompt">系统提示词</Label>
        <Textarea
          id="systemPrompt"
          rows={12}
          className="font-mono text-sm"
          value={config.systemPrompt}
          onChange={(e) => setConfig({ ...config, systemPrompt: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          自定义 AI 分析行为和输出格式
        </p>
      </div>

      {/* 消息提示 */}
      {message && (
        <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
          {message.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-3">
        <Button onClick={handleSave} disabled={saving} className="flex-1">
          <Save className="w-4 h-4 mr-2" />
          {saving ? '保存中...' : '保存配置'}
        </Button>
        <Button variant="outline" onClick={handleReset}>
          重置
        </Button>
      </div>
    </div>
  );
}
