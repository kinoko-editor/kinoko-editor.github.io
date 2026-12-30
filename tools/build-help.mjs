// アプリ同梱の説明書（sumi/help/help.md）から、サイトのhelp.htmlを作る。
// 使い方: node tools/build-help.mjs ../sumi
import { readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { resolve } from "node:path"

const sumi = resolve(process.argv[2] ?? "../sumi")
const { marked } = await import(new URL("file:///" + createRequire(sumi + "/src/Sumi.Web/package.json").resolve("marked")))
const body = marked.parse(readFileSync(sumi + "/help/help.md", "utf8"))
  .replaceAll("<table>", '<div class="table"><table>').replaceAll("</table>", "</table></div>")
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8")
const header = index.match(/<a class="skip"[\s\S]*?<\/header>/)[0].replace(/href="#(?!main")/g, 'href="./#')
const footer = index.match(/<footer>[\s\S]*?<\/footer>/)[0]
writeFileSync(new URL("../help.html", import.meta.url), `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>使い方 | Sumi Editor - 澄エディタ</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
${header}
<main id="main" class="wrap help">
${body}</main>
${footer}
</body>
</html>
`)
