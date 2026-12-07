window.AAN_CATEGORIES = {
  codex: { label: "Codex", color: "var(--forest-light)" },
  api: { label: "API", color: "var(--blue)" },
  ccswitch: { label: "CCSwitch", color: "var(--coral)" },
  workflow: { label: "Workflow", color: "var(--yellow)" },
  github: { label: "GitHub", color: "var(--github)" }
};

window.AAN_ARTICLES = [
  {
    id: "deepseek-codex-ccswitch",
    title: "DeepSeek 接入 Codex：用 CCSwitch 完成原生直连",
    description: "新版 DeepSeek 已支持原生 Responses API。通过 CCSwitch 预设配置供应商、模型目录和认证，再用一条真实任务完成验收。",
    category: "ccswitch",
    tag: "DeepSeek",
    read: 9,
    date: "2026-12-07",
    featured: true,
    keywords: ["DeepSeek", "Codex", "CCSwitch", "deepseek-flash", "deepseek-v4-pro", "Responses API", "模型供应商"],
    sources: [
      { label: "DeepSeek · Codex 集成", url: "https://api-docs.deepseek.com/quick_start/agent_integrations/codex/" },
      { label: "CCSwitch · DeepSeek 路由指南", url: "https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-deepseek-routing-guide-zh.md" }
    ],
    html: `
      <h2>先看清楚：现在通常不需要中转</h2>
      <p>DeepSeek API 当前原生支持 Responses API，Codex 可以直接连接 <code>https://api.deepseek.com</code>。CCSwitch 3.19.1 之后的 DeepSeek 预设也改为原生直连，3.20.4 起默认模型为 <code>deepseek-flash</code>。</p>
      <table class="comparison-table">
        <thead><tr><th>你的配置</th><th>是否需要本地路由</th><th>建议</th></tr></thead>
        <tbody>
          <tr><td>用新版预设新建 DeepSeek</td><td>不需要</td><td>直接选模型、激活并重启 Codex</td></tr>
          <tr><td>3.19.1 以前保存的旧 DeepSeek 卡片</td><td>通常是</td><td>把上游格式改为“Responses（原生）”，或重新用预设建立</td></tr>
          <tr><td>其他只提供 Chat Completions 的供应商</td><td>需要</td><td>由 CCSwitch 本地路由转换协议</td></tr>
        </tbody>
      </table>
      <div class="callout"><span class="callout-icon">i</span><p>判断旧卡片是否仍走中转，先看 Codex 供应商卡片有没有“需要路由”徽章。升级 CCSwitch 不会自动改变已保存卡片的协议格式。</p></div>
      <h2>准备工作</h2>
      <ol class="step-list">
        <li>在 <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noreferrer">DeepSeek Platform</a> 创建独立 API Key，并确认账户余额。</li>
        <li>安装最新版 CCSwitch 与 Codex CLI。需要 Alpha Search 时，DeepSeek 官方脚本要求 Codex 0.164 或更新。</li>
        <li>先启动一次 Codex，确保 <code>~/.codex/config.toml</code> 目录结构存在。</li>
        <li>备份现有 <code>~/.codex</code>，尤其是已经稳定工作的第三方供应商配置。</li>
      </ol>
      <h2>用 CCSwitch 预设接入</h2>
      <ol class="step-list">
        <li>打开 CCSwitch，切换到顶部的 <strong>Codex</strong> 标签。</li>
        <li>点击添加供应商，在预设列表选择 <strong>DeepSeek</strong>。</li>
        <li>填入 API Key。预设会带好 Base URL、模型菜单和“Responses（原生）”格式。</li>
        <li>选择默认模型：<code>deepseek-flash</code> 或 <code>deepseek-v4-pro</code>。</li>
        <li>保存后点击“启用/接管”，随后完全退出旧 Codex 会话并重新启动。</li>
        <li>进入项目目录执行 <code>codex</code>，用 <code>/model</code> 检查模型来自 DeepSeek 预设。</li>
      </ol>
      <p>如果卡片没有“需要路由”徽章，就不要再打开本地路由。请求会从 Codex 直接发往 DeepSeek，少一层进程、端口和故障点。</p>
      <h2>改造旧 DeepSeek 卡片</h2>
      <p>如果已有卡片带有“需要路由”徽章，可以在编辑供应商时打开高级选项，把“上游格式”改为 <code>Responses（原生）</code>。下次切换到它时，CCSwitch 会套用 DeepSeek 官方模型目录。</p>
      <p>更稳妥的做法通常是保留旧卡片作备份，新建一张 DeepSeek 预设卡片。旧卡片可能保存了旧的上下文窗口、模型行或认证方式，直接覆盖后不容易判断问题来自哪里。</p>
      <h2>不经过 CCSwitch 时的手动配置</h2>
      <p>DeepSeek 官方也提供直接修改 Codex 配置的方式。核心是把供应商协议设为 Responses，并指定模型目录；如果你使用 CCSwitch，就优先让工具生成这些内容，减少手写错误。</p>
      <div class="code-block"><div class="code-header"><span>~/.codex/config.toml · 结构示意</span><button class="copy-button" type="button">复制</button></div><pre><code>model = "deepseek-flash"
model_provider = "deepseek"
model_reasoning_effort = "high"
model_catalog_json = "~/.codex/models.json"

[model_providers.deepseek]
name = "deepseek"
base_url = "https://api.deepseek.com/"
wire_api = "responses"
experimental_bearer_token = "&lt;YOUR_DEEPSEEK_API_KEY&gt;"
</code></pre></div>
      <div class="callout"><span class="callout-icon">!</span><p>DeepSeek 官方手动配置会把 Key 写入 <code>experimental_bearer_token</code>。这个文件绝不能提交到 Git、云盘或公开截图。使用 CCSwitch 的预设管理可以降低反复手改配置的风险。</p></div>
      <h2>验收不是看“连接成功”</h2>
      <p>在项目目录发一条小任务，至少验证模型、文件读取和工具调用：</p>
      <div class="code-block"><div class="code-header"><span>ACCEPTANCE PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>不要修改文件。
1. 读取当前目录名与 package.json 中的项目名。
2. 回答当前使用的模型。
3. 如果无法读取文件，说明具体限制。
4. 给出不超过 3 行的结果。</code></pre></div>
      <h2>常见问题</h2>
      <table class="comparison-table">
        <thead><tr><th>现象</th><th>优先检查</th></tr></thead>
        <tbody>
          <tr><td>401 / 403</td><td>Key 是否完整、是否过期、DeepSeek 账户是否可用</td></tr>
          <tr><td>404 / 找不到 responses</td><td>是否错误地开启了本地路由，或 Base URL 末尾被拼成了 /chat/completions</td></tr>
          <tr><td>模型没有出现在菜单</td><td>完全重启 Codex，检查 models.json 和当前供应商</td></tr>
          <tr><td>旧会话像消失了</td><td>Codex 会按登录方式分组历史；切回原配置即可看到原会话组</td></tr>
          <tr><td>工具调用 400</td><td>升级 CCSwitch 与 Codex，检查是否仍在使用旧 Chat 中转配置</td></tr>
        </tbody>
      </table>
      <p>切换模型供应商属于运行时配置变更。验收时应同时检查一次成功请求、一次文件读取、一个工具调用和一次重启后的持久化，才算完整通过。</p>
    `
  },
  {
    id: "deepseek-api",
    title: "DeepSeek API 入门：原生 Responses 与模型选择",
    description: "用 OpenAI SDK 连接 DeepSeek，理解 deepseek-flash 和 deepseek-v4-pro 的差异，以及哪些 OpenAI 能力并非完全等价。",
    category: "api",
    tag: "DeepSeek",
    read: 7,
    date: "2026-12-07",
    featured: true,
    keywords: ["DeepSeek API", "deepseek-flash", "deepseek-v4-pro", "Responses API", "OpenAI SDK", "推理模型"],
    sources: [
      { label: "DeepSeek · First API Call", url: "https://api-docs.deepseek.com/" },
      { label: "DeepSeek · Responses API", url: "https://api-docs.deepseek.com/guides/responses_api/" },
      { label: "DeepSeek · Models & Pricing", url: "https://api-docs.deepseek.com/quick_start/pricing/" }
    ],
    html: `
      <h2>当前最小连接信息</h2>
      <table class="comparison-table">
        <thead><tr><th>配置</th><th>值</th></tr></thead>
        <tbody>
          <tr><td>OpenAI 兼容 Base URL</td><td><code>https://api.deepseek.com</code></td></tr>
          <tr><td>Anthropic 格式</td><td><code>https://api.deepseek.com/anthropic</code></td></tr>
          <tr><td>模型</td><td><code>deepseek-flash</code>、<code>deepseek-v4-pro</code></td></tr>
          <tr><td>认证</td><td>Bearer API Key</td></tr>
        </tbody>
      </table>
      <p>DeepSeek 同时提供 OpenAI 与 Anthropic 兼容格式。本文使用 OpenAI SDK 的 Responses 接口，因为它与 Codex 的接入方式一致。</p>
      <h2>第一次 Responses 调用</h2>
      <div class="code-block"><div class="code-header"><span>PYTHON</span><button class="copy-button" type="button">复制</button></div><pre><code>pip install openai
</code></pre></div>
      <div class="code-block"><div class="code-header"><span>PYTHON</span><button class="copy-button" type="button">复制</button></div><pre><code>import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["DEEPSEEK_API_KEY"],
    base_url="https://api.deepseek.com",
)

response = client.responses.create(
    model="deepseek-flash",
    instructions="先给结论，再用不超过三点解释。",
    input="什么时候应该把任务交给编码代理？",
)

print(response.output_text)
print(response.usage)
</code></pre></div>
      <p>同一个 OpenAI SDK 只替换了 <code>api_key</code> 与 <code>base_url</code>，调用路径仍是 Responses。不要把 DeepSeek 的 Base URL 和 OpenAI 的 Key 混在同一个客户端里。</p>
      <h2>两个模型怎么选</h2>
      <table class="comparison-table">
        <thead><tr><th>场景</th><th>deepseek-flash</th><th>deepseek-v4-pro</th></tr></thead>
        <tbody>
          <tr><td>日常 Agent 与代码</td><td>默认选择，速度与成本更均衡</td><td>复杂推理时再升级</td></tr>
          <tr><td>图片输入</td><td>支持</td><td>当前不声明支持视觉</td></tr>
          <tr><td>服务端 web_search</td><td>Responses 工具中忽略</td><td>支持</td></tr>
          <tr><td>上下文</td><td>官方文档当前标注 1M</td><td>官方文档当前标注 1M</td></tr>
          <tr><td>优先目标</td><td>批量、交互、常规工程任务</td><td>高难推理与长链路分析</td></tr>
        </tbody>
      </table>
      <p>模型能力、价格和上下文会调整，上线前应先查当前 Models &amp; Pricing，再用自己的真实任务做 A/B 对比，而不是只依据模型名称判断。</p>
      <h2>兼容不等于完全等价</h2>
      <p>DeepSeek 的 Responses 响应结构与 OpenAI 接近，但仍是独立 API。当前文档明确说明它是无状态接口：不支持 <code>previous_response_id</code>、<code>conversation</code>、<code>store</code>、background 和部分 OpenAI 内置工具。未支持参数通常会被忽略。</p>
      <ul>
        <li>多轮对话需要由客户端自行保存并重新发送相关历史。</li>
        <li>不要假设 <code>file_search</code>、<code>computer_use</code>、<code>mcp</code> 等工具会自动工作。</li>
        <li>结构化输出、函数调用和 custom <code>apply_patch</code> 要分别做集成测试。</li>
        <li>统计成本时同时记录输入、缓存命中与输出 token。</li>
      </ul>
      <h2>流式输出与失败结束</h2>
      <div class="code-block"><div class="code-header"><span>PYTHON</span><button class="copy-button" type="button">复制</button></div><pre><code>stream = client.responses.create(
    model="deepseek-flash",
    input="给出一份五步代码审查清单。",
    stream=True,
)

for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
    elif event.type in {"response.completed", "response.incomplete", "response.failed"}:
        print(f"\\n\\nfinished: {event.type}")
</code></pre></div>
      <p>DeepSeek 的 Responses 流以 completed、incomplete 或 failed 结束，不发送 <code>data: [DONE]</code>。客户端应按语义事件判断完成状态。</p>
      <h2>密钥与数据边界</h2>
      <p>使用环境变量 <code>DEEPSEEK_API_KEY</code>，为项目创建独立 Key，并阅读供应商的数据、日志和计费政策。第三方模型服务会接收你发送的代码与上下文；涉及公司资产时，先确认组织允许。</p>
    `
  },
  {
    id: "github-cli-codex",
    title: "GitHub CLI × Codex：从 Issue 到 Pull Request",
    description: "让 Codex 通过 gh 读取真实 Issue、创建分支、提交改动、发起 PR 并检查 CI，而不是凭描述猜需求。",
    category: "github",
    tag: "CLI",
    read: 7,
    date: "2026-12-07",
    featured: true,
    keywords: ["GitHub CLI", "gh", "Issue", "Pull Request", "Codex", "代码审查", "CI"],
    sources: [
      { label: "GitHub · CLI manual", url: "https://cli.github.com/manual/" },
      { label: "GitHub · Pull requests", url: "https://docs.github.com/en/pull-requests" }
    ],
    html: `
      <h2>为什么让 Codex 用 gh</h2>
      <p>GitHub CLI 把仓库、Issue、PR、Actions 和认证变成可执行命令。Codex 可以直接读取真实任务与失败日志，减少“根据一段二手描述猜代码”的偏差。</p>
      <div class="callout"><span class="callout-icon">!</span><p>让 Codex 使用已经登录的 <code>gh</code>，不要把 GitHub Token 粘贴到提示词。提交、推送、创建 PR 等外部写操作仍应先查看计划与 diff。</p></div>
      <h2>一次登录，检查权限</h2>
      <div class="code-block"><div class="code-header"><span>TERMINAL</span><button class="copy-button" type="button">复制</button></div><pre><code>winget install --id GitHub.cli --source winget
gh auth login
gh auth status
</code></pre></div>
      <p>推荐 HTTPS 与系统凭据存储。工作账号和个人账号需要分开时，使用不同环境或明确切换 <code>gh auth switch</code>，不要在同一个终端里混用。</p>
      <h2>Issue 驱动的 Codex 任务</h2>
      <div class="code-block"><div class="code-header"><span>PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>使用 gh 读取 Issue #42 的标题、正文和评论。
先总结验收标准与未决问题，不要立即修改代码。
然后检查相关文件和现有测试，给出 3–5 步实现计划。
确认后创建 codex/issue-42-&lt;short-name&gt; 分支。
实现、运行相关测试并审查 diff，最后发起 PR。
PR 描述必须包含变更、验证命令和已知风险。</code></pre></div>
      <h2>常用命令</h2>
      <table class="comparison-table">
        <thead><tr><th>目的</th><th>命令</th></tr></thead>
        <tbody>
          <tr><td>查看当前仓库</td><td><code>gh repo view --web</code></td></tr>
          <tr><td>读取 Issue</td><td><code>gh issue view 42 --comments</code></td></tr>
          <tr><td>列出待处理 PR</td><td><code>gh pr list --state open</code></td></tr>
          <tr><td>检出 PR 分支</td><td><code>gh pr checkout 18</code></td></tr>
          <tr><td>创建 PR</td><td><code>gh pr create --fill</code></td></tr>
          <tr><td>查看检查状态</td><td><code>gh pr checks 18</code></td></tr>
          <tr><td>查看失败日志</td><td><code>gh run view --log-failed</code></td></tr>
        </tbody>
      </table>
      <h2>推荐的协作闭环</h2>
      <ol class="step-list">
        <li><strong>读取：</strong>Issue、评论、关联 PR、最近提交和相关代码。</li>
        <li><strong>澄清：</strong>把验收标准与未知项写清楚，不自行补造业务规则。</li>
        <li><strong>实现：</strong>小步提交，避免在同一分支混入无关格式化。</li>
        <li><strong>验证：</strong>运行项目真实检查，并确认远端 CI 通过。</li>
        <li><strong>审阅：</strong>Codex 可给风险清单，但最终合并仍需人类确认。</li>
      </ol>
      <h2>PR 描述模板</h2>
      <div class="code-block"><div class="code-header"><span>PULL REQUEST</span><button class="copy-button" type="button">复制</button></div><pre><code>## 变更
- 修复设置页导出失败时的错误提示。

## 验证
- npm test -- settings-export
- npm run typecheck
- 手动验证空数据与异常存储

## 风险
- 导入格式保持兼容，未迁移旧 JSON。

Closes #42
</code></pre></div>
      <p>仓库中的 <code>AGENTS.md</code> 应写清测试命令、目录边界和 PR 要求。这样不必在每个 Issue 里重复同样的工程约定。</p>
    `
  },
  {
    id: "github-actions-validation",
    title: "GitHub Actions 当作 AI 代码的验收层",
    description: "把测试、类型检查和构建放在可信 CI 中运行，让 AI 的“本地通过”变成可重复的远端证据。",
    category: "github",
    tag: "Actions",
    read: 6,
    date: "2026-12-07",
    keywords: ["GitHub Actions", "CI", "测试", "Secrets", "权限", "Pull Request"],
    sources: [
      { label: "GitHub · Actions", url: "https://docs.github.com/en/actions" },
      { label: "GitHub · Actions secrets", url: "https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions" }
    ],
    html: `
      <h2>AI 代码需要第二双眼睛</h2>
      <p>代理说“测试通过”可能只代表一条命令退出码为 0。可信的 Actions 工作流在干净环境中重新安装依赖、运行检查和构建，能发现本地缓存、未提交文件或平台差异。</p>
      <h2>最小 Node.js CI</h2>
      <div class="code-block"><div class="code-header"><span>.github/workflows/ci.yml</span><button class="copy-button" type="button">复制</button></div><pre><code>name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npm run build
</code></pre></div>
      <p>检查顺序应从快而确定的任务开始：lint、类型检查、单元测试、构建。昂贵测试可以按影响范围或标签触发，但不能因为“AI 应该懂”就省略。</p>
      <h2>权限与密钥</h2>
      <table class="comparison-table">
        <thead><tr><th>做法</th><th>原因</th></tr></thead>
        <tbody>
          <tr><td>默认 <code>permissions: contents: read</code></td><td>只给任务真正需要的权限</td></tr>
          <tr><td>敏感值放 Actions Secrets</td><td>日志会打印命令与部分环境，不能把密钥硬编码</td></tr>
          <tr><td>云发布优先使用 OIDC</td><td>避免长期云访问密钥</td></tr>
          <tr><td>第三方 Action 评估来源</td><td>高权限工作流中，依赖链也是攻击面</td></tr>
        </tbody>
      </table>
      <div class="callout"><span class="callout-icon">!</span><p>来自 Fork 的 PR 默认不应获得仓库 Secrets。不要让不受信任代码运行拥有写权限或生产凭据的工作流。</p></div>
      <h2>让 Codex 根据失败日志修复</h2>
      <div class="code-block"><div class="code-header"><span>PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>使用 gh 查看当前 PR 失败的 Actions 运行。
读取失败步骤的完整日志，区分环境问题、测试失败与真实代码缺陷。
先解释根因，再做最小修复。
禁止通过删除测试、跳过测试或扩大忽略规则让 CI 变绿。
修复后重新运行同一检查，并报告退出码。</code></pre></div>
      <h2>合并前看什么</h2>
      <ul>
        <li>必需检查全部通过，且运行的是最新提交。</li>
        <li>PR diff 没有密钥、调试日志和无关改动。</li>
        <li>新增行为有对应测试，失败路径也覆盖。</li>
        <li>部署工作流只在正确分支与环境中运行。</li>
        <li>需要人工批准的步骤没有被自动化绕过。</li>
      </ul>
      <p>CI 是验收层，不是装饰。只有检查能失败、失败会阻止合并、日志足以定位问题时，它才真正提供可信证据。</p>
    `
  },
  {
    id: "codex-tour",
    title: "Codex 全景：先选对工作面",
    description: "Codex 不是单一聊天窗口。理解 CLI、IDE、桌面端与云端执行之间的边界，才能把任务交给正确的工具。",
    category: "codex",
    tag: "入门",
    read: 6,
    date: "2026-12-07",
    featured: true,
    keywords: ["Codex", "CLI", "IDE", "云任务", "工作区"],
    sources: [
      { label: "OpenAI · Codex", url: "https://developers.openai.com/codex/" }
    ],
    html: `
      <h2>先分清四个工作面</h2>
      <p>Codex 的核心能力是理解代码库、执行命令、修改文件并验证结果。变化的是它运行在哪里，以及你如何介入审查。</p>
      <table class="comparison-table">
        <thead><tr><th>工作面</th><th>适合的任务</th><th>关键特点</th></tr></thead>
        <tbody>
          <tr><td>CLI</td><td>本地仓库中的重构、脚本、测试</td><td>直接访问终端和文件，反馈循环短</td></tr>
          <tr><td>IDE</td><td>边看代码边提出修改</td><td>上下文贴近当前文件与选区</td></tr>
          <tr><td>Desktop</td><td>项目梳理、长任务、审阅结果</td><td>适合持续协作和多步骤交付</td></tr>
          <tr><td>Cloud</td><td>隔离环境中的后台任务</td><td>适合并行处理，结果仍需人工审阅</td></tr>
        </tbody>
      </table>
      <div class="callout"><span class="callout-icon">i</span><p>无论使用哪个入口，都应该把 Codex 当成一位能动手的协作者：说清目标、边界和验收方式，而不是只丢一句“帮我改一下”。</p></div>
      <h2>一个任务应该交给谁</h2>
      <ul>
        <li><strong>需要频繁看运行结果：</strong>CLI 或 IDE。</li>
        <li><strong>需要长时间探索并形成交付：</strong>桌面端或本地代理工作流。</li>
        <li><strong>任务彼此独立且不想占用本地环境：</strong>考虑云端任务。</li>
        <li><strong>涉及真实账号、生产数据或不可逆操作：</strong>必须在人工审查和明确授权下执行。</li>
      </ul>
      <h2>最小的启动闭环</h2>
      <ol class="step-list">
        <li>在目标项目目录启动，而不是在无关目录中让代理猜项目位置。</li>
        <li>说明要达成的用户结果，以及不能碰的范围。</li>
        <li>要求先检查现状，再给出短计划。</li>
        <li>执行后查看 diff，并运行最能证明结果正确的测试。</li>
      </ol>
      <div class="code-block"><div class="code-header"><span>TERMINAL</span><button class="copy-button" type="button">复制</button></div><pre><code>cd path/to/project
codex
</code></pre></div>
      <h2>不要误解“自动”</h2>
      <p>代理可以自动读文件、调用工具和执行命令，但“能够自动完成”不等于“应该不经审查”。高质量使用 Codex 的差别通常不在提示词长度，而在任务边界、上下文质量和验证闭环。</p>
    `
  },
  {
    id: "codex-context",
    title: "用 AGENTS.md 给项目建立长期记忆",
    description: "把重复解释的项目约定放进仓库：安装方式、目录边界、测试命令、代码规范与交付标准。",
    category: "codex",
    tag: "上下文",
    read: 7,
    date: "2026-12-06",
    featured: true,
    keywords: ["AGENTS.md", "项目约定", "上下文", "提示词", "仓库"],
    sources: [
      { label: "OpenAI · Customization", url: "https://developers.openai.com/codex/concepts/customization/" }
    ],
    html: `
      <h2>AGENTS.md 解决什么问题</h2>
      <p>每次新会话都重复说“先运行 pnpm”“不要改生成文件”“测试命令是 make test”，是一种浪费。<code>AGENTS.md</code> 把这些跨任务稳定存在的项目约定写在仓库里，让代理进入目录后自动获得引导。</p>
      <div class="callout"><span class="callout-icon">i</span><p>判断标准很简单：这条信息对下一次任务仍然成立吗？会，就放进 AGENTS.md；只属于当前任务，就留在本轮对话。</p></div>
      <h2>一份好的 AGENTS.md</h2>
      <div class="code-block"><div class="code-header"><span>AGENTS.md</span><button class="copy-button" type="button">复制</button></div><pre><code># Project guide

## Commands
- Install: pnpm install
- Dev: pnpm dev
- Test: pnpm test
- Typecheck: pnpm typecheck

## Architecture
- app/ contains routes and UI composition.
- lib/ contains domain logic.
- generated/ is generated; never edit manually.

## Working rules
- Read the nearest package.json before changing scripts.
- Preserve existing public APIs unless the task requires a migration.
- Run the smallest relevant test after each change.
- Do not commit secrets, local environment files, or build output.
</code></pre></div>
      <h2>应该写什么，不该写什么</h2>
      <table class="comparison-table">
        <thead><tr><th>适合写</th><th>不适合写</th></tr></thead>
        <tbody>
          <tr><td>稳定命令、目录职责、危险边界</td><td>一闪而过的个人喜好</td></tr>
          <tr><td>验证标准、提交前检查</td><td>已经由 lint 和测试自动约束的全部规则</td></tr>
          <tr><td>仓库特有的坑和兼容性要求</td><td>大段复制的外部文档</td></tr>
        </tbody>
      </table>
      <h2>分层放置</h2>
      <p>根目录文件适用于整个仓库；子目录可以放更具体的 <code>AGENTS.md</code>。系统通常会合并作用域内的指引，越接近当前文件的约定越具体。保持层级少、内容短，团队才愿意维护。</p>
      <h2>让它成为活文档</h2>
      <p>当一次任务因为缺少项目知识而走错方向，不要只修正代码。把缺失的约定补进 AGENTS.md，下一次会话就会少交一次“上下文税”。</p>
    `
  },
  {
    id: "codex-workflow",
    title: "高质量的 Codex 工作流：探索、计划、实现、验证",
    description: "从一句模糊需求，走到可审查结果。核心不是更长的提示词，而是让每一步都有明确产出。",
    category: "codex",
    tag: "工作流",
    read: 8,
    date: "2026-12-05",
    featured: true,
    keywords: ["Codex", "工作流", "计划", "测试", "验证", "代码审查"],
    sources: [
      { label: "OpenAI · Codex", url: "https://developers.openai.com/codex/" },
      { label: "OpenAI · Best practices", url: "https://developers.openai.com/codex/learn/best-practices/" }
    ],
    html: `
      <h2>把需求写成可验收的结果</h2>
      <p>“优化一下登录”没有可验证的终点。“把登录失败时的错误提示改为中文，保留现有接口，并补一个错误路径测试”则清楚得多。</p>
      <p>一个好任务通常包含四件事：</p>
      <ul>
        <li><strong>用户结果：</strong>谁在什么场景下得到什么能力。</li>
        <li><strong>边界：</strong>不能修改的接口、数据和行为。</li>
        <li><strong>证据：</strong>用什么命令、页面或测试证明完成。</li>
        <li><strong>交付：</strong>要代码、说明、截图，还是完整提交。</li>
      </ul>
      <h2>四阶段闭环</h2>
      <ol class="step-list">
        <li><strong>探索：</strong>先定位入口、数据流、现有测试和潜在冲突。要求引用具体文件，避免凭印象改代码。</li>
        <li><strong>计划：</strong>把工作拆成 3–7 个可检查步骤，明确风险与验证方式。计划过细通常意味着探索还不够。</li>
        <li><strong>实现：</strong>小步修改并持续运行最小测试。不要等所有改动完成才第一次执行程序。</li>
        <li><strong>验证：</strong>查看 diff，运行类型检查和相关测试，再检查真实交互。最后解释改了什么、没改什么、还有什么风险。</li>
      </ol>
      <h2>可以直接复用的任务模板</h2>
      <div class="code-block"><div class="code-header"><span>PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>目标：让设置页支持导出学习记录为 JSON。

请先：
1. 找到设置页入口、现有数据存储方式和相关测试。
2. 用 5 行以内说明实现计划与风险。

约束：
- 不新增后端依赖。
- 保持现有导入格式兼容。
- 文件名使用 applicableai-notes-YYYY-MM-DD.json。

验收：
- 空数据、正常数据和异常存储都能得到明确反馈。
- 运行现有测试和本次新增测试。
- 完成后给出修改文件列表与验证结果。</code></pre></div>
      <h2>什么时候应该打断代理</h2>
      <p>当它开始修改超出范围的文件、反复尝试同一个失败方案，或准备执行不可逆命令时，立即补充约束。继续等待通常会放大偏差。对高风险操作，先要求给出将执行的精确命令和影响范围。</p>
      <div class="callout"><span class="callout-icon">!</span><p>“已经完成”不是验收标准。真正的结束条件是：目标行为可复现，关键回归测试通过，工作区没有混入无关改动。</p></div>
    `
  },
  {
    id: "codex-config",
    title: "Codex 配置：模型、审批与沙箱",
    description: "用 profiles 管理不同任务配置，把本地探索、深度审查和高风险操作分开。",
    category: "codex",
    tag: "配置",
    read: 6,
    date: "2026-12-04",
    keywords: ["config.toml", "profiles", "沙箱", "审批策略", "模型"],
    sources: [
      { label: "OpenAI · Config reference", url: "https://developers.openai.com/codex/config-reference/" }
    ],
    html: `
      <h2>先理解三个开关</h2>
      <ul>
        <li><strong>模型：</strong>决定推理能力、速度与成本。不要凭记忆写模型 ID，先确认账号可用列表。</li>
        <li><strong>审批策略：</strong>决定哪些命令或外部动作需要征求同意。</li>
        <li><strong>沙箱：</strong>限制文件、网络和命令能够影响的范围。</li>
      </ul>
      <p>三者不是“越自动越好”。更宽的权限应当对应更明确、更短、更可审查的任务。</p>
      <h2>用 profiles 隔离场景</h2>
      <div class="code-block"><div class="code-header"><span>~/.codex/config.toml</span><button class="copy-button" type="button">复制</button></div><pre><code>model = "&lt;AVAILABLE_MODEL_ID&gt;"
approval_policy = "on-request"
sandbox_mode = "workspace-write"

[profiles.review]
model_reasoning_effort = "high"

[profiles.quick]
model_reasoning_effort = "low"
</code></pre></div>
      <p>配置键和可用策略会随版本演进。升级 CLI 后重新检查 <code>codex --help</code> 与官方配置参考，不要盲复制旧教程。</p>
      <h2>项目级与用户级</h2>
      <p>个人默认配置适合放在用户级目录；只对某个可信仓库成立的沙箱、MCP 或模型设置，放到项目级 <code>.codex/config.toml</code>。项目配置应当随仓库审查，不能悄悄携带密钥。</p>
      <h2>推荐的保守默认</h2>
      <ol class="step-list">
        <li>默认只允许写工作区。</li>
        <li>涉及联网、安装依赖、发布或删除时保留人工确认。</li>
        <li>为日常快速修改与复杂审查分别建立 profile。</li>
        <li>在配置旁写一行注释说明用途，三个月后的自己会感谢你。</li>
      </ol>
      <div class="callout"><span class="callout-icon">!</span><p>配置文件中不要直接写入 API Key。使用环境变量或系统凭据存储，并确保 <code>.codex/</code>、<code>.env</code> 等敏感文件不会被提交。</p></div>
    `
  },
  {
    id: "codex-mcp",
    title: "MCP 与 Skills：给 Codex 加工具和流程",
    description: "MCP 连接外部能力，Skill 固化工作方法。先选对扩展面，再决定何时加载。",
    category: "codex",
    tag: "扩展",
    read: 7,
    date: "2026-12-03",
    keywords: ["MCP", "Skills", "插件", "连接器", "工具"],
    sources: [
      { label: "OpenAI · Customization", url: "https://developers.openai.com/codex/concepts/customization/" }
    ],
    html: `
      <h2>解决的问题不同</h2>
      <table class="comparison-table">
        <thead><tr><th>扩展</th><th>适合做什么</th><th>典型例子</th></tr></thead>
        <tbody>
          <tr><td>MCP / Connector</td><td>连接实时数据与可执行工具</td><td>读取项目管理任务、查询数据库、操作设计系统</td></tr>
          <tr><td>Skill</td><td>固化可重复的指令与资源</td><td>品牌文案检查、PDF 制作、固定代码审查流程</td></tr>
          <tr><td>Plugin</td><td>打包一组能力</td><td>同时包含 Skills、命令、MCP 配置和资产</td></tr>
          <tr><td>Automation</td><td>按时间或事件重复执行</td><td>每日检查、周期性监控、到期提醒</td></tr>
        </tbody>
      </table>
      <h2>选最小扩展面</h2>
      <p>只在本轮需要的信息，放进提示词；团队长期遵守的项目规则，放进 AGENTS.md；需要私有实时数据，连接 MCP；需要复用一整套步骤，创建 Skill。不要把简单的偏好升级成复杂插件。</p>
      <h2>MCP 的安全检查</h2>
      <ul>
        <li>确认服务器来源、维护状态和所需权限。</li>
        <li>优先最小权限，能只读就不要授予写权限。</li>
        <li>密钥由环境或系统凭据提供，不出现在提示词和日志里。</li>
        <li>对会创建、删除、付款或发布的操作保留确认步骤。</li>
      </ul>
      <h2>Skill 应该写成操作手册</h2>
      <p>好的 Skill 不是“你是一名专家”的泛泛角色设定，而是明确输入、步骤、边界、验证与输出格式。必要时把大段参考资料拆到独立文件，让主说明保持短小。</p>
      <div class="callout"><span class="callout-icon">i</span><p>排障顺序：先检查工具是否已安装并启用，再检查授权、网络、版本与工作区限制。不要从一开始就怀疑模型。</p></div>
    `
  },
  {
    id: "api-first-call",
    title: "第一次调用 OpenAI API：从环境变量开始",
    description: "安装 SDK、安全保存密钥、调用 Responses API，并读取文本结果。",
    category: "api",
    tag: "入门",
    read: 6,
    date: "2026-12-07",
    featured: true,
    keywords: ["OpenAI API", "Responses API", "API Key", "Node.js", "curl"],
    sources: [
      { label: "OpenAI · API quickstart", url: "https://developers.openai.com/api/docs/quickstart/" }
    ],
    html: `
      <h2>第一步：把密钥放进环境</h2>
      <p>API Key 只应存在于本地环境变量、部署平台的密钥管理或专用凭据库中。不要把真实密钥直接写进代码、教程或前端页面。</p>
      <div class="code-block"><div class="code-header"><span>POWERSHELL · 当前会话</span><button class="copy-button" type="button">复制</button></div><pre><code>$env:OPENAI_API_KEY = "sk-..."
</code></pre></div>
      <div class="callout"><span class="callout-icon">!</span><p>网页浏览器中的 JavaScript 代码对所有访问者可见。生产网页不能直接持有服务端 API Key，应通过自己的后端转发并实施身份验证、限流和审计。</p></div>
      <h2>用 cURL 发第一请求</h2>
      <div class="code-block"><div class="code-header"><span>BASH</span><button class="copy-button" type="button">复制</button></div><pre><code>curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "&lt;AVAILABLE_MODEL_ID&gt;",
    "input": "用三句话解释什么是 Responses API。"
  }'
</code></pre></div>
      <p>示例中的模型名故意留作占位符。官方模型 ID、价格和可用地区会变化，请以账号中的模型列表与官方文档为准。</p>
      <h2>用 JavaScript SDK 读取文本</h2>
      <p>在 Node.js 项目中安装官方 SDK：</p>
      <div class="code-block"><div class="code-header"><span>TERMINAL</span><button class="copy-button" type="button">复制</button></div><pre><code>npm install openai
</code></pre></div>
      <div class="code-block"><div class="code-header"><span>NODE.JS</span><button class="copy-button" type="button">复制</button></div><pre><code>import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function main() {
  const response = await client.responses.create({
    model: "&lt;AVAILABLE_MODEL_ID&gt;",
    input: "用三句话解释什么是 Responses API。"
  });

  console.log(response.output_text);
}

main().catch(console.error);
</code></pre></div>
      <h2>第一次跑通后别急着加功能</h2>
      <p>先确认：请求能稳定成功、错误会被记录、密钥不会泄漏、成本在预期内。然后才加入提示词模板、流式输出、结构化数据和工具调用。</p>
    `
  },
  {
    id: "api-key-security",
    title: "API Key 安全清单：别让密钥进入 Git",
    description: "前后端边界、环境变量、轮换、最小权限和泄漏后的处理步骤。",
    category: "api",
    tag: "安全",
    read: 5,
    date: "2026-12-06",
    keywords: ["API Key", "密钥", "安全", "Git", "环境变量"],
    sources: [
      { label: "OpenAI · Manage API keys", url: "https://platform.openai.com/api-keys" }
    ],
    html: `
      <h2>先建立边界</h2>
      <p>API Key 代表账号的调用权限。只要它进入浏览器、手机应用包或公开仓库，就应当视为已经泄漏。</p>
      <table class="comparison-table">
        <thead><tr><th>位置</th><th>可以放密钥吗</th><th>正确做法</th></tr></thead>
        <tbody>
          <tr><td>服务端环境变量</td><td>可以</td><td>使用部署平台 Secret 管理</td></tr>
          <tr><td>本地 <code>.env</code></td><td>仅本地开发</td><td>加入 .gitignore，不共享文件</td></tr>
          <tr><td>前端 JavaScript</td><td>不可以</td><td>由后端代理请求</td></tr>
          <tr><td>Git 历史</td><td>不可以</td><td>提交前扫描，泄漏后立即轮换</td></tr>
        </tbody>
      </table>
      <h2>最低可用的防护</h2>
      <ol class="step-list">
        <li>项目根目录加入 <code>.env*</code> 忽略规则，并保留一份无真实值的 <code>.env.example</code>。</li>
        <li>应用启动时检查环境变量是否存在，但不要打印其内容。</li>
        <li>按项目创建独立密钥，便于停用与用量追踪。</li>
        <li>设置预算、速率限制与异常告警。</li>
        <li>定期轮换，并清理不再使用的密钥。</li>
      </ol>
      <div class="code-block"><div class="code-header"><span>.gitignore</span><button class="copy-button" type="button">复制</button></div><pre><code>.env
.env.*
!.env.example
*.pem
</code></pre></div>
      <h2>如果密钥已经提交</h2>
      <p>第一动作是到控制台撤销并创建新密钥。删除最新 commit 并不能清除 Git 历史中的值；如果仓库已经推送或公开，应同时评估滥用记录并清理历史。不要把“先改代码再处理”当成安全响应。</p>
      <div class="callout"><span class="callout-icon">!</span><p>浏览器、桌面客户端和移动 App 都属于公开分发环境。真正安全的客户端调用需要你自己的认证后端，而不是把平台密钥藏进代码混淆里。</p></div>
    `
  },
  {
    id: "api-responses",
    title: "Responses API 与 Chat Completions 怎么选",
    description: "新项目优先理解 Responses API；维护旧系统时再评估迁移成本。",
    category: "api",
    tag: "概念",
    read: 6,
    date: "2026-12-05",
    keywords: ["Responses API", "Chat Completions", "迁移", "工具调用"],
    sources: [
      { label: "OpenAI · Text generation", url: "https://developers.openai.com/api/docs/guides/text/" },
      { label: "OpenAI · Responses migration", url: "https://developers.openai.com/api/docs/guides/migrate-to-responses/" }
    ],
    html: `
      <h2>为什么不只是改一个 URL</h2>
      <p>Responses API 用更统一的输入与输出模型承载文本、工具调用和多轮状态。对于新项目，先按 Responses 的概念设计，更容易获得官方后续能力；旧项目是否迁移，则取决于代码复杂度、现有兼容层与验证成本。</p>
      <table class="comparison-table">
        <thead><tr><th>维度</th><th>Responses API</th><th>Chat Completions</th></tr></thead>
        <tbody>
          <tr><td>新项目</td><td>优先评估</td><td>已有生态或兼容需求时考虑</td></tr>
          <tr><td>输出读取</td><td>SDK 提供便捷文本聚合</td><td>读取 choices 中的 message</td></tr>
          <tr><td>工具与状态</td><td>以统一响应项组织</td><td>围绕消息数组组织</td></tr>
          <tr><td>迁移</td><td>需要检查请求结构、流事件和工具结果</td><td>不能假设字段一一对应</td></tr>
        </tbody>
      </table>
      <h2>最小请求长什么样</h2>
      <div class="code-block"><div class="code-header"><span>JAVASCRIPT</span><button class="copy-button" type="button">复制</button></div><pre><code>const response = await client.responses.create({
  model: "&lt;AVAILABLE_MODEL_ID&gt;",
  input: [
    {
      role: "developer",
      content: "回答必须简洁，先给结论。"
    },
    {
      role: "user",
      content: "解释何时应该使用流式输出。"
    }
  ]
});
</code></pre></div>
      <h2>迁移时先建行为基线</h2>
      <ol class="step-list">
        <li>收集 10–30 个真实输入，保存旧系统输出与延迟。</li>
        <li>分别验证普通文本、JSON、工具调用、流式输出与错误路径。</li>
        <li>记录 token 用量、首次响应时间与完整完成时间。</li>
        <li>逐项切换，保留可回滚路径。</li>
      </ol>
      <div class="callout"><span class="callout-icon">i</span><p>迁移不是“能返回文字就算成功”。如果应用依赖工具调用、多轮状态或流式事件，这些路径都必须进入验收集。</p></div>
    `
  },
  {
    id: "api-streaming",
    title: "流式输出：让用户更早看到第一个字",
    description: "终端和网页中的增量渲染、取消请求、错误处理与完成事件。",
    category: "api",
    tag: "交互",
    read: 7,
    date: "2026-12-04",
    keywords: ["stream", "流式输出", "SSE", "取消请求", "用户体验"],
    sources: [
      { label: "OpenAI · Streaming responses", url: "https://developers.openai.com/api/docs/guides/streaming-responses/" }
    ],
    html: `
      <h2>流式输出改善的是等待感</h2>
      <p>模型生成完整结果的总时间未必改变，但用户可以更早看到内容，也能在发现方向错误时取消。它适合长文本和对话；对极短、结构化且必须整体校验的输出，不一定需要流式。</p>
      <div class="code-block"><div class="code-header"><span>NODE.JS</span><button class="copy-button" type="button">复制</button></div><pre><code>const stream = await client.responses.create({
  model: "&lt;AVAILABLE_MODEL_ID&gt;",
  input: "写一份五步的项目复盘清单。",
  stream: true
});

for await (const event of stream) {
  if (event.type === "response.output_text.delta") {
    process.stdout.write(event.delta);
  }
}
</code></pre></div>
      <h2>前端要处理的不只是 delta</h2>
      <ul>
        <li><strong>开始：</strong>禁用重复提交，显示可取消状态。</li>
        <li><strong>增量：</strong>只追加文本，避免每个 token 重排整页。</li>
        <li><strong>完成：</strong>收到完成事件后再持久化最终结果。</li>
        <li><strong>取消：</strong>使用 AbortController 终止连接，并保留已收到内容或明确丢弃。</li>
        <li><strong>错误：</strong>区分“尚无输出”与“输出一半失败”，给出不同恢复动作。</li>
      </ul>
      <div class="callout"><span class="callout-icon">!</span><p>不要根据定时器猜任务结束。以流事件或连接关闭为准，并在服务端记录最终状态。断线重连时要避免把同一段输出追加两次。</p></div>
      <h2>代理层比直连更复杂</h2>
      <p>如果前端经过自己的服务端，服务端也必须逐块转发并正确设置响应头。任何一层缓冲、压缩或代理超时都可能让“流式”退化成等全部结束后一次性返回。</p>
      <h2>验证清单</h2>
      <p>分别测试快速返回、长输出、用户中途取消、网络断开和上游限流。真正的流式体验只有在失败路径也清楚时才算完成。</p>
    `
  },
  {
    id: "api-errors",
    title: "API 错误处理：重试、限流与降级",
    description: "把 401、429、5xx 和超时分开处理，避免用盲目重试制造更大故障。",
    category: "api",
    tag: "可靠性",
    read: 6,
    date: "2026-12-03",
    keywords: ["429", "错误处理", "重试", "限流", "幂等"],
    sources: [
      { label: "OpenAI · Error codes", url: "https://developers.openai.com/api/docs/guides/error-codes/" },
      { label: "OpenAI · Rate limits", url: "https://developers.openai.com/api/docs/guides/rate-limits/" }
    ],
    html: `
      <h2>先分类，再决定动作</h2>
      <table class="comparison-table">
        <thead><tr><th>状态</th><th>常见原因</th><th>处理方式</th></tr></thead>
        <tbody>
          <tr><td>400</td><td>请求结构、模型或参数不合法</td><td>修正请求，不应自动重试</td></tr>
          <tr><td>401 / 403</td><td>密钥、权限或地区限制</td><td>检查凭据与账户，不要循环重试</td></tr>
          <tr><td>404</td><td>路径或资源不存在</td><td>核对接口和模型 ID</td></tr>
          <tr><td>429</td><td>速率或额度限制</td><td>读取限流信息，指数退避</td></tr>
          <tr><td>5xx</td><td>服务端临时故障</td><td>有限次退避重试，准备降级</td></tr>
        </tbody>
      </table>
      <h2>重试需要边界</h2>
      <p>只重试可能恢复的失败。设置最大次数、带抖动的指数退避和总时限；尊重服务端返回的重试等待信息。不要对写操作无脑重试，除非具备幂等键或确认操作可安全重复。</p>
      <div class="code-block"><div class="code-header"><span>PSEUDOCODE</span><button class="copy-button" type="button">复制</button></div><pre><code>for attempt in 0..3:
  result = call_api()
  if result.ok:
    return result
  if not retryable(result.status):
    raise result.error
  wait = min(base * 2^attempt + random_jitter, max_delay)
  sleep(wait)
raise RetryExhausted
</code></pre></div>
      <h2>记录足够定位问题的信息</h2>
      <p>保留请求 ID、状态码、延迟、重试次数、模型与错误类型；不要记录完整密钥、敏感输入或未经脱敏的用户内容。把原始错误翻译成用户能理解的动作，但内部日志要保留技术细节。</p>
      <h2>降级不等于静默失败</h2>
      <p>可以切换到更轻的任务、稍后重试或展示上次可用结果，但要明确告知用户当前状态。静默返回空内容比显式失败更难排查。</p>
    `
  },
  {
    id: "ccswitch-intro",
    title: "CCSwitch 是什么：一个入口管理多套代理配置",
    description: "理解 CC Switch 的定位、能力边界，以及使用供应切换器前必须建立的备份习惯。",
    category: "ccswitch",
    tag: "入门",
    read: 5,
    date: "2026-12-07",
    featured: true,
    keywords: ["CCSwitch", "cc-switch", "Claude Code", "Codex", "供应商"],
    sources: [
      { label: "CC Switch · GitHub", url: "https://github.com/farion1231/cc-switch" },
      { label: "CC Switch · 官网", url: "https://ccswitch.io/" }
    ],
    html: `
      <h2>它解决的是“配置切换”问题</h2>
      <p><a href="https://github.com/farion1231/cc-switch" target="_blank" rel="noreferrer">CC Switch</a> 是一款跨平台桌面工具，用于集中管理 Claude Code、Codex、OpenCode 等代理工具的供应商配置与切换。它适合同时使用多个模型提供方、套餐或本地代理的人。</p>
      <div class="callout"><span class="callout-icon">i</span><p>本文使用 CC Switch 指代 <code>farion1231/cc-switch</code> 项目。名称相同或相近的工具很多，安装前请核对仓库所有者与官网域名。</p></div>
      <h2>它通常不做什么</h2>
      <ul>
        <li>不会让不兼容的 API 自动变成完整兼容。</li>
        <li>不会替你验证供应商的数据政策、稳定性和计费。</li>
        <li>不会保证第三方模型具备与原生模型相同的工具调用能力。</li>
        <li>不能替代备份、密钥管理和故障排查。</li>
      </ul>
      <h2>适合谁使用</h2>
      <p>如果你经常在“官方账号、中转服务、本地代理、不同项目配置”之间手改文件，CC Switch 能减少重复劳动。如果只有一套稳定配置，并且很少切换，直接维护配置文件可能更简单、更透明。</p>
      <h2>使用前的三个准备</h2>
      <ol class="step-list">
        <li>从官方仓库 Release 或官网获取安装包，核对来源。</li>
        <li>备份当前 Claude Code 和 Codex 的用户配置。</li>
        <li>为每个供应商使用独立密钥，记录用途和预算。</li>
      </ol>
      <h2>核心心智模型</h2>
      <p>CC Switch 管理的是“配置快照”和“当前激活项”。切换动作会改变目标工具读取到的用户级设置；因此切换后必须通过版本信息、模型响应或测试请求确认实际生效。不要把界面上的“已选择”当成运行时已经就绪。</p>
    `
  },
  {
    id: "ccswitch-workflow",
    title: "CCSwitch 实战：安全添加与切换供应商",
    description: "从备份、录入、测试到切换与回滚，建立不会把自己锁在错误配置里的流程。",
    category: "ccswitch",
    tag: "操作",
    read: 7,
    date: "2026-12-06",
    keywords: ["CCSwitch", "供应商", "Base URL", "API Key", "回滚"],
    sources: [
      { label: "CC Switch · GitHub", url: "https://github.com/farion1231/cc-switch" },
      { label: "CC Switch · Releases", url: "https://github.com/farion1231/cc-switch/releases" }
    ],
    html: `
      <h2>切换前先留退路</h2>
      <p>不同版本管理不同工具的配置路径，界面也可能调整。操作前先备份当前已经工作的配置与认证状态，并记录原供应商名称、模型名和基础地址。</p>
      <div class="code-block"><div class="code-header"><span>POWERSHELL · 示例</span><button class="copy-button" type="button">复制</button></div><pre><code>$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path $env:USERPROFILE "cc-switch-backup-$stamp"
New-Item -ItemType Directory -Path $backup | Out-Null
Copy-Item -Path "$env:USERPROFILE\.codex" -Destination $backup -Recurse -ErrorAction SilentlyContinue
Copy-Item -Path "$env:USERPROFILE\.claude" -Destination $backup -Recurse -ErrorAction SilentlyContinue
Write-Output "Backup: $backup"
</code></pre></div>
      <p>备份可能包含密钥，必须保存在受保护的位置，不要同步到公开网盘或提交进 Git。</p>
      <h2>推荐的添加顺序</h2>
      <ol class="step-list">
        <li>从供应商文档收集准确的 API 协议、Base URL 和认证方式。</li>
        <li>在 CC Switch 中新建独立配置，名称包含供应商与用途。</li>
        <li>录入密钥后，先点击测试或发送最小请求。</li>
        <li>确认返回内容、延迟与错误信息，再激活配置。</li>
        <li>重启目标工具或新开会话，避免旧进程继续读取旧配置。</li>
        <li>在真实工具中执行一条小任务，验证工具调用、文件访问和模型名称。</li>
      </ol>
      <h2>一条小任务比“连接成功”更可靠</h2>
      <div class="code-block"><div class="code-header"><span>TEST PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>请不要修改文件。读取当前目录名，然后回答：
1. 当前目录名；
2. 你被配置使用的模型名称；
3. 你是否可以读取文件。

如果无法读取文件，请明确说明限制，不要猜测。</code></pre></div>
      <h2>配置命名要保守</h2>
      <p>使用“provider-purpose-env”之类的明确名称，例如 <code>relay-codex-dev</code>，避免“test2-final-new”。切换出错时，清楚的名称能显著缩短恢复时间。</p>
      <h2>回滚顺序</h2>
      <p>先切回已验证的配置；如果界面本身异常，则关闭相关工具与 CC Switch，再恢复备份。不要同时修改供应商、模型和网络代理，否则很难判断哪一处导致失败。</p>
    `
  },
  {
    id: "ccswitch-troubleshooting",
    title: "CCSwitch 故障排查：不生效、401 与工具调用异常",
    description: "按配置层、认证层、网络层和模型能力层逐层定位，避免反复重装。",
    category: "ccswitch",
    tag: "排障",
    read: 6,
    date: "2026-12-05",
    keywords: ["CCSwitch", "401", "配置不生效", "工具调用", "代理"],
    sources: [
      { label: "CC Switch · Issues", url: "https://github.com/farion1231/cc-switch/issues" }
    ],
    html: `
      <h2>先做“最小变化”检查</h2>
      <p>一次只改一个变量：先确认当前配置，再测试网络与认证，最后测试真实代理任务。不要在未知状态下同时更换模型、Base URL、代理和密钥。</p>
      <table class="comparison-table">
        <thead><tr><th>现象</th><th>优先检查</th><th>常见原因</th></tr></thead>
        <tbody>
          <tr><td>切了但仍是旧模型</td><td>进程、会话、配置文件</td><td>工具未重启，或写入的不是同一用户目录</td></tr>
          <tr><td>401 / 403</td><td>Key、账户、权限</td><td>空格、过期密钥、计费或地区限制</td></tr>
          <tr><td>404</td><td>Base URL 与接口路径</td><td>多写或漏写 <code>/v1</code>，协议不匹配</td></tr>
          <tr><td>429</td><td>限流与额度</td><td>并发过高、套餐额度耗尽</td></tr>
          <tr><td>能聊天但不能改代码</td><td>模型/代理能力</td><td>未兼容工具调用、流式或代理协议</td></tr>
          <tr><td>WSL 与 Windows 不一致</td><td>各自用户目录</td><td>两个系统读取不同配置文件</td></tr>
        </tbody>
      </table>
      <h2>配置为什么“看起来切换了”</h2>
      <ol class="step-list">
        <li>完全退出 Codex 或 Claude Code 等目标工具，而不是只关当前会话。</li>
        <li>新开一个终端，再次读取版本和当前配置。</li>
        <li>确认应用在 Windows、macOS、WSL 或容器中读取的是哪一个用户目录。</li>
        <li>检查环境变量是否覆盖了 CC Switch 写入的配置。</li>
      </ol>
      <h2>不要只看 HTTP 200</h2>
      <p>供应商可能支持普通问答，却不完整支持代理所需的 Responses 协议、工具调用或流式事件。使用一条真实小任务验证，尤其是读文件、列目录和工具结果回传。</p>
      <div class="callout"><span class="callout-icon">!</span><p>第三方中转会接触你发送的代码与上下文。选择前阅读其日志、数据保留与计费政策；涉及公司代码或个人信息时，先获得组织授权。</p></div>
      <h2>收集可操作的信息</h2>
      <p>提交 Issue 前记录：操作系统、CC Switch 版本、目标工具版本、是否是 WSL、错误文本、复现步骤与已脱敏日志。不要公开完整密钥、内部 URL 或私有代码。</p>
    `
  },
  {
    id: "workflow-prompt",
    title: "提示词不是咒语：写出可靠的 AI 任务书",
    description: "用目标、上下文、约束、验收和输出格式，替代又长又空的角色设定。",
    category: "workflow",
    tag: "提示词",
    read: 5,
    date: "2026-12-04",
    keywords: ["提示词", "Prompt", "任务", "验收标准", "上下文"],
    sources: []
    ,
    html: `
      <h2>从“表现得好一点”到“交付什么”</h2>
      <p>提示词真正改变结果的地方，通常是它把隐含要求变成了可检查条件。模型不需要被反复告知“你是世界级专家”，需要知道要处理什么、不能碰什么、完成后如何判断。</p>
      <h2>五段式任务书</h2>
      <table class="comparison-table">
        <thead><tr><th>段落</th><th>要回答的问题</th></tr></thead>
        <tbody>
          <tr><td>目标</td><td>用户最终要得到什么结果？</td></tr>
          <tr><td>上下文</td><td>哪些文件、数据、限制和历史决策相关？</td></tr>
          <tr><td>约束</td><td>哪些行为、技术或范围不可改变？</td></tr>
          <tr><td>验收</td><td>什么证据能证明完成？</td></tr>
          <tr><td>输出</td><td>要直接修改、给方案，还是提供 diff 和测试结果？</td></tr>
        </tbody>
      </table>
      <h2>把“更好”改成可观察行为</h2>
      <p>“文案更专业”很难验证；“不超过 80 字、避免感叹号、保留产品名、先写收益再写动作”就能直接检查。对于代码任务，用测试、类型检查、构建或实际交互替代主观评价。</p>
      <h2>上下文给参考，不给倾倒</h2>
      <p>相关文件比整个仓库更有效，具体错误比“不能运行”更有效。先用搜索缩小范围，再把最接近问题的事实交给模型。长上下文不是精准上下文的替代品。</p>
      <div class="callout"><span class="callout-icon">i</span><p>如果你无法写出验收标准，通常说明需求还没想清楚。先和用户确认成功是什么样子，再让 AI 开始执行。</p></div>
      <h2>迭代时保留有效差异</h2>
      <p>每次只改变一个关键变量，记录输入与结果。把真正有效的约束沉淀到项目 AGENTS.md 或团队模板，而不是散落在几十个聊天窗口中。</p>
    `
  },
  {
    id: "workflow-review",
    title: "AI 代码审查：先看风险，再看风格",
    description: "用一套优先级明确的检查表，审查代理生成的代码与配置改动。",
    category: "workflow",
    tag: "审查",
    read: 6,
    date: "2026-12-03",
    keywords: ["代码审查", "diff", "安全", "测试", "风险"],
    sources: []
    ,
    html: `
      <h2>不要从缩进开始看</h2>
      <p>AI 生成的代码往往“看起来完整”，风险更容易藏在行为边界。审查顺序应当是：需求是否满足、数据与权限是否安全、错误路径是否可靠、测试是否真的覆盖、最后才是命名与风格。</p>
      <h2>第一轮：范围和意图</h2>
      <ul>
        <li>diff 中是否有与任务无关的改动？</li>
        <li>是否修改了公共接口、数据格式或默认行为？</li>
        <li>“完成”的描述是否有实际证据支持？</li>
        <li>是否误提交生成文件、日志、密钥或本地配置？</li>
      </ul>
      <h2>第二轮：失败路径</h2>
      <ol class="step-list">
        <li>输入为空、过大或格式错误时会怎样？</li>
        <li>网络超时、重复提交、部分成功如何处理？</li>
        <li>重试是否可能造成重复写入或重复计费？</li>
        <li>错误是否暴露了内部路径、堆栈或敏感数据？</li>
        <li>用户是否得到清楚的下一步，而不是只有“出错了”？</li>
      </ol>
      <h2>第三轮：测试质量</h2>
      <p>检查测试是否断言了用户可见行为，而不是只确保代码不抛异常。一个永远为真的快照、一个 mock 掉全部关键逻辑的测试，都可能带来虚假的安全感。</p>
      <div class="callout"><span class="callout-icon">!</span><p>代理说“测试通过”不等于相关测试被执行。亲自确认命令、退出码、测试数量和失败是否为 0；必要时手动复现关键路径。</p></div>
      <h2>用问题驱动审查</h2>
      <div class="code-block"><div class="code-header"><span>REVIEW PROMPT</span><button class="copy-button" type="button">复制</button></div><pre><code>请审查当前工作区相对主分支的改动。
按以下顺序列出真实问题：
1. 数据丢失、安全问题或不可逆行为；
2. 功能错误与边界条件；
3. 缺失测试或验证强度不足；
4. 可维护性问题。

不要为了凑数量提出纯风格意见。每个问题给出文件、行为、复现方式与最小修复建议。</code></pre></div>
    `
  },
  {
    id: "workflow-notes",
    title: "把一次成功，沉淀成下一次可复用的笔记",
    description: "用场景、输入、步骤、结果和偏差五部分记录 AI 实践，避免只收藏工具名。",
    category: "workflow",
    tag: "复盘",
    read: 4,
    date: "2026-12-02",
    keywords: ["笔记", "复盘", "知识管理", "模板", "学习"],
    sources: []
    ,
    html: `
      <h2>收藏不是学习</h2>
      <p>一条有价值的笔记，应该让未来的你能重新完成任务。只保存链接和“这个工具很好用”，下次仍然要重新摸索。</p>
      <h2>五部分模板</h2>
      <div class="code-block"><div class="code-header"><span>NOTE.md</span><button class="copy-button" type="button">复制</button></div><pre><code># 场景
我要解决的具体问题：

# 输入
用到的文件、数据、账号与前提：

# 步骤
1.
2.
3.

# 结果与证据
看到的输出、测试、截图或指标：

# 偏差与边界
哪里和预期不同、什么情况下不适用：

# 下一次的起点
可以复用的命令、提示词或模板：
</code></pre></div>
      <h2>先写偏差</h2>
      <p>最容易丢失的是“为什么一开始没成功”。记录失败分支、错误信息和纠正动作，往往比再复制一遍官方步骤更有价值。</p>
      <h2>笔记要能验证</h2>
      <p>把命令、版本、链接和日期放在一起。涉及模型、API 或工具界面时，明确记录当时版本，因为配置名称和默认行为会变化。</p>
      <div class="callout"><span class="callout-icon">i</span><p>一条笔记是否值得发布，可以用这个标准判断：另一位有基础的人能否按它得到接近的结果，并知道哪里可能失败。</p></div>
    `
  },
  {
    id: "workflow-deploy",
    title: "静态知识站部署到 GitHub Pages",
    description: "从仓库结构、Pages 设置到发布检查，理解本站如何持续更新。",
    category: "github",
    tag: "部署",
    read: 6,
    date: "2026-12-01",
    keywords: ["GitHub Pages", "部署", "静态网站", "GitHub Actions", "域名"],
    sources: [
      { label: "GitHub · Pages", url: "https://docs.github.com/en/pages" },
      { label: "GitHub · Custom domains", url: "https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site" }
    ],
    html: `
      <h2>为什么用静态站</h2>
      <p>知识笔记以内容为主，不需要数据库和服务器。纯静态文件部署简单、加载快、维护成本低，也适合用 Git 管理每次修改。</p>
      <h2>仓库最小结构</h2>
      <div class="code-block"><div class="code-header"><span>PROJECT</span><button class="copy-button" type="button">复制</button></div><pre><code>applicableai.notes/
├── index.html
├── 404.html
├── assets/
│   ├── styles.css
│   ├── app.js
│   └── content.js
├── .github/workflows/pages.yml
└── .nojekyll
</code></pre></div>
      <h2>发布流程</h2>
      <ol class="step-list">
        <li>在 GitHub 创建公开仓库，将站点文件推到 <code>main</code>。</li>
        <li>打开 Settings → Pages，将 Source 设为 GitHub Actions。</li>
        <li>等待 Pages 工作流完成，访问生成的 <code>github.io</code> 地址。</li>
        <li>之后每次推送都会重新发布。</li>
      </ol>
      <h2>自定义域名</h2>
      <p>如果使用独立域名，在 Pages 设置中填写域名，并按 GitHub 给出的值配置 DNS。仓库加入 <code>CNAME</code> 后，不要随意删除。启用 HTTPS 前先确认 DNS 已生效。</p>
      <div class="callout"><span class="callout-icon">!</span><p>用户页与项目页的路径不同。使用项目页时，站内资源最好使用相对路径，例如 <code>./assets/app.js</code>，避免把 <code>/assets</code> 错误指向账号根目录。</p></div>
      <h2>发布检查</h2>
      <ul>
        <li>首页在手机宽度无横向溢出。</li>
        <li>刷新文章深链接不会得到 404。</li>
        <li>所有内部锚点、代码复制和搜索可用。</li>
        <li>仓库里没有密钥、个人路径和构建缓存。</li>
        <li>Pages 工作流和最终 URL 都可公开访问。</li>
      </ul>
    `
  }
];
