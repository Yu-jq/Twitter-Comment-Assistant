// Background service worker
import { AIService } from "../shared/ai-service";
import { storage } from "../shared/storage";
import { MessagePayload, TweetData } from "../shared/types";

const PANEL_TWEET_KEY = "panel_pending_tweet";

chrome.action.onClicked.addListener((tab) => {
  if (tab.id) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

chrome.runtime.onMessage.addListener((message: MessagePayload, sender, sendResponse) => {
  if (message.type === "ANALYZE_TWEET") {
    handleAnalyzeTweet(message.data)
      .then((result) => sendResponse({ success: true, data: result }))
      .catch((error) => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (message.type === "OPEN_SIDEPANEL") {
    const tweet = message.data as TweetData | undefined;
    if (tweet) {
      chrome.storage.local.set({ [PANEL_TWEET_KEY]: tweet }, () => {
        if (chrome.runtime.lastError) {
          console.error("Failed to store pending tweet:", chrome.runtime.lastError);
        }
      });
    }
    if (sender.tab?.id) {
      chrome.sidePanel.open({ tabId: sender.tab.id });
    }
    sendResponse({ success: true });
    return true;
  }

  return false;
});

async function handleAnalyzeTweet(tweetData: TweetData) {
  try {
    const config = await storage.getAIConfig();

    const validation = storage.validateConfig(config);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const aiService = new AIService(config);
    const result = await aiService.analyzeTweet(tweetData);

    return result;
  } catch (error) {
    console.error("Analysis failed in background:", error);
    throw error;
  }
}

console.log("Twitter AI Assistant background script loaded");
