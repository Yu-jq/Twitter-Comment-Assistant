import { TweetData } from '@/shared/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, Repeat2, MessageCircle, ExternalLink } from 'lucide-react';

interface TweetPreviewProps {
  tweet: TweetData;
}

export function TweetPreview({ tweet }: TweetPreviewProps) {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Avatar>
              <AvatarImage src={tweet.author.avatar} alt={tweet.author.displayName} />
              <AvatarFallback>{tweet.author.displayName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{tweet.author.displayName}</p>
              <p className="text-xs text-muted-foreground truncate">@{tweet.author.username}</p>
            </div>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {tweet.language}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* 推文内容 */}
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {tweet.content}
        </p>

        {/* 媒体预览 */}
        {tweet.media && tweet.media.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {tweet.media.slice(0, 4).map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`Media ${index + 1}`}
                className="rounded border border-border object-cover aspect-video"
              />
            ))}
          </div>
        )}

        {/* 互动数据 */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
          <div className="flex items-center gap-1">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{formatNumber(tweet.metrics.replies)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Repeat2 className="w-3.5 h-3.5" />
            <span>{formatNumber(tweet.metrics.retweets)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="w-3.5 h-3.5" />
            <span>{formatNumber(tweet.metrics.likes)}</span>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <span>{formatDate(tweet.timestamp)}</span>
          </div>
        </div>

        {/* 推文链接 */}
        <a
          href={tweet.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-primary hover:underline"
        >
          <ExternalLink className="w-3 h-3" />
          在 Twitter 查看
        </a>
      </CardContent>
    </Card>
  );
}
