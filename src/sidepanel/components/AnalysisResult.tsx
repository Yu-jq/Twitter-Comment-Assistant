import { AnalysisResult, TweetData } from '@/shared/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Copy, Lightbulb, Languages, MessageSquare, Image, Check } from 'lucide-react';
import { useState } from 'react';

interface AnalysisResultProps {
  result: AnalysisResult;
  tweet: TweetData;
}

export function AnalysisResult({ result, tweet }: AnalysisResultProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const copyToClipboard = async (text: string, index?: number) => {
    try {
      await navigator.clipboard.writeText(text);
      if (index !== undefined) {
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      } else {
        setCopiedPrompt(true);
        setTimeout(() => setCopiedPrompt(false), 2000);
      }
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const getScoreColor = (score: number): string => {
    if (score >= 8) return 'bg-green-500';
    if (score >= 6) return 'bg-yellow-500';
    if (score >= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 8) return '极力推荐';
    if (score >= 6) return '推荐评论';
    if (score >= 4) return '可以尝试';
    return '不建议评论';
  };

  return (
    <div className="space-y-4">
      {/* 爆款评分 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            爆款潜力评分
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-4 border-muted flex items-center justify-center">
                <span className="text-2xl font-bold">{result.score}</span>
              </div>
              <div className={`absolute inset-0 rounded-full ${getScoreColor(result.score)} opacity-20`} />
            </div>
            <div className="flex-1 space-y-1">
              <Badge variant={result.score >= 6 ? 'default' : 'secondary'}>
                {getScoreLabel(result.score)}
              </Badge>
              <p className="text-sm text-muted-foreground">{result.reason}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 中文翻译 */}
      {result.translation && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Languages className="w-4 h-4" />
              中文翻译
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{result.translation}</p>
          </CardContent>
        </Card>
      )}

      {/* 推荐评论 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            推荐评论（{tweet.language}）
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {result.comments.map((comment, index) => (
            <div key={index}>
              {index > 0 && <Separator className="my-3" />}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm leading-relaxed flex-1">{comment}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(comment, index)}
                    className="shrink-0"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 生图提示词 */}
      {result.imagePrompt && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Image className="w-4 h-4" />
              AI 绘图提示词
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed font-mono bg-muted p-3 rounded">
              {result.imagePrompt}
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => copyToClipboard(result.imagePrompt!)}
              className="w-full"
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-green-500" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  复制提示词
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
