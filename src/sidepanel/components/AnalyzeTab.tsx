import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { TweetPreview } from "./TweetPreview";
import { AnalysisResult as AnalysisResultComponent } from "./AnalysisResult";
import { TweetData, AnalysisResult } from "@/shared/types";
import { Download, Sparkles, AlertCircle } from "lucide-react";

const PANEL_TWEET_KEY = "panel_pending_tweet";

export function AnalyzeTab() {
  const [tweet, setTweet] = useState<TweetData | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeTweetData = async (tweetToAnalyze: TweetData) => {
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await chrome.runtime.sendMessage({
        type: "ANALYZE_TWEET",
        data: tweetToAnalyze,
      });

      if (response.success) {
        setAnalysis(response.data);
      } else {
        throw new Error(response.error || "分析失败");
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      setError(error instanceof Error ? error.message : "AI 分析失败，请检查配置");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isActive = true;

    const analyzeFromStorage = async (pending?: TweetData) => {
      if (!pending || !isActive) return;
      setTweet(pending);
      setAnalysis(null);
      setError(null);
      await analyzeTweetData(pending);
      try {
        await chrome.storage.local.remove(PANEL_TWEET_KEY);
      } catch (error) {
        console.warn("Failed to clear pending tweet:", error);
      }
    };

    const loadPending = async () => {
      try {
        const result = await chrome.storage.local.get(PANEL_TWEET_KEY);
        await analyzeFromStorage(result[PANEL_TWEET_KEY] as TweetData);
      } catch (error) {
        console.warn("Failed to load pending tweet:", error);
      }
    };

    loadPending();

    const handleStorageChange = (
      changes: Record<string, chrome.storage.StorageChange>,
      area: string,
    ) => {
      if (area !== "local") return;
      const change = changes[PANEL_TWEET_KEY];
      if (change?.newValue) {
        analyzeFromStorage(change.newValue as TweetData);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      isActive = false;
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  const handleCapture = async () => {
    setCapturing(true);
    setError(null);
    setTweet(null);
    setAnalysis(null);

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      if (!tab.id) {
        throw new Error("无法获取当前标签页");
      }

      if (!tab.url?.includes("twitter.com") && !tab.url?.includes("x.com")) {
        throw new Error("请先打开 Twitter/X 页面");
      }

      const response = await chrome.tabs.sendMessage(tab.id, { type: "CAPTURE_TWEET" });

      if (response.success) {
        setTweet(response.data);
      } else {
        throw new Error(response.error || "抓取失败");
      }
    } catch (error) {
      console.error("Capture failed:", error);
      setError(error instanceof Error ? error.message : "抓取推文失败，请重试");
    } finally {
      setCapturing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!tweet) return;
    await analyzeTweetData(tweet);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-3">
        <Button
          onClick={handleCapture}
          disabled={capturing}
          className="w-full"
          size="lg"
        >
          <Download className="w-4 h-4 mr-2" />
          {capturing ? "抓取中..." : "抓取当前推文"}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          在 Twitter/X 页面浏览推文，点击按钮抓取当前推文内容
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {tweet && (
        <div className="space-y-4">
          <TweetPreview tweet={tweet} />

          {!analysis && (
            <Button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {loading ? "AI 分析中..." : "开始 AI 分析"}
            </Button>
          )}
        </div>
      )}

      {analysis && <AnalysisResultComponent result={analysis} tweet={tweet!} />}
    </div>
  );
}
