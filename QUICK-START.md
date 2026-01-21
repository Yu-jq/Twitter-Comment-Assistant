# 快速开始指南

## 🚀 5 分钟完成安装

### 步骤 1: 准备图标（2 分钟）

**快速方式 - 使用生成器：**
1. 在浏览器打开 `public/icons/generate-icons.html`
2. 点击 3 个下载按钮，获取所有尺寸图标
3. 重命名为 `icon16.png`, `icon48.png`, `icon128.png`
4. 放到 `public/icons/` 目录

**高品质方式 - 使用 AI 图标：**
1. 下载: https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100003313/twitter_ai_icon_4a9e654d.png
2. 调整为 3 个尺寸并保存

### 步骤 2: 构建扩展（1 分钟）

```bash
# 已经安装了依赖，直接构建
pnpm run build:extension
```

等待构建完成，会生成 `dist-extension` 目录。

### 步骤 3: 加载到 Chrome（1 分钟）

1. 打开 Chrome，访问 `chrome://extensions/`
2. 开启右上角「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择项目的 `dist-extension` 目录
5. 看到「Twitter AI 助手」图标表示成功

### 步骤 4: 配置 API（1 分钟）

1. 点击工具栏的扩展图标
2. 切换到「设置」标签
3. 填写：
   - **API Key**: 你的 OpenAI API Key
   - **Base URL**: `https://api.openai.com/v1`（默认）
   - **Model**: `gpt-4` 或 `gpt-3.5-turbo`
4. 点击「保存配置」

### 步骤 5: 开始使用

1. 访问 https://twitter.com 或 https://x.com
2. 浏览任意推文
3. 点击扩展图标
4. 点击「抓取当前推文」
5. 点击「开始 AI 分析」
6. 查看分析结果和评论建议
7. 复制评论，粘贴到 Twitter

## 🎯 常见配置示例

### OpenAI GPT-4
```
API Key: sk-...
Base URL: https://api.openai.com/v1
Model: gpt-4
```

### OpenAI GPT-3.5
```
API Key: sk-...
Base URL: https://api.openai.com/v1
Model: gpt-3.5-turbo
```

### 国产模型（以通义千问为例）
```
API Key: sk-...
Base URL: https://dashscope.aliyuncs.com/compatible-mode/v1
Model: qwen-turbo
```

### 自定义代理
```
API Key: sk-...
Base URL: https://your-proxy.com/v1
Model: gpt-4
```

## 🔍 故障排查

### 问题 1: 抓取推文失败
- ✅ 确保在 Twitter/X 网站上
- ✅ 刷新页面，等待推文完全加载
- ✅ 尝试滚动到推文后再抓取

### 问题 2: AI 分析失败
- ✅ 检查 API Key 是否正确
- ✅ 检查 Base URL 是否正确（注意末尾不要有 /）
- ✅ 检查网络连接
- ✅ 打开 Chrome DevTools 查看错误详情

### 问题 3: 扩展图标不显示
- ✅ 确保图标文件已放到 `public/icons/` 目录
- ✅ 重新构建: `pnpm run build:extension`
- ✅ 在 `chrome://extensions/` 刷新扩展

### 问题 4: 修改代码后没有生效
- ✅ 重新构建: `pnpm run build:extension`
- ✅ 在 `chrome://extensions/` 点击刷新图标

## 🛠️ 开发模式

如果你想修改代码并实时查看效果：

```bash
# 开发模式（自动重新构建）
pnpm run dev:extension
```

修改代码后：
1. 等待终端显示构建完成
2. 到 `chrome://extensions/` 点击扩展的刷新按钮
3. 关闭并重新打开侧边栏查看更新

## 📝 自定义系统提示词

默认的系统提示词已经很好用，但你可以根据需要自定义：

**评分更严格：**
```
...
评分标准：
- 8-10分：热点话题 + 高质量内容 + 争议性
- 6-7分：有趣内容或实用信息
- 4-5分：普通内容
- 1-3分：低价值内容
...
```

**生成更幽默的评论：**
```
...
评论风格：幽默、诙谐，使用表情符号，能引发笑点
...
```

**针对特定领域：**
```
你是科技领域的 Twitter 专家...
重点关注技术创新、产品发布、行业动态等话题...
```

## 🎉 完成！

现在你可以开始用 AI 助手提升你的 Twitter 互动效率了！

有问题？查看 `README-EXTENSION.md` 获取更详细的文档。
