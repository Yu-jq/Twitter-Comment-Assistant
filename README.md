# Twitter AI 助手 Chrome 扩展

这是一个帮助你分析 Twitter/X 推文爆款潜力并自动生成多语言评论的 Chrome 浏览器扩展插件。

## 功能特点

- ✨ **一键抓取推文** - 自动提取推文内容、作者信息、互动数据
- 🤖 **AI 智能分析** - 评估推文爆款潜力（1-10分评分）
- 🌐 **自动翻译** - 推文内容自动翻译成中文
- 💬 **多语言评论** - 生成原语言的高质量评论建议（3-5条）
- 🎨 **配图提示词** - 可选生成 AI 绘图提示词
- ⚙️ **灵活配置** - 支持自定义 AI API、模型、系统提示词

## 安装步骤

### 1. 准备图标

**方法 A: 使用 AI 生成的图标（推荐）**

1. 下载 AI 生成的图标: https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100003313/twitter_ai_icon_4a9e654d.png
2. 使用图片编辑工具调整为 3 个尺寸：128x128、48x48、16x16
3. 保存为 `icon128.png`、`icon48.png`、`icon16.png`
4. 放到 `public/icons/` 目录

**方法 B: 使用图标生成器（快速测试）**

1. 在浏览器打开 `public/icons/generate-icons.html`
2. 点击下载按钮获取 3 个尺寸的图标
3. 重命名并放到 `public/icons/` 目录

### 2. 构建扩展

```bash
# 安装依赖
pnpm install

# 构建扩展
pnpm run build:extension
```

构建完成后会在 `dist-extension` 目录生成扩展文件。

### 3. 加载扩展到 Chrome

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的「开发者模式」
4. 点击「加载已解压的扩展程序」
5. 选择 `dist-extension` 目录

## 使用指南

### 首次配置

1. 点击 Chrome 工具栏的扩展图标
2. 切换到「设置」标签
3. 填写以下信息：
   - **API Key**: 你的 AI 服务密钥（OpenAI、Claude 等）
   - **Base URL**: API 端点地址（默认：`https://api.openai.com/v1`）
   - **Model**: 模型名称（如：`gpt-4`、`claude-3-opus`）
   - **系统提示词**: 可自定义 AI 分析行为
4. 点击「保存配置」

### 分析推文

1. 在 Twitter/X 网站浏览推文
2. 点击扩展图标打开侧边栏
3. 点击「抓取当前推文」按钮
4. 查看推文预览
5. 点击「开始 AI 分析」
6. 等待分析结果
7. 复制推荐的评论到剪贴板
8. 粘贴到 Twitter 评论区

## 支持的 AI 服务

本扩展支持所有兼容 OpenAI API 格式的服务：

- ✅ OpenAI (GPT-4, GPT-3.5)
- ✅ Anthropic Claude (需要转换代理)
- ✅ 国产模型（通义千问、智谱 GLM、月之暗面等）
- ✅ 本地部署（Ollama, LocalAI）

## 开发模式

```bash
# 开发模式（带热重载）
pnpm run dev:extension
```

开发模式下，修改代码会自动重新构建。需要在 `chrome://extensions/` 点击刷新按钮加载最新版本。

## 技术栈

- React 19 + TypeScript
- Vite + @crxjs/vite-plugin
- Tailwind CSS + shadcn/ui
- Chrome Extension Manifest V3

## 文件结构

```
/
├── manifest.json                 # Chrome 扩展配置
├── vite.config.extension.ts      # 扩展构建配置
├── src/
│   ├── sidepanel/                # 侧边栏 UI
│   │   ├── App.tsx               # 主应用
│   │   ├── components/
│   │   │   ├── SettingsTab.tsx   # 设置页
│   │   │   ├── AnalyzeTab.tsx    # 分析页
│   │   │   ├── TweetPreview.tsx  # 推文预览
│   │   │   └── AnalysisResult.tsx # 分析结果
│   ├── background/               # 后台脚本
│   │   └── index.ts              # Service Worker
│   ├── content/                  # 内容脚本
│   │   └── twitter.ts            # Twitter 页面注入
│   └── shared/                   # 共享模块
│       ├── types.ts              # 类型定义
│       ├── storage.ts            # Chrome Storage 封装
│       └── ai-service.ts         # AI API 服务
```

## 常见问题

**Q: 抓取推文失败？**
A: 请确保在 Twitter/X 页面，并且推文已经完全加载。刷新页面后重试。

**Q: AI 分析失败？**
A: 检查设置中的 API Key、Base URL 是否正确。查看浏览器控制台的错误信息。

**Q: 评分很低怎么办？**
A: AI 认为这条推文的互动潜力较低，建议寻找更有讨论价值的推文。

**Q: 如何自定义分析逻辑？**
A: 在设置中修改「系统提示词」，可以调整评分标准、评论风格等。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
