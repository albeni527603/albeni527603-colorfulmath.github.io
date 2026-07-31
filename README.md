# رەڭدار ماتېماتىكا (colorfulmath)

本仓库是一个静态的单页互动界面（Uyghur 维吾尔语界面），用于做彩色的数学练习与答题。

## 简介
- 项目语言：HTML/CSS（单文件页面），运行在浏览器中。
- 目标：提供一个适合维吾尔语使用者的数学练习界面，包含交互、动画与音效提示。

## 我做了哪些改动（improve/readme-and-assets 分支）
- 添加了音效支持（AudioManager），并把音效初始化逻辑加入页面。音效来源说明见下。
- 在页面头部增加了 meta description 与 Open Graph 标签，添加了 favicon（SVG）。
- 在页面中放置了音效切换按钮（右上角），默认静音状态会保存在浏览器 localStorage。
- README 已改为中/英混合说明，便于贡献。

## 本地运行
1. 克隆仓库并切换到分支（或直接在仓库页面查看）：
   git clone https://github.com/albeni527603/albeni527603-colorfulmath.github.io.git
   cd albeni527603-colorfulmath.github.io

2. 在本地简单启动一个静态服务器（推荐）:
   python3 -m http.server 8000
   然后在浏览器打开 `http://localhost:8000`

3. 也可以直接打开 `index.html`：某些浏览器对本地字体/资源有限制，建议使用本地静态服务器查看。

## 声音控制
- 页面右上角有一个音效按钮（喇叭图标），点击可切换静音/开声。
- 音效文件目前引用自 Google Actions 音效库（公共资源），如果你有更合适的音效文件，请把它们放到 `assets/sounds/` 并在 `assets/js/init-audio.js` 中修改对应 URL。

## 如果你想继续改进（建议）
- 将内联 CSS 拆分到 styles.css（可做，我可以在 PR 中完成），便于维护与主题定制。
- 压缩并替换 `logo.jpg` 为 WebP 或压缩 JPG 以减少页面加载时间。
- 增加一个简单的构建流程（比如 GitHub Actions），自动压缩图片并在每次推送时运行检查。

## 许可
建议使用 MIT 许可证。若你同意，我可以在仓库中添加 `LICENSE` 文件。

## 声音来源
当前音效示例来自 Google Actions sound library（用于示例，若需更换请告知）：
- click / beep: https://actions.google.com/sounds/v1/alarms/beep_short.ogg
- correct: https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg
- incorrect: https://actions.google.com/sounds/v1/cartoon/slide_whistle_to_drum_hit.ogg
- success: https://actions.google.com/sounds/v1/cartoon/large_bell.ogg

---

如果你确认我可以继续（比如：替换 logo 为压缩版、把 CSS 拆分到外部文件并创建 PR），请回复我继续的指示。我将提交改动并创建 Pull Request 供你审阅。