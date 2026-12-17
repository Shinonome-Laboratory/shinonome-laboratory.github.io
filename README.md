<div align="center">

<h1>🌅 Shinonome Site <code>多语言个人主页框架</code></h1>

<p><b>A four-language personal website template</b> — static HTML in English, 日本語, Tiếng Việt and 中文, with a print-ready one-page CV</p>

<p><img src="https://img.shields.io/badge/build-none%20·%20static%20HTML-e34f26" alt="static HTML"> <img src="https://img.shields.io/badge/frontend-Vanilla%20JS-c9a400" alt="frontend Vanilla JS"> <img src="https://img.shields.io/badge/deploy-GitHub%20Pages-222222" alt="deploy GitHub Pages"> <img src="https://img.shields.io/badge/i18n-English%20%7C%20日本語%20%7C%20Tiếng%20Việt%20%7C%20中文-2ea44f" alt="i18n English | 日本語 | Tiếng Việt | 中文"> <img src="https://img.shields.io/badge/CV-A4%20·%201%20page-6e6597" alt="CV A4 1 page"> <img src="https://img.shields.io/badge/dependencies-0-b3263e" alt="dependencies 0"></p>

<p><a href="https://github.com/Shinonome-Laboratory/shinonome-laboratory.github.io/actions/workflows/pages/pages-build-deployment"><img src="https://github.com/Shinonome-Laboratory/shinonome-laboratory.github.io/actions/workflows/pages/pages-build-deployment/badge.svg" alt="pages-build-deployment"></a>
<a href="https://shinonome-laboratory.github.io/"><img src="https://img.shields.io/badge/live-shinonome--laboratory.github.io-ff4d6d" alt="live page"></a></p>

<img src="docs/preview.jpg" alt="Site layout preview" width="820">

</div>

<details open>
<summary><b>🇨🇳 中文</b></summary>

### 简介

一个四语种的个人主页框架：纯静态 HTML，用于展示个人经历、研究与项目，并附带一份可直接导出 PDF 的一页简历。部署到 GitHub Pages 即可使用。

- **四种语言**：右上角切换 English、日本語、Tiếng Việt、中文，默认显示英语；切换后浏览其他页面时会保持所选语言。
- **四个标签页**：首页、项目、简历、关于我。
- **简历可导出 PDF**：「简历」页点击「下载 PDF」即可打印成一页 A4，四种语言均适用。
- **自适应**：电脑和手机均可正常浏览，始终使用浅色配色。
- **零依赖**：纯 HTML、CSS 和少量 JavaScript，无需构建步骤。

### 页面

| 页面 | 文件 | 内容 |
|---|---|---|
| 首页 | `index.html` | 自我介绍、照片、近况、代表项目 |
| 项目 | `projects.html` | 研究与项目，每项可附示意图或截图 |
| 简历 | `cv.html` | 简历，可导出一页 A4 PDF |
| 关于我 | `about.html` | 经历、教育背景、研究理念、兴趣爱好 |

### 多语言的实现

每段文字写成四个相邻的元素，分别带 `lang="en"`、`lang="ja"`、`lang="vi"`、`lang="zh-CN"`。页面只显示当前语言的那一个：

```html
<h2><span lang="zh-CN">经历</span><span lang="ja">経歴</span><span lang="en">Experience</span><span lang="vi">Kinh nghiệm</span></h2>
```

- 不需要翻译的内容（邮箱、项目名、论文标题等）不加 `lang`，所有语言下都会显示。
- 浏览器标签的标题写在每个文件 `<html>` 的 `data-title-*` 属性里。
- 在网址后加 `?lang=en`、`?lang=ja`、`?lang=vi` 或 `?lang=zh`，可直接打开指定语言，例如 `https://shinonome-laboratory.github.io/cv.html?lang=ja`。

### 修改内容

- 修改文字时，四种语言一起改。
- 顶部导航和页脚在四个页面中各有一份，修改姓名或联系方式时需要同时修改四个文件。
- **照片**：替换 `assets/img/me.jpg`。
- **项目示意图**：替换 `assets/img/` 中对应的 SVG，或换成真实截图。
- **新增项目**：在 `projects.html` 中复制一段 `<article class="proj" id="…">`，修改 `id` 和内容。

### 简历 PDF

打印样式写在 `assets/style.css` 的 `@media print` 中：打印时导航、页脚和按钮会隐藏，简历改为一页 A4 的两栏排版：页头为姓名、定位、联系方式和照片；左侧栏为概要、技能、语言、证书；右侧主栏为经历、教育、论文。为控制在一页内，部分次要内容（带 `class="np"` 的要点、研究详情和研究工具）只在网页上显示，打印时自动省略。四种语言的字号、行距和打印时显示哪些要点分别单独设定（见 `style.css` 中的 `LANG-TUNING` 段，要点按 `data-g` 分组），左右两栏会自动撑满到页面底部，并避免段落最后一行只剩一两个字。内容增加后，建议重新导出四种语言各检查一次是否仍为一页。

### 目录结构

```
index.html        首页
about.html        关于我
projects.html     项目
cv.html           简历
assets/
  style.css       全站样式（含打印样式）
  site.js         语言切换
  img/            照片与项目示意图
docs/
  preview.jpg     README 预览图
```

### 部署

将仓库命名为 `<用户名>.github.io`，GitHub Pages 会自动从 `main` 分支的根目录发布，推送修改后一两分钟内网站即会更新。也可以用其他仓库名，在仓库的 Settings → Pages 中选择从 `main` 分支发布。

</details>

<details>
<summary><b>🇬🇧 English</b></summary>

### Overview

A four-language personal website template in plain static HTML. It presents a background, research and projects, and includes a one-page CV that exports straight to PDF. Deploy it to GitHub Pages and it is ready to use.

- **Four languages**: switch between English, 日本語, Tiếng Việt and 中文 in the top-right corner. English is the default, and the chosen language carries over to other pages.
- **Four tabs**: Home, Projects, CV and About.
- **PDF export**: click "Download PDF" on the CV page to print it on a single A4 page, in every language.
- **Responsive**: works on desktop and mobile, always in the light colour scheme.
- **Zero dependencies**: plain HTML, CSS and a little JavaScript, with no build step.

### Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Introduction, photo, current focus, selected projects |
| Projects | `projects.html` | Research and projects, each with an optional illustration or screenshot |
| CV | `cv.html` | CV that exports to a one-page A4 PDF |
| About | `about.html` | Background, education, research motivation, interests |

### How the languages work

Each piece of text is written as four sibling elements tagged `lang="en"`, `lang="ja"`, `lang="vi"` and `lang="zh-CN"`. Only the one for the current language is shown:

```html
<h2><span lang="zh-CN">经历</span><span lang="ja">経歴</span><span lang="en">Experience</span><span lang="vi">Kinh nghiệm</span></h2>
```

- Content that needs no translation (email, project names, paper titles and so on) has no `lang` and shows in every language.
- Browser tab titles live in the `data-title-*` attributes on each file's `<html>` element.
- Add `?lang=en`, `?lang=ja`, `?lang=vi` or `?lang=zh` to a URL to open it in that language, for example `https://shinonome-laboratory.github.io/cv.html?lang=ja`.

### Editing

- Update all four languages together when changing text.
- The top navigation and footer are repeated in all four pages, so a change to the name or contact details must be made in all four files.
- **Photo**: replace `assets/img/me.jpg`.
- **Project illustrations**: replace the matching SVG in `assets/img/`, or swap in a real screenshot.
- **New project**: copy an `<article class="proj" id="…">` block in `projects.html` and change its `id` and content.

### CV PDF

Print styles live in the `@media print` block of `assets/style.css`. When printing, the navigation, footer and buttons are hidden and the CV switches to a one-page, two-column A4 layout: a header with name, title, contact details and photo; a sidebar with summary, skills, languages and certifications; and a main column with experience, education and publications. To keep it to one page, some secondary details (bullets marked `class="np"`, research details and the research tools list) appear only on the website and are left out of the printout. Type size, line height and which details are printed are tuned separately for each language (see the `LANG-TUNING` block in `style.css`; details are grouped with `data-g`). Both columns stretch to the bottom of the page, and lines are wrapped so no paragraph ends with a one- or two-character line. After adding content, re-export each language to confirm it still fits on one page.

### Project layout

```
index.html        Home
about.html        About
projects.html     Projects
cv.html           CV
assets/
  style.css       Site styles (including print styles)
  site.js         Language switching
  img/            Photo and project illustrations
docs/
  preview.jpg     README preview image
```

### Deployment

Name the repository `<username>.github.io` and GitHub Pages publishes it automatically from the root of the `main` branch; changes go live within a minute or two of a push. Any other repository name also works: choose the `main` branch under Settings → Pages.

</details>

<details>
<summary><b>🇯🇵 日本語</b></summary>

### 概要

4 言語対応の個人ウェブサイト用フレームワークです。静的 HTML だけで構成され、経歴・研究・プロジェクトの紹介と、PDF にそのまま書き出せる 1 ページの履歴書を備えています。GitHub Pages にデプロイすればすぐに使えます。

- **4 言語対応**：右上で English、日本語、Tiếng Việt、中文 を切り替えられます。既定は英語で、選んだ言語はほかのページに移動しても保持されます。
- **4 つのタブ**：ホーム、プロジェクト、履歴書、プロフィール。
- **PDF 書き出し**：履歴書ページの「PDF をダウンロード」から A4 1 ページで印刷できます（全言語共通）。
- **レスポンシブ**：PC とスマートフォンの両方に対応し、常にライトカラーで表示します。
- **依存ゼロ**：HTML、CSS と少量の JavaScript のみで、ビルドは不要です。

### ページ構成

| ページ | ファイル | 内容 |
|---|---|---|
| ホーム | `index.html` | 自己紹介、写真、近況、主なプロジェクト |
| プロジェクト | `projects.html` | 研究とプロジェクト（イメージ図やスクリーンショットを添付可能） |
| 履歴書 | `cv.html` | 履歴書。A4 1 ページの PDF に書き出し可能 |
| プロフィール | `about.html` | 経歴、学歴、研究への思い、趣味 |

### 多言語の仕組み

各テキストは `lang="en"`、`lang="ja"`、`lang="vi"`、`lang="zh-CN"` を付けた 4 つの隣接要素として書かれており、現在の言語の要素だけが表示されます。

```html
<h2><span lang="zh-CN">经历</span><span lang="ja">経歴</span><span lang="en">Experience</span><span lang="vi">Kinh nghiệm</span></h2>
```

- 翻訳が不要な内容（メールアドレス、プロジェクト名、論文タイトルなど）には `lang` を付けず、すべての言語で表示されます。
- ブラウザのタブに表示されるタイトルは、各ファイルの `<html>` 要素の `data-title-*` 属性にあります。
- URL の末尾に `?lang=en`、`?lang=ja`、`?lang=vi`、`?lang=zh` を付けると、その言語で直接開けます。例：`https://shinonome-laboratory.github.io/cv.html?lang=ja`

### 内容の編集

- テキストを変更するときは、4 言語をまとめて更新してください。
- 上部のナビゲーションとフッターは 4 ページそれぞれにあるため、氏名や連絡先を変える場合は 4 つのファイルすべてを修正します。
- **写真**：`assets/img/me.jpg` を差し替えます。
- **プロジェクトのイメージ図**：`assets/img/` 内の対応する SVG を差し替えるか、実際のスクリーンショットに置き換えます。
- **プロジェクトの追加**：`projects.html` の `<article class="proj" id="…">` を 1 ブロック複製し、`id` と内容を書き換えます。

### 履歴書 PDF

印刷用スタイルは `assets/style.css` の `@media print` にあります。印刷時はナビゲーション、フッター、ボタンが非表示になり、履歴書は A4 1 ページの 2 段組みに切り替わります。ヘッダーに氏名、肩書き、連絡先、写真、左サイドバーに概要、スキル、言語、資格、右のメイン欄に経歴、学歴、論文を配置します。1 ページに収めるため、一部の補足情報（`class="np"` の項目、研究の詳細、研究用ツール）はウェブ上にのみ表示され、印刷時は省略されます。文字サイズ、行間、印刷時に表示する項目は言語ごとに個別に調整しています（`style.css` の `LANG-TUNING` 部分、項目は `data-g` でグループ化）。左右の欄はページ下端まで伸び、段落の最終行が 1〜2 文字だけにならないよう改行を調整しています。内容を追加したら、4 言語それぞれを書き出して 1 ページに収まっているか確認してください。

### ディレクトリ構成

```
index.html        ホーム
about.html        プロフィール
projects.html     プロジェクト
cv.html           履歴書
assets/
  style.css       サイト全体のスタイル（印刷用を含む）
  site.js         言語切り替え
  img/            写真とプロジェクトのイメージ図
docs/
  preview.jpg     README 用プレビュー画像
```

### デプロイ

リポジトリ名を `<ユーザー名>.github.io` にすると、GitHub Pages が `main` ブランチのルートから自動的に公開し、push 後 1〜2 分でサイトに反映されます。ほかのリポジトリ名でも、Settings → Pages で `main` ブランチを選べば公開できます。

</details>
