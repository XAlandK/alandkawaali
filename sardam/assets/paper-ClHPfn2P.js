var e=`/* The exam paper itself. The editor, print and the PDF export all use these rules, so what a
   lecturer sees while typing is what comes out. Sizes are in points and inches like Word. */

@counter-style arabic-letters {
  system: alphabetic;
  symbols: "أ" "ب" "ج" "د" "هـ" "و" "ز" "ح" "ط" "ي";
  suffix: ". ";
}

.paper {
  --font-size: 14pt;
  --bidi-font: "Noto Sans Arabic";
  --qp: "Q";
  --qs: ":";
  --rule: 1.5px solid #000;
  color: #000;
  background: #fff;
  font-family: "SES Latin", "Tinos", var(--bidi-font), "Noto Sans Arabic", serif;
  font-size: var(--font-size);
  line-height: 1.32;
  font-kerning: normal;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.paper * { box-sizing: border-box; }

/* ---------- Header (always the English template, left to right) ---------- */

.ph {
  direction: ltr;
  font-family: "SES Latin", "Tinos", var(--bidi-font), "Noto Sans Arabic", serif;
  font-size: 14pt;
  font-weight: bold;
  line-height: 1.25;
  /* The template's header box is a little wider than the text column. */
  margin: 0 -0.15in 10pt;
}

.ph-box {
  border: var(--rule);
  padding: 5pt 7pt 7pt;
}

.ph-top {
  display: grid;
  /* One track per child, so the Ministry logo can sit beside the institute's own. */
  grid-auto-flow: column;
  grid-auto-columns: auto;
  justify-content: space-between;
  align-items: center;
  column-gap: 4pt;
  min-height: 0.95in;
}

.ph-left { white-space: pre-line; }

.ph-logo { width: 0.95in; height: 0.95in; }
.ph-logo2 { width: 1.2in; }
.ph-logo:empty { width: 0; }
.ph-logo img { width: 100%; height: 100%; object-fit: contain; display: block; }

.ph-group {
  align-self: stretch;
  display: flex;
  align-items: center;
  border-left: var(--rule);
  padding-left: 10pt;
  margin-left: 2pt;
}
.ph-group.empty { border-left: 0; padding: 0; margin: 0; }

.ph-circle {
  width: 0.78in;
  height: 0.78in;
  border: var(--rule);
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 50pt;
  font-weight: normal;
  line-height: 1;
}
.ph-circle > span { display: block; transform: translateY(2%); min-width: 0.5em; text-align: center; }

/* Lines stay on one line while there is room and wrap (never get cut) when there isn't. The
   institute lines and the exam lines are set smaller than the labels, as on the printed paper. */
.ph-left { white-space: pre-line; }
.ph-left,
.ph-right { font-size: 12pt; }
.ph-right { text-align: center; line-height: 1.55; padding-inline-end: 4pt; overflow-wrap: anywhere; }

/* Each box starts as wide as its label and value and shares the spare room (Subject most), so a
   long subject such as "Web Programming" gets the space it needs and wraps rather than being cut. */
.ph-fields {
  display: flex;
  gap: 9pt;
  margin-top: 7pt;
}

.ph-field {
  display: flex;
  align-items: stretch;
  border: 1px solid #000;
  /* min-width stays auto: no box gets narrower than its label and its longest word. */
  flex: 1.35 4 auto; /* Subject: gives way first when the line is full */
}
.ph-field:nth-child(2) { flex: 0.8 1 auto; }
.ph-field:nth-child(3) { flex: 1.2 1 auto; }
.ph-field:nth-child(4) { flex: 1.5 1 auto; }
/* Stage, date and time are short: they stay on one line and the subject makes room. */
.ph-field:not(:first-child) .val { white-space: nowrap; }

.ph-field .lbl,
.ph-name .lbl {
  display: flex;
  align-items: center;
  background: #d9d9d9;
  border-right: 1px solid #000;
  padding: 2pt 6pt;
  white-space: nowrap;
}

.ph-field .val {
  flex: 1;
  align-self: center;
  padding: 2pt 6pt;
  text-align: center;
  min-width: 2.2em;
  overflow-wrap: break-word;
  unicode-bidi: plaintext;
}

.ph-name {
  display: flex;
  border: 1px solid #000;
  border-top: 0;
  min-height: 1.8em;
}
.ph-name .lbl { padding: 3pt 10pt; }
.ph-name .val { flex: 1; }

/* ---------- Footer ---------- */

.pf {
  direction: ltr;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12pt;
  border: var(--rule);
  padding: 3pt 9pt;
  font-family: "SES Latin", "Tinos", var(--bidi-font), "Noto Sans Arabic", serif;
  font-size: 14pt;
  font-weight: bold;
  line-height: 1.3;
}
.pf [dir="auto"] { unicode-bidi: plaintext; }

/* ---------- Body ---------- */

.pbody { counter-reset: q; }
.paper.bold-text .pbody { font-weight: bold; }

.pbody p { margin: 0 0 3pt; min-height: 1.32em; }
.pbody h1 { font-size: 1.4em; margin: 6pt 0 4pt; }
.pbody h2 { font-size: 1.2em; margin: 6pt 0 4pt; }
.pbody h3 { font-size: 1.05em; margin: 5pt 0 3pt; }
.pbody sub, .pbody sup { font-size: 0.68em; line-height: 0; }
.pbody hr { border: 0; border-top: 1px solid #000; margin: 6pt 0; }

.q { margin: var(--q-space, 8pt) 0 5pt; }
.q[data-numbered="true"] { counter-increment: q; }
.q::after { content: ""; display: block; clear: both; }

.q-meta {
  float: right;
  margin-left: 14pt;
  font-weight: bold;
  white-space: nowrap;
  unicode-bidi: isolate;
}
.dir-rtl .q-meta { float: left; margin-left: 0; margin-right: 14pt; }

/* .pbody .q-title outranks the general .pbody p margin. */
.pbody .q-title { font-weight: bold; margin: 0 0 var(--title-space, 4pt); }
.q-content > :not(.q-title) { margin-inline-start: 0.22in; }

.pbody ol, .pbody ul { margin: 2pt 0 3pt; padding-inline-start: 1.7em; }
.pbody ol { list-style: decimal; }
.digits-eastern .pbody ol { list-style: arabic-indic; }
.paper .pbody ol[type="A"] { list-style-type: upper-alpha; }
.paper .pbody ol[type="a"] { list-style-type: lower-alpha; }
.paper .pbody ol[type="I"] { list-style-type: upper-roman; }
.paper .pbody ol[type="i"] { list-style-type: lower-roman; }
.pbody li { margin: 0; }
.pbody li + li { margin-top: var(--item-space, 4pt); }
.pbody li > p { margin: 0 0 2pt; }
.pbody li::marker { font-weight: inherit; }

.opts {
  --cols: 4;
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  column-gap: 10pt;
  row-gap: 1pt;
  margin: 2pt 0 5pt;
}
.opts[data-columns="1"] { --cols: 1; }
.opts[data-columns="2"] { --cols: 2; }
.opts[data-columns="3"] { --cols: 3; }
.opt { min-width: 0; overflow-wrap: anywhere; }
/* In right-to-left papers the letter stays at the start of its option, as Word places it, even
   when the answer begins with numbers or Latin text: "15 X 10² .A)". */
.dir-rtl .opt-l { unicode-bidi: isolate; }

.tbl {
  border-collapse: collapse;
  width: 100%;
  margin: 3pt 0 6pt;
  table-layout: fixed;
}
.tbl td, .tbl th {
  border: 1px solid #000;
  padding: 2pt 5pt;
  vertical-align: top;
  text-align: start;
}
.tbl th { background: #e6e6e6; font-weight: bold; }
.tbl[data-borders="false"] td, .tbl[data-borders="false"] th { border-color: transparent; background: none; }
.tbl p { margin: 0; }

.img { margin: 4pt 0 6pt; display: flex; justify-content: center; }
.img[data-align="start"] { justify-content: flex-start; }
.img[data-align="end"] { justify-content: flex-end; }
.img img { display: block; max-width: 100%; height: auto; }

.math { display: inline-block; direction: ltr; unicode-bidi: isolate; font-weight: normal; }
.math .ML__latex { font-size: 1em; }

.page-break { height: 0; }

/* Left-to-right stretches inside a Kurdish/Arabic line ("5 X 10³ * 3 X 10⁵"), and the reverse;
   see src/model/bidi.js. Embeddings (not isolates) so neighbouring stretches join up. */
.ltr-run { direction: ltr; unicode-bidi: embed; }
.rtl-run { direction: rtl; unicode-bidi: embed; }

/* ---------- Printed pages (print and PDF) ---------- */

.page {
  position: relative;
  background: #fff;
  overflow: hidden;
}
.page-body {
  position: absolute;
  /* Clip only between pages; the header box is allowed into the side margins. */
  overflow-x: visible;
  overflow-y: clip;
}
.page .pf { position: absolute; }
`;export{e as default};