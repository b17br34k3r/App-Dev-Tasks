const fs = require('fs');
const path = require('path');
const d = require('docx');
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, ImageRun, LevelFormat, PageBreak,
  Footer, PageNumber, TableOfContents,
} = d;

const SHOTS = path.join(__dirname, 'shots');
const FONT = 'Calibri';
const CONTENT_W = 9026; // A4 width 11906 - 2 x 1440 margins

let fig = 0;

const p = (text, opts = {}) => new Paragraph({
  spacing: { after: 120 },
  alignment: opts.align,
  children: runs(text, opts),
});

// "**bold** plain `code`" -> runs
function runs(text, opts = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...opts.run }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...opts.run }));
    else out.push(new TextRun({ text: t.slice(1, -1), font: 'Consolas', size: 20, ...opts.run }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...opts.run }));
  return out;
}

const h1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const h2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const bullet = (t) => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, spacing: { after: 60 }, children: runs(t) });
const step = (t, ref) => new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 60 }, children: runs(t) });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const border = { style: BorderStyle.SINGLE, size: 4, color: '999999' };
const borders = { top: border, bottom: border, left: border, right: border };

function table(header, rows, widths) {
  const mk = (cells, isHead) => new TableRow({
    tableHeader: isHead,
    children: cells.map((c, i) => new TableCell({
      borders,
      width: { size: widths[i], type: WidthType.DXA },
      shading: isHead ? { fill: '1F3864', type: ShadingType.CLEAR, color: 'auto' } : undefined,
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [new Paragraph({ children: runs(String(c), { run: isHead ? { bold: true, color: 'FFFFFF' } : {} }) })],
    })),
  });
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [mk(header, true), ...rows.map((r) => mk(r, false))],
  });
}

function pngSize(buf) { return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }; }

// Inserts shots/<file> if present, otherwise a dashed placeholder box telling the student what to capture.
function figure(file, caption, todo, maxW = 300) {
  fig += 1;
  const out = [];
  const fp = file && path.join(SHOTS, file);
  if (fp && fs.existsSync(fp)) {
    const buf = fs.readFileSync(fp);
    const { w, h } = pngSize(buf);
    const maxH = 520;
    let width = maxW, height = Math.round((h / w) * maxW);
    if (height > maxH) { height = maxH; width = Math.round((w / h) * maxH); }
    out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 },
      children: [new ImageRun({ type: 'png', data: buf, transformation: { width, height } })] }));
  } else {
    const dash = { style: BorderStyle.DASHED, size: 8, color: 'C00000' };
    out.push(new Table({
      width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W],
      rows: [new TableRow({ children: [new TableCell({
        width: { size: CONTENT_W, type: WidthType.DXA },
        borders: { top: dash, bottom: dash, left: dash, right: dash },
        shading: { fill: 'FFF2F2', type: ShadingType.CLEAR, color: 'auto' },
        margins: { top: 300, bottom: 300, left: 200, right: 200 },
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ text: '[ INSERT SCREENSHOT ]  ', bold: true, color: 'C00000' }),
          new TextRun({ text: todo, color: 'C00000' }),
        ] })],
      })] })],
    }));
  }
  out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
    children: [new TextRun({ text: `Figure ${fig}: ${caption}`, italics: true, size: 20 })] }));
  return out;
}

function coverBlock(info, labTitle) {
  const c = (t, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: t, ...o })] });
  return [
    c('The University of Azad Jammu and Kashmir', { bold: true, size: 32 }),
    c('Department of Software Engineering', { size: 26 }),
    c('Mobile Application Development Lab', { size: 26 }),
    new Paragraph({ spacing: { after: 300 }, children: [] }),
    c(labTitle, { bold: true, size: 30, color: '1F3864' }),
    new Paragraph({ spacing: { after: 300 }, children: [] }),
    table(['Field', 'Details'], [
      ['Student name', info.name],
      ['Roll number', info.roll],
      ['Semester', info.semester],
      ['Session', info.session],
      ['Lab instructor', 'Engr. Fahad Nisar'],
      ['Submitted', info.date],
    ], [3000, 6026]),
  ];
}

function buildDoc(children, numberingRefs = []) {
  const numCfg = [
    { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ...numberingRefs.map((r) => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] })),
  ];
  return new d.Document({
    features: { updateFields: true },
    styles: {
      default: { document: { run: { font: FONT, size: 22 } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { font: FONT, size: 30, bold: true, color: '1F3864' },
          paragraph: { spacing: { before: 320, after: 140 }, keepNext: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { font: FONT, size: 25, bold: true, color: '2E5597' },
          paragraph: { spacing: { before: 220, after: 100 }, keepNext: true, outlineLevel: 1 } },
      ],
    },
    numbering: { config: numCfg },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ children: ['Page ', PageNumber.CURRENT] , size: 18, color: '777777' })] })] }) },
      children,
    }],
  });
}

const toc = () => [h1('Table of Contents'),
  new TableOfContents('Table of Contents', { hyperlink: true, headingStyleRange: '1-2' }),
  p('(Right-click the table and choose Update Field if page numbers are not shown.)', { run: { italics: true, size: 18, color: '777777' } })];

async function save(doc, out) {
  fs.writeFileSync(out, await d.Packer.toBuffer(doc));
  console.log('wrote', out);
}

module.exports = { p, h1, h2, bullet, step, table, figure, coverBlock, buildDoc, save, pageBreak, toc, CONTENT_W };
