// Twitter page content script
import { MessagePayload, TweetData } from "../shared/types";

const TWEET_SELECTOR = "article[data-testid=\"tweet\"]";
const AI_BUTTON_ATTR = "data-enter-tweet-ai-button";

// Simple language detection
function detectLanguage(text: string): string {
  const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;
  const chineseRegex = /[\u4E00-\u9FFF]/;
  const koreanRegex = /[\uAC00-\uD7AF]/;

  if (japaneseRegex.test(text)) return "日语";
  if (chineseRegex.test(text)) return "中文";
  if (koreanRegex.test(text)) return "韩语";
  return "英语";
}

// Parse numbers like 1.2K, 3M
function parseMetric(text: string): number {
  if (!text) return 0;
  const cleaned = text.replace(/,/g, "").toLowerCase();
  if (cleaned.includes("k")) {
    return Math.round(parseFloat(cleaned) * 1000);
  }
  if (cleaned.includes("m")) {
    return Math.round(parseFloat(cleaned) * 1000000);
  }
  return parseInt(cleaned) || 0;
}

function getFirstTweetArticle(): Element | null {
  return document.querySelector(TWEET_SELECTOR) || document.querySelector("article");
}

// Capture a tweet from a specific article
function captureTweetFromArticle(article: Element): TweetData | null {
  try {
    const tweetTextElement = article.querySelector("[data-testid=\"tweetText\"]");
    const content = tweetTextElement?.textContent || "";

    if (!content) {
      throw new Error("无法提取推文内容");
    }

    const userLink = article.querySelector("a[role=\"link\"][href*=\"/\"]");
    const username = userLink?.getAttribute("href")?.replace("/", "") || "unknown";

    const displayNameElement = article.querySelector("[data-testid=\"User-Name\"] span");
    const displayName = displayNameElement?.textContent || username;

    const avatarElement = article.querySelector(
      "img[alt][src*=\"profile\"]",
    ) as HTMLImageElement;
    const avatar = avatarElement?.src || "";

    const likeButton = article.querySelector("[data-testid=\"like\"]");
    const retweetButton = article.querySelector("[data-testid=\"retweet\"]");
    const replyButton = article.querySelector("[data-testid=\"reply\"]");

    const likes = parseMetric(likeButton?.getAttribute("aria-label") || "0");
    const retweets = parseMetric(retweetButton?.getAttribute("aria-label") || "0");
    const replies = parseMetric(replyButton?.getAttribute("aria-label") || "0");

    const timeElement = article.querySelector("time");
    const timestamp =
      timeElement?.getAttribute("datetime") || new Date().toISOString();

    const tweetLink = article.querySelector("a[href*=\"/status/\"]");
    const url = tweetLink
      ? `https://twitter.com${tweetLink.getAttribute("href")}`
      : window.location.href;

    const id = url.match(/status\/(\d+)/)?.[1] || Date.now().toString();

    const mediaElements = article.querySelectorAll("img[src*=\"media\"]");
    const media = Array.from(mediaElements).map(
      (img) => (img as HTMLImageElement).src,
    );

    const language = detectLanguage(content);

    const tweetData: TweetData = {
      id,
      author: {
        username,
        displayName,
        avatar,
      },
      content,
      language,
      metrics: {
        likes,
        retweets,
        replies,
      },
      media: media.length > 0 ? media : undefined,
      timestamp,
      url,
    };

    return tweetData;
  } catch (error) {
    console.error("Failed to capture tweet:", error);
    return null;
  }
}

// Capture the first visible tweet for the sidepanel flow
function captureTweet(): TweetData | null {
  const article = getFirstTweetArticle();
  if (!article) {
    console.error("No tweet article found");
    return null;
  }
  return captureTweetFromArticle(article);
}

function createAnalyzeButton(): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "AI 分析";
  button.style.cssText = [
    "border: 1px solid #1d9bf0",
    "border-radius: 999px",
    "padding: 2px 6px",
    "font-size: 11px",
    "line-height: 14px",
    "background: rgba(29,155,240,0.08)",
    "color: #1d9bf0",
    "cursor: pointer",
    "white-space: nowrap",
  ].join(";");
  button.setAttribute("aria-label", "Analyze tweet with AI");
  return button;
}

function setButtonStatus(button: HTMLButtonElement, text: string, disabled = false) {
  button.textContent = text;
  button.disabled = disabled;
  button.style.opacity = disabled ? "0.6" : "1";
}

async function sendTweetToSidePanel(
  article: Element,
  button: HTMLButtonElement,
) {
  const tweet = captureTweetFromArticle(article);
  if (!tweet) {
    setButtonStatus(button, "抓取失败", false);
    setTimeout(() => setButtonStatus(button, "AI 分析", false), 1500);
    return;
  }

  setButtonStatus(button, "发送中...", true);
  try {
    await chrome.runtime.sendMessage({
      type: "OPEN_SIDEPANEL",
      data: tweet,
    });
    setButtonStatus(button, "已发送", false);
    setTimeout(() => setButtonStatus(button, "AI 分析", false), 1500);
  } catch (error) {
    console.error("Failed to open sidepanel:", error);
    setButtonStatus(button, "发送失败", false);
    setTimeout(() => setButtonStatus(button, "AI 分析", false), 1500);
  }
}

function enhanceTweetArticle(article: HTMLElement) {
  if (article.hasAttribute(AI_BUTTON_ATTR)) {
    return;
  }
  article.setAttribute(AI_BUTTON_ATTR, "true");

  const button = createAnalyzeButton();
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    sendTweetToSidePanel(article, button);
  });

  const container = document.createElement("div");
  container.style.cssText = [
    "display: flex",
    "align-items: center",
    "margin-left: 6px",
  ].join(";");
  container.appendChild(button);

  const actionBar = article.querySelector("div[role=\"group\"]");
  const shareButton = actionBar?.querySelector(
    "[data-testid=\"share\"], [data-testid=\"shareTweet\"]",
  );
  const insertAfter = shareButton?.parentElement ?? shareButton;

  if (actionBar && insertAfter?.parentElement) {
    insertAfter.parentElement.insertBefore(container, insertAfter.nextSibling);
  } else if (actionBar) {
    actionBar.appendChild(container);
  } else {
    article.appendChild(container);
  }
}

function enhanceTweets(root: ParentNode) {
  const articles = Array.from(root.querySelectorAll<HTMLElement>(TWEET_SELECTOR));
  articles.forEach(enhanceTweetArticle);
}

function setupTweetObserver() {
  enhanceTweets(document);

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches(TWEET_SELECTOR)) {
          enhanceTweetArticle(node);
        } else {
          enhanceTweets(node);
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupTweetObserver);
} else {
  setupTweetObserver();
}

// Listen for requests from the sidepanel
chrome.runtime.onMessage.addListener((message: MessagePayload, sender, sendResponse) => {
  if (message.type === "CAPTURE_TWEET") {
    const tweet = captureTweet();
    if (tweet) {
      sendResponse({ success: true, data: tweet });
    } else {
      sendResponse({ success: false, error: "抓取推文失败" });
    }
  }
  return true;
});

console.log("Twitter AI Assistant content script loaded");
