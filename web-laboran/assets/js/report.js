const IBI_CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let j = 0; j < 8; j += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function ibiCrc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = IBI_CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function ibiUtf8Bytes(str) {
  return new TextEncoder().encode(String(str));
}

function ibiDosDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  return { dosDate, dosTime };
}

function ibiBuildZip(entries) {
  const now = ibiDosDateTime();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = ibiUtf8Bytes(entry.name);
    const dataBytes = typeof entry.content === "string" ? ibiUtf8Bytes(entry.content) : entry.content;
    const crc = ibiCrc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, now.dosTime, true);
    lv.setUint16(12, now.dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, now.dosTime, true);
    cv.setUint16(14, now.dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + size;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLength = offset + centralSize + eocd.length;
  const result = new Uint8Array(totalLength);
  let cursor = 0;
  for (const part of localParts) {
    result.set(part, cursor);
    cursor += part.length;
  }
  for (const part of centralParts) {
    result.set(part, cursor);
    cursor += part.length;
  }
  result.set(eocd, cursor);
  return result;
}

function ibiXmlEsc(value) {
  return String(value == null ? "" : value)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function ibiSafeSpreadsheetText(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}

function ibiTimelineTypeLabel(type) {
  const map = {
    created: "Pembuatan tiket",
    assigned: "Penugasan petugas",
    status: "Perubahan status",
    comment: "Balasan / catatan",
  };
  return map[type] || "Aktivitas";
}

function ibiTimelineRoleLabel(role) {
  if (role === "staff") return "Tim Pusdatin";
  if (role === "user") return "Pelapor";
  return "Sistem";
}

function ibiTicketReportModel(ticket) {
  const statusLabel = (IBI_STATUS[ticket.status] || IBI_STATUS.masuk).label;
  const priorityLabel = (IBI_PRIORITY[ticket.priority] || IBI_PRIORITY.sedang).label;
  const categoryLabel = ibiCategory(ticket.category).label;
  const printedAt = ibiDateTime(new Date().toISOString());

  const infoRows = [
    ["Kode Tiket", ticket.code],
    ["Judul Kendala", ticket.title],
    ["Status", statusLabel],
    ["Prioritas", priorityLabel],
    ["Kategori", categoryLabel],
    ["Lokasi / Ruangan", ticket.location || "—"],
    ["Nama Perangkat", ticket.device || "—"],
    ["Petugas Penanggung Jawab", ticket.assignee || "Belum ada petugas"],
    ["Waktu Dibuat", ibiDateTime(ticket.createdAt)],
    ["Pembaruan Terakhir", ibiDateTime(ticket.updatedAt)],
    ["Waktu Selesai (Close ticket)", ticket.solvedAt ? ibiDateTime(ticket.solvedAt) : "Belum selesai"],
  ];

  const requesterRows = [
    ["Nama Pelapor", ticket.requester.name],
    ["NIM / NIP", ticket.requester.ident],
    ["Peran", ticket.requester.role],
    ["Email", ticket.requester.email],
    ["Nomor WhatsApp", ticket.requester.phone || "—"],
  ];

  const timelineRows = (ticket.timeline || []).map((ev, index) => ({
    no: String(index + 1),
    at: ibiDateTime(ev.at),
    by: ev.by || "Sistem",
    role: ibiTimelineRoleLabel(ev.role),
    type: ibiTimelineTypeLabel(ev.type),
    text: ev.text || "",
  }));

  return {
    code: ticket.code,
    title: ticket.title,
    description: ticket.description || "—",
    printedAt,
    infoRows,
    requesterRows,
    timelineRows,
  };
}

function ibiColLetter(index) {
  let n = index + 1;
  let col = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    col = String.fromCharCode(65 + rem) + col;
    n = Math.floor((n - 1) / 26);
  }
  return col;
}

function ibiXlsxCell(colIndex, rowNum, value, styleId) {
  const ref = `${ibiColLetter(colIndex)}${rowNum}`;
  const safe = ibiXmlEsc(ibiSafeSpreadsheetText(value));
  return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t xml:space="preserve">${safe}</t></is></c>`;
}

function ibiBuildTicketXlsxBytes(ticket) {
  const m = ibiTicketReportModel(ticket);

  const sheet1Rows = [];
  const pushRow1 = (cells, height) => {
    const rowNum = sheet1Rows.length + 1;
    const ht = height ? ` ht="${height}" customHeight="1"` : "";
    const xmlCells = cells.map((c, i) => ibiXlsxCell(i, rowNum, c.v, c.s)).join("");
    sheet1Rows.push(`<row r="${rowNum}"${ht}>${xmlCells}</row>`);
    return rowNum;
  };

  pushRow1([{ v: "LAPORAN TIKET — SIM HELPDESK PUSDATIN", s: 1 }, { v: "", s: 1 }], 26);
  pushRow1([{ v: "Institut Bisnis dan Informatika (IBI) Kosgoro 1957", s: 6 }, { v: "", s: 6 }], 20);
  pushRow1([{ v: "Dicetak pada", s: 4 }, { v: m.printedAt, s: 5 }], 20);
  pushRow1([{ v: "", s: 0 }, { v: "", s: 0 }], 10);

  const sec1Row = pushRow1([{ v: "INFORMASI TIKET", s: 2 }, { v: "", s: 2 }], 22);
  for (const [label, val] of m.infoRows) {
    pushRow1([{ v: label, s: 4 }, { v: val, s: 5 }], 20);
  }

  pushRow1([{ v: "", s: 0 }, { v: "", s: 0 }], 10);
  const secDescRow = pushRow1([{ v: "DESKRIPSI KENDALA", s: 2 }, { v: "", s: 2 }], 22);
  const descLines = Math.max(2, Math.ceil(m.description.length / 72) + (m.description.match(/\n/g) || []).length);
  const descRow = pushRow1([{ v: m.description, s: 5 }, { v: "", s: 5 }], Math.min(240, descLines * 18 + 12));

  pushRow1([{ v: "", s: 0 }, { v: "", s: 0 }], 10);
  const sec2Row = pushRow1([{ v: "IDENTITAS PELAPOR", s: 2 }, { v: "", s: 2 }], 22);
  for (const [label, val] of m.requesterRows) {
    pushRow1([{ v: label, s: 4 }, { v: val, s: 5 }], 20);
  }

  const merges1 = [
    "A1:B1",
    "A2:B2",
    `A${sec1Row}:B${sec1Row}`,
    `A${secDescRow}:B${secDescRow}`,
    `A${descRow}:B${descRow}`,
    `A${sec2Row}:B${sec2Row}`,
  ];

  const sheet1Xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="A1:B${sheet1Rows.length}"/>
  <sheetViews><sheetView tabSelected="1" workbookViewId="0"/></sheetViews>
  <cols>
    <col min="1" max="1" width="30" customWidth="1"/>
    <col min="2" max="2" width="68" customWidth="1"/>
  </cols>
  <sheetData>${sheet1Rows.join("")}</sheetData>
  <mergeCells count="${merges1.length}">${merges1.map((ref) => `<mergeCell ref="${ref}"/>`).join("")}</mergeCells>
</worksheet>`;

  const sheet2Rows = [];
  const pushRow2 = (cells, height) => {
    const rowNum = sheet2Rows.length + 1;
    const ht = height ? ` ht="${height}" customHeight="1"` : "";
    const xmlCells = cells.map((c, i) => ibiXlsxCell(i, rowNum, c.v, c.s)).join("");
    sheet2Rows.push(`<row r="${rowNum}"${ht}>${xmlCells}</row>`);
  };

  pushRow2(
    [
      { v: `RIWAYAT PENANGANAN TIKET ${m.code}`, s: 1 },
      { v: "", s: 1 },
      { v: "", s: 1 },
      { v: "", s: 1 },
      { v: "", s: 1 },
      { v: "", s: 1 },
    ],
    24
  );
  pushRow2(
    [
      { v: "No", s: 2 },
      { v: "Waktu", s: 2 },
      { v: "Aktor", s: 2 },
      { v: "Peran", s: 2 },
      { v: "Jenis Aktivitas", s: 2 },
      { v: "Keterangan", s: 2 },
    ],
    22
  );

  const timelineForSheet = m.timelineRows.length
    ? m.timelineRows
    : [{ no: "1", at: "—", by: "Sistem", role: "Sistem", type: "Aktivitas", text: "Belum ada riwayat penanganan." }];

  for (const row of timelineForSheet) {
    const lineCount = Math.max(1, Math.ceil(row.text.length / 54));
    pushRow2(
      [
        { v: row.no, s: 5 },
        { v: row.at, s: 5 },
        { v: row.by, s: 5 },
        { v: row.role, s: 5 },
        { v: row.type, s: 5 },
        { v: row.text, s: 5 },
      ],
      Math.max(20, lineCount * 16 + 6)
    );
  }

  const sheet2Xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="A1:F${sheet2Rows.length}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <cols>
    <col min="1" max="1" width="6" customWidth="1"/>
    <col min="2" max="2" width="22" customWidth="1"/>
    <col min="3" max="3" width="22" customWidth="1"/>
    <col min="4" max="4" width="16" customWidth="1"/>
    <col min="5" max="5" width="20" customWidth="1"/>
    <col min="6" max="6" width="56" customWidth="1"/>
  </cols>
  <sheetData>${sheet2Rows.join("")}</sheetData>
  <mergeCells count="1"><mergeCell ref="A1:F1"/></mergeCells>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="4">
    <font><sz val="10"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="13"/><color rgb="FF1A242B"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF1E293B"/><name val="Calibri"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1A242B"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Laporan Tiket" sheetId="1" r:id="rId1"/>
    <sheet name="Riwayat Penanganan" sheetId="2" r:id="rId2"/>
  </sheets>
</workbook>`;

  const workbookRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  return ibiBuildZip([
    { name: "[Content_Types].xml", content: contentTypes },
    { name: "_rels/.rels", content: rootRels },
    { name: "xl/workbook.xml", content: workbookXml },
    { name: "xl/_rels/workbook.xml.rels", content: workbookRels },
    { name: "xl/styles.xml", content: stylesXml },
    { name: "xl/worksheets/sheet1.xml", content: sheet1Xml },
    { name: "xl/worksheets/sheet2.xml", content: sheet2Xml },
  ]);
}

function ibiDocxRuns(text, opts = {}) {
  const rPrParts = [];
  if (opts.bold) rPrParts.push("<w:b/>");
  if (opts.size) rPrParts.push(`<w:sz w:val="${opts.size}"/><w:szCs w:val="${opts.size}"/>`);
  if (opts.color) rPrParts.push(`<w:color w:val="${opts.color}"/>`);
  const rPr = rPrParts.length ? `<w:rPr>${rPrParts.join("")}</w:rPr>` : "";
  const lines = String(text == null ? "" : text).split(/\r?\n/);
  return lines
    .map((line, i) => `${i > 0 ? "<w:r><w:br/></w:r>" : ""}<w:r>${rPr}<w:t xml:space="preserve">${ibiXmlEsc(line)}</w:t></w:r>`)
    .join("");
}

function ibiDocxPara(text, opts = {}) {
  const pPrParts = [];
  if (opts.align) pPrParts.push(`<w:jc w:val="${opts.align}"/>`);
  if (opts.spaceBefore != null || opts.spaceAfter != null) {
    pPrParts.push(`<w:spacing w:before="${opts.spaceBefore || 0}" w:after="${opts.spaceAfter || 0}" w:line="276" w:lineRule="auto"/>`);
  }
  if (opts.bottomBorder) {
    pPrParts.push(`<w:pBdr><w:bottom w:val="single" w:sz="12" w:space="6" w:color="1A242B"/></w:pBdr>`);
  }
  if (opts.box) {
    pPrParts.push(
      `<w:pBdr><w:top w:val="single" w:sz="4" w:space="6" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:space="6" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:space="8" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:space="8" w:color="CBD5E1"/></w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/>`
    );
  }
  const pPr = pPrParts.length ? `<w:pPr>${pPrParts.join("")}</w:pPr>` : "";
  return `<w:p>${pPr}${ibiDocxRuns(text, opts)}</w:p>`;
}

function ibiDocxCell(text, widthDxa, opts = {}) {
  const tcPrParts = [`<w:tcW w:w="${widthDxa}" w:type="dxa"/>`];
  if (opts.fill) tcPrParts.push(`<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>`);
  tcPrParts.push(`<w:tcMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="130" w:type="dxa"/><w:right w:w="130" w:type="dxa"/></w:tcMar>`);
  return `<w:tc><w:tcPr>${tcPrParts.join("")}</w:tcPr>${ibiDocxPara(text, {
    bold: opts.bold,
    size: opts.size || 20,
    color: opts.color || "0F172A",
    align: opts.align,
    spaceBefore: 0,
    spaceAfter: 0,
  })}</w:tc>`;
}

function ibiDocxKvTable(rows) {
  const trXml = rows
    .map(
      ([label, val]) =>
        `<w:tr>${ibiDocxCell(label, 3200, { bold: true, fill: "F1F5F9", color: "1E293B" })}${ibiDocxCell(val, 6160)}</w:tr>`
    )
    .join("");
  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9360" w:type="dxa"/>
      <w:tblLayout w:type="fixed"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tblGrid><w:gridCol w:w="3200"/><w:gridCol w:w="6160"/></w:tblGrid>
    ${trXml}
  </w:tbl>`;
}

function ibiDocxTimelineTable(rows) {
  const safeRows = rows.length
    ? rows
    : [{ at: "—", by: "Sistem", role: "Sistem", type: "Aktivitas", text: "Belum ada riwayat penanganan." }];
  const header = `<w:tr>
    ${ibiDocxCell("Waktu", 1900, { bold: true, fill: "1A242B", color: "FFFFFF", size: 18 })}
    ${ibiDocxCell("Aktor", 2000, { bold: true, fill: "1A242B", color: "FFFFFF", size: 18 })}
    ${ibiDocxCell("Aktivitas", 1660, { bold: true, fill: "1A242B", color: "FFFFFF", size: 18 })}
    ${ibiDocxCell("Keterangan", 3800, { bold: true, fill: "1A242B", color: "FFFFFF", size: 18 })}
  </w:tr>`;
  const body = safeRows
    .map(
      (r) => `<w:tr>
        ${ibiDocxCell(r.at, 1900, { size: 18 })}
        ${ibiDocxCell(`${r.by}\n(${r.role})`, 2000, { size: 18 })}
        ${ibiDocxCell(r.type, 1660, { size: 18 })}
        ${ibiDocxCell(r.text, 3800, { size: 18 })}
      </w:tr>`
    )
    .join("");
  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9360" w:type="dxa"/>
      <w:tblLayout w:type="fixed"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tblGrid><w:gridCol w:w="1900"/><w:gridCol w:w="2000"/><w:gridCol w:w="1660"/><w:gridCol w:w="3800"/></w:tblGrid>
    ${header}${body}
  </w:tbl>`;
}

function ibiDocxSignTable(ticket) {
  const requesterName = (ticket.requester && ticket.requester.name) || "Pelapor";
  const staffName = ticket.assignee || "Petugas Pusdatin";
  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9360" w:type="dxa"/>
      <w:tblLayout w:type="fixed"/>
      <w:tblBorders>
        <w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        <w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        <w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        <w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        <w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        <w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tblGrid><w:gridCol w:w="4680"/><w:gridCol w:w="4680"/></w:tblGrid>
    <w:tr>
      ${ibiDocxCell(`Pelapor,\n\n\n\n(${requesterName})`, 4680, { align: "center", size: 20 })}
      ${ibiDocxCell(`Petugas Pusdatin,\n\n\n\n(${staffName})`, 4680, { align: "center", size: 20 })}
    </w:tr>
  </w:tbl>`;
}

function ibiBuildTicketDocxBytes(ticket) {
  const m = ibiTicketReportModel(ticket);

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${ibiDocxPara("INSTITUT BISNIS DAN INFORMATIKA KOSGORO 1957", { bold: true, size: 26, color: "1A242B", align: "center", spaceAfter: 40 })}
    ${ibiDocxPara("PUSAT DATA DAN INFORMASI (PUSDATIN) — SIM HELPDESK KAMPUS", { bold: true, size: 20, color: "475569", align: "center", spaceAfter: 120, bottomBorder: true })}
    ${ibiDocxPara("LAPORAN PENANGANAN TIKET HELPDESK", { bold: true, size: 24, color: "1A242B", align: "center", spaceBefore: 160, spaceAfter: 60 })}
    ${ibiDocxPara(`Nomor Tiket: ${m.code}   |   Tanggal Cetak: ${m.printedAt}`, { size: 18, color: "64748B", align: "center", spaceAfter: 200 })}

    ${ibiDocxPara("1. Informasi Tiket", { bold: true, size: 22, color: "1A242B", spaceBefore: 120, spaceAfter: 100 })}
    ${ibiDocxKvTable(m.infoRows)}

    ${ibiDocxPara("2. Identitas Pelapor", { bold: true, size: 22, color: "1A242B", spaceBefore: 200, spaceAfter: 100 })}
    ${ibiDocxKvTable(m.requesterRows)}

    ${ibiDocxPara("3. Deskripsi Kendala", { bold: true, size: 22, color: "1A242B", spaceBefore: 200, spaceAfter: 100 })}
    ${ibiDocxPara(m.description, { size: 20, color: "0F172A", box: true, spaceAfter: 140 })}

    ${ibiDocxPara("4. Riwayat Penanganan", { bold: true, size: 22, color: "1A242B", spaceBefore: 160, spaceAfter: 100 })}
    ${ibiDocxTimelineTable(m.timelineRows)}

    ${ibiDocxPara("5. Verifikasi & Pengesahan", { bold: true, size: 22, color: "1A242B", spaceBefore: 240, spaceAfter: 100 })}
    ${ibiDocxSignTable(ticket)}

    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1273" w:bottom="1134" w:left="1273" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="20"/>
        <w:szCs w:val="20"/>
        <w:color w:val="0F172A"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`;

  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

  return ibiBuildZip([
    { name: "[Content_Types].xml", content: contentTypes },
    { name: "_rels/.rels", content: rootRels },
    { name: "word/document.xml", content: documentXml },
    { name: "word/styles.xml", content: stylesXml },
    { name: "word/_rels/document.xml.rels", content: docRels },
  ]);
}

function ibiTriggerBinaryDownload(bytes, mime, filename) {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ibiSafeFileCode(code) {
  return String(code || "tiket").replace(/[^A-Za-z0-9_-]/g, "");
}

function ibiDownloadTicketExcel(ticketOrCode) {
  const ticket = typeof ticketOrCode === "string" ? ibiGetTicket(ticketOrCode) : ticketOrCode;
  if (!ticket) return false;
  const bytes = ibiBuildTicketXlsxBytes(ticket);
  ibiTriggerBinaryDownload(
    bytes,
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    `Laporan-Tiket-${ibiSafeFileCode(ticket.code)}.xlsx`
  );
  if (typeof ibiToast === "function") ibiToast(`Laporan Excel ${ticket.code} diunduh.`);
  return true;
}

function ibiDownloadTicketWord(ticketOrCode) {
  const ticket = typeof ticketOrCode === "string" ? ibiGetTicket(ticketOrCode) : ticketOrCode;
  if (!ticket) return false;
  const bytes = ibiBuildTicketDocxBytes(ticket);
  ibiTriggerBinaryDownload(
    bytes,
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    `Laporan-Tiket-${ibiSafeFileCode(ticket.code)}.docx`
  );
  if (typeof ibiToast === "function") ibiToast(`Laporan Word ${ticket.code} diunduh.`);
  return true;
}
