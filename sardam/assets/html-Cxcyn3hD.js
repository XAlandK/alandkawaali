import{S as e,c as t,d as n,l as r,n as i,s as a,u as o,v as s}from"./index-DINL73u8.js";var c=`sardam-exam-studio`;function l(l,{css:u=``,fontCss:d=``,logoSrc:f=``,mathml:p=null}={}){let m=t(l.settings),h=s[l.settings.pageSize]||s.letter,g=r(l,{math:p||(e=>`<code>${a(e)}</code>`)}),_=JSON.stringify(l).replace(/</g,`\\u003c`);return`<!doctype html>
<html lang="${l.settings.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="generator" content="Sardam Exam Studio">
<title>${a(e(l))}</title>
<style>
${i(l.settings.font)}
${d}
${u}
html { background: #e9edf2; }
body { margin: 0; padding: 24px 12px; }
.sheet { width: ${h.width}pt; min-height: ${h.height}pt; margin: 0 auto; padding: 0.5in; display: flex; flex-direction: column; box-shadow: 0 2px 14px rgb(0 0 0 / 16%); }
.sheet .flow { flex: 1; }
.sheet .pf { margin-top: 14pt; }
.sheet .page-break { break-after: page; }
.sheet math { font-size: 1.15em; }
@media screen and (max-width: 860px) {
  body { padding: 0; }
  .sheet { width: auto; min-height: 0; padding: 18px 14px; box-shadow: none; }
}
@page { size: ${h.width}pt ${h.height}pt; margin: 0.5in; }
@media print {
  html { background: none; }
  body { padding: 0; }
  .sheet { width: auto; min-height: 0; padding: 0; box-shadow: none; }
}
</style>
<script type="application/json" id="${c}">${_}<\/script>
</head>
<body>
<div class="sheet ${a(m.className)}" style="${a(m.style)}">
<div class="flow">${n(l,{logoSrc:f})}<div class="pbody" dir="${m.dir}">${g}</div></div>
${o(l)}
</div>
</body>
</html>
`}export{c as EMBED_ID,l as exportHtml};