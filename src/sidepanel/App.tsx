import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SettingsTab } from './components/SettingsTab';
import { AnalyzeTab } from './components/AnalyzeTab';
import { Settings, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('analyze');

  return (
    <div className="w-full h-screen bg-background">
      <div className="flex flex-col h-full">
        {/* 头部 */}
        <div className="border-b border-border bg-card p-4">
          <h1 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Twitter AI 助手
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            智能分析推文，生成多语言评论
          </p>
        </div>

        {/* 标签页 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="w-full rounded-none border-b border-border bg-muted/50">
            <TabsTrigger value="analyze" className="flex-1 gap-2">
              <Sparkles className="w-4 h-4" />
              分析推文
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex-1 gap-2">
              <Settings className="w-4 h-4" />
              设置
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-auto">
            <TabsContent value="analyze" className="m-0 h-full">
              <AnalyzeTab />
            </TabsContent>
            <TabsContent value="settings" className="m-0 h-full">
              <SettingsTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
