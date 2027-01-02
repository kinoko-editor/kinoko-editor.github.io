// アプリ同梱の説明書（kinoko/help）から、サイトのhelp.html（Windows版）とhelp-mac.html（Mac版）を作る。
// 使い方: node tools/build-help.mjs ../kinoko
import { readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { resolve } from "node:path"

const app = resolve(process.argv[2] ?? "../kinoko")
const { marked } = await import(new URL("file:///" + createRequire(app + "/src/Kinoko.Web/package.json").resolve("marked")))
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8")
for (const [file, name, other] of [["help", "Windows版", '<a href="help-mac.html">Mac版の使い方</a>'], ["help-mac", "Mac版", '<a href="help.html">Windows版の使い方</a>']]) {
const body = marked.parse(readFileSync(`${app}/help/${file}.md`, "utf8"))
  .replaceAll("<table>", '<div class="table"><table>').replaceAll("</table>", "</table></div>")
  .replace("<h3>ダブルクリックで開けるようにする</h3>", '<h3 id="open-with">ダブルクリックで開けるようにする</h3>') // トップからのリンク先
  .replace("<h2>新しい版に更新する</h2>", '<h2 id="update">新しい版に更新する</h2>')
  .replace("</h1>", `</h1>\n<p>このページは${name}の説明です。${other}もあります。</p>`)
const header = index.match(/<a class="skip"[\s\S]*?<\/header>/)[0].replace(/href="#(?!main")/g, 'href="./#')
const style = index.match(/<link rel="stylesheet"[^>]*>/)[0]
const footer = index.match(/<footer>[\s\S]*?<\/footer>/)[0]
writeFileSync(new URL(`../${file}.html`, import.meta.url), `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>使い方（${name}） | Kinoko Editor - キノコエディタ</title>
<meta name="description" content="Kinoko Editor（キノコエディタ）${name}の使い方。文書の開き方と保存、3つのモード、検索と置換、印刷とPDF、新しい版への更新、困ったときの対処を説明します。">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Kinoko Editor - キノコエディタ">
<meta property="og:locale" content="ja_JP">
<meta property="og:title" content="使い方（${name}） | Kinoko Editor - キノコエディタ">
<meta property="og:description" content="Kinoko Editor（キノコエディタ）${name}の使い方。文書の開き方と保存、3つのモード、検索と置換、印刷とPDF、新しい版への更新、困ったときの対処を説明します。">
<meta property="og:url" content="https://kinoko-editor.github.io/${file}.html">
<meta property="og:image" content="https://kinoko-editor.github.io/images/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="キノコのアイコンと、流れ図を表示したKinoko Editorの閲覧の画面">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
${style}
</head>
<body>
${header}
<main id="main" class="wrap help">
${body}</main>
${footer}
</body>
</html>
`)
}
