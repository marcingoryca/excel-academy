/* ARKUSZ — English translation: functions-lookup-date.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enFunctions = (ARKUSZ.enFunctions || []).concat([
  {
    name: "X.WYSZUKAJ",
    en: "XLOOKUP",
    cat: "lookup",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Modern lookup: search one column and return from any other.",
    about: [
      "XLOOKUP is the successor to VLOOKUP and HLOOKUP. You provide the value, the range to search in, and the range with the result — no column counting and no guessing.",
      "Its biggest advantage: it defaults to exact matching, can return an entire row of results, and when it finds nothing you can supply a message right away. It's one of those tools worth mastering first."
    ],
    syntax: "XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])",
    args: [
      { n: "lookup_value", d: "What you're looking for (text, number, date).", req: true },
      { n: "lookup_array", d: "The column or row you're searching in.", req: true },
      { n: "return_array", d: "The range with the result. It can span several columns — then it returns the whole row.", req: true },
      { n: "if_not_found", d: "What to return instead of #N/A.", req: false },
      { n: "match_mode", d: "0 = exact match (default), -1 = exact or next smaller, 1 = exact or next larger, 2 = wildcard.", req: false },
      { n: "search_mode", d: "1 = first-to-last (default), -1 = last-to-first, 2/-2 = binary search.", req: false }
    ],
    returns: "The value or values from the return range. If there's no match — #N/A or the fallback value.",
    examples: [
      { t: "Classic lookup", f: "=XLOOKUP(A2, F2:F200, H2:H200, \"none\")", r: "PLN 24.90", n: "Searches for A2 in column F and returns the corresponding price from H. If not found — \"none\"." },
      { t: "Whole row of data", f: "=XLOOKUP(A2, F2:F200, G2:J200)", r: "name | price | stock | supplier", n: "The return range has several columns, so the result spills to the right." },
      { t: "Last occurrence", f: "=XLOOKUP(A2, F2:F200, H2:H200, \"\", 0, -1)", r: "last price", n: "Search mode -1 searches from the end — useful for change history." },
      { t: "Wildcard lookup", f: "=XLOOKUP(\"*\"&A2&\"*\", F2:F200, H2:H200, \"none\", 2)", r: "result", n: "Match mode 2 enables wildcards. Watch performance on large ranges." }
    ],
    tips: [
      "XLOOKUP doesn't require sorted data or a key column at the start.",
      "You can return several columns at once — don't copy the formula for each one.",
      "For a two-way lookup, use XLOOKUP with XLOOKUP in the return array argument.",
      "If you only want to check existence: =ISERROR(XLOOKUP(...)) or =NOT(ISNA(...))."
    ],
    watch: [
      "The lookup array and return array must be the same size (same number of rows or columns).",
      "Exact match is the default — the opposite of VLOOKUP.",
      "With duplicates it returns the first (or last, if you set -1) match."
    ],
    related: ["WYSZUKAJ.PIONOWO", "INDEKS", "PODAJ.POZYCJĘ", "I.BŁĄD"],
    tags: ["lookup", "modern", "tables"]
  },
  {
    name: "WYSZUKAJ.PIONOWO",
    en: "VLOOKUP",
    cat: "lookup",
    level: 1,
    since: "Every version",
    tagline: "Looks in the first column of a table and returns a value from the column next to it.",
    about: [
      "VLOOKUP is a classic. It looks for a value in the first column of a range, then moves the specified number of columns to the right and returns the value found there.",
      "It has two modes: exact (FALSE) and approximate (TRUE). In practice you almost always want exact — approximate requires sorted data and is easy to get silently wrong."
    ],
    syntax: "VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])",
    args: [
      { n: "lookup_value", d: "What you're looking for in the first column of the table.", req: true },
      { n: "table_array", d: "The range whose first column is the key.", req: true },
      { n: "col_index_num", d: "Which column to return (1 = the first).", req: true },
      { n: "range_lookup", d: "FALSE = exact match (recommended), TRUE = approximate.", req: false }
    ],
    returns: "The value from the specified column or #N/A.",
    examples: [
      { t: "Exact lookup", f: "=VLOOKUP(A2, $F$2:$J$200, 3, FALSE)", r: "PLN 24.90", n: "Key in F, price in the third column of the range (H). The $ locks protect the range when copying." },
      { t: "With a message", f: "=IFERROR(VLOOKUP(A2, F:J, 3, FALSE), \"none\")", r: "none", n: "Readable text appears instead of #N/A." },
      { t: "Approximate thresholds", f: "=VLOOKUP(D2, $K$2:$L$5, 2, TRUE)", r: "10% discount", n: "The threshold table must be sorted in ascending order. For PLN 1,200 it finds the highest threshold ≤ 1200." }
    ],
    tips: [
      "Always type FALSE explicitly — omitting the argument triggers approximate mode.",
      "The key must be in the first column of the range. If it isn't, use INDEX + MATCH or XLOOKUP.",
      "For multiple result columns, XLOOKUP is better, or copy the formula with different column numbers."
    ],
    watch: [
      "Approximate mode without sorting gives wrong results with no warning.",
      "The column number is relative to the start of the range, not the sheet.",
      "Inserting a column in the middle of the table can break col_index_num."
    ],
    related: ["X.WYSZUKAJ", "INDEKS", "PODAJ.POZYCJĘ"],
    tags: ["lookup", "classic", "tables"]
  },
  {
    name: "WYSZUKAJ.POZIOMO",
    en: "HLOOKUP",
    cat: "lookup",
    level: 2,
    since: "Every version",
    tagline: "Looks in the first row of a table and returns a value from a row below.",
    about: [
      "HLOOKUP is the horizontal version of VLOOKUP. The key sits in the first row, and the result comes from one of the rows below.",
      "In practice data is rarely laid out horizontally, so the function is less common. If you have a choice, lay your data out vertically — it's easier to filter, sort, and analyze."
    ],
    syntax: "HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])",
    args: [
      { n: "lookup_value", d: "What you're looking for in the first row.", req: true },
      { n: "table_array", d: "The range whose first row is the key.", req: true },
      { n: "row_index_num", d: "Which row to return (1 = the first).", req: true },
      { n: "range_lookup", d: "FALSE = exact match, TRUE = approximate.", req: false }
    ],
    returns: "The value from the specified row or #N/A.",
    examples: [
      { t: "Value from the second row", f: "=HLOOKUP(A2, $B$1:$M$5, 2, FALSE)", r: "1,240", n: "Key in row 1, result from row 2." },
      { t: "With a handled error", f: "=IFERROR(HLOOKUP(A2, B1:M5, 3, FALSE), \"—\")", r: "—", n: "Safe lookup in a report." }
    ],
    tips: [
      "If you can, switch the horizontal layout to vertical — you'll gain readability.",
      "For new sheets, choose XLOOKUP, which works in both directions.",
      "Remember FALSE if you need an exact match."
    ],
    watch: [
      "The row number is counted relative to the range, not the sheet.",
      "Approximate mode requires a sorted first row.",
      "Horizontal tables are harder to extend and filter."
    ],
    related: ["WYSZUKAJ.PIONOWO", "X.WYSZUKAJ", "INDEKS"],
    tags: ["lookup", "horizontal", "tables"]
  },
  {
    name: "INDEKS",
    en: "INDEX",
    cat: "lookup",
    level: 2,
    since: "Every version",
    tagline: "Returns the value at the intersection of the specified row and column.",
    about: [
      "INDEX works like coordinates on a map: you give a table, a row number, and a column number, and you get the value at their intersection. It can also return an entire row or column when you pass 0.",
      "Combined with MATCH, it makes a flexible alternative to VLOOKUP — the key doesn't have to be in the first column, and inserting columns doesn't break the formula."
    ],
    syntax: "INDEX(array, row_num, [column_num])",
    args: [
      { n: "array", d: "The range or array you take the value from.", req: true },
      { n: "row_num", d: "Which row. 0 = the whole column.", req: true },
      { n: "column_num", d: "Which column. 0 or omitted = the whole row.", req: false }
    ],
    returns: "A value, row, or column from the range.",
    examples: [
      { t: "A specific cell", f: "=INDEX(A2:D20, 5, 3)", r: "PLN 24.90", n: "Fifth row of the range, third column." },
      { t: "Whole row", f: "=INDEX(A2:D20, 5, 0)", r: "whole row", n: "Returns all values from the fifth row — the array spills to the right." },
      { t: "Flexible lookup", f: "=INDEX(H2:H200, MATCH(A2, F2:F200, 0))", r: "PLN 24.90", n: "MATCH finds the position, INDEX takes the value from the same position in another column. The key doesn't have to be first." }
    ],
    tips: [
      "INDEX + MATCH is more resistant to table layout changes than VLOOKUP.",
      "Row and column numbers are relative to the range, not the sheet.",
      "In newer Excel, XLOOKUP often replaces this duo, but INDEX is still irreplaceable for returning whole rows."
    ],
    watch: [
      "The number 0 has a special meaning — it isn't an error.",
      "The range can be two-dimensional; wrong numbers give #REF!.",
      "INDEX doesn't search by itself — it needs a position from another function."
    ],
    related: ["PODAJ.POZYCJĘ", "X.WYSZUKAJ", "WYBIERZ"],
    tags: ["lookup", "flexibility", "tables"]
  },
  {
    name: "PODAJ.POZYCJĘ",
    en: "MATCH",
    cat: "lookup",
    level: 2,
    since: "Every version",
    tagline: "Finds the position of a value in a range.",
    about: [
      "MATCH doesn't return a value — it returns a position number. It's like answering \"your car is in spot 7\" rather than \"that red car\".",
      "On its own it's often of little use, but paired with INDEX it forms one of the most flexible tools in Excel. The third argument decides whether you're looking for an exact match or the nearest threshold."
    ],
    syntax: "MATCH(lookup_value, lookup_array, [match_type])",
    args: [
      { n: "lookup_value", d: "What you're looking for.", req: true },
      { n: "lookup_array", d: "A one- or two-dimensional range.", req: true },
      { n: "match_type", d: "0 = exact match, 1 = largest ≤ (ascending sort), -1 = smallest ≥ (descending).", req: false }
    ],
    returns: "The position of the value in the range or #N/A.",
    examples: [
      { t: "Exact position", f: "=MATCH(A2, F2:F200, 0)", r: "17", n: "A2 is in the 17th row of the range F2:F200." },
      { t: "Threshold band", f: "=MATCH(1200, $K$2:$K$6, 1)", r: "3", n: "The threshold range must be sorted in ascending order. Returns the position of the highest threshold ≤ 1200." },
      { t: "With INDEX", f: "=INDEX($H$2:$H$200, MATCH(A2, $F$2:$F$200, 0))", r: "PLN 24.90", n: "Position from F, value from H. The key can sit in any column." }
    ],
    tips: [
      "The default match type is 1 — for exact lookups always type 0.",
      "It supports wildcards with type 0: \"*PRO*\".",
      "To search from the end, use XLOOKUP with search mode -1."
    ],
    watch: [
      "No match gives #N/A.",
      "Types 1 and -1 require the appropriate sort order.",
      "MATCH returns a position relative to the range, not the worksheet row number."
    ],
    related: ["INDEKS", "X.WYSZUKAJ", "WYBIERZ"],
    tags: ["position", "lookup", "INDEX"]
  },
  {
    name: "WYBIERZ",
    en: "CHOOSE",
    cat: "lookup",
    level: 2,
    since: "Every version",
    tagline: "Picks a value from a list based on a number.",
    about: [
      "CHOOSE is a simple switch: you give a number, and the function returns the corresponding item from the list. The number can come from another formula, e.g. MONTH or MATCH.",
      "It works well for short mappings (1 = Q1, 2 = Q2…) and for choosing a dataset for a chart. For larger dictionaries, a table + XLOOKUP is better."
    ],
    syntax: "CHOOSE(index_num, value1, [value2], …)",
    args: [
      { n: "index_num", d: "A number from 1 to 254 indicating the item.", req: true },
      { n: "value1", d: "The first item in the list.", req: true },
      { n: "value2", d: "Additional items (value3, value4, …).", req: false }
    ],
    returns: "The item with the specified number or #VALUE!.",
    examples: [
      { t: "Month to quarter", f: "=CHOOSE(MONTH(A2), \"Q1\", \"Q1\", \"Q1\", \"Q2\", \"Q2\", \"Q2\", \"Q3\", \"Q3\", \"Q3\", \"Q4\", \"Q4\", \"Q4\")", r: "Q1", n: "Twelve items, one for each month." },
      { t: "Short mapping", f: "=CHOOSE(B2, \"new\", \"in progress\", \"closed\")", r: "in progress", n: "If B2 = 2, the result is \"in progress\"." },
      { t: "Choosing a range", f: "=SUM(CHOOSE(2, B2:B10, D2:D10, F2:F10))", r: "sum of D2:D10", n: "CHOOSE can return an entire range — useful in small models." }
    ],
    tips: [
      "The index number must be an integer of 1 or more.",
      "For mapping many values, use a lookup table, not a long list in CHOOSE.",
      "Combined with MATCH, you can pick columns based on a header."
    ],
    watch: [
      "The range of numbers is limited to 254.",
      "An invalid number gives #VALUE!.",
      "CHOOSE doesn't search data — it only picks from a ready-made list."
    ],
    related: ["PODAJ.POZYCJĘ", "INDEKS", "PRZEŁĄCZ"],
    tags: ["selection", "mapping", "quarters"]
  },
  {
    name: "ADR.POŚREDNIE",
    en: "INDIRECT",
    cat: "lookup",
    level: 3,
    since: "Every version",
    tagline: "Turns text into a cell or range reference.",
    about: [
      "INDIRECT takes text like \"B2\" or \"Sheet2!A1\" and treats it as a real reference. That lets you build addresses dynamically — for example, choosing a sheet from a drop-down list.",
      "It's a powerful but risky tool. It's volatile, so it recalculates on every change in the workbook, and references to closed files may stop working. Use it consciously."
    ],
    syntax: "INDIRECT(ref_text, [a1])",
    args: [
      { n: "ref_text", d: "An address as text, e.g. \"B2\" or \"'Q1'!A1\".", req: true },
      { n: "a1", d: "TRUE = A1 style (default), FALSE = R1C1 style.", req: false }
    ],
    returns: "The reference indicated by the text.",
    examples: [
      { t: "Reference from a cell", f: "=INDIRECT(\"B\"&F1)", r: "value from B7", n: "If F1 = 7, the function reads B7." },
      { t: "Sheet from a list", f: "=SUM(INDIRECT(\"'\"&F2&\"'!B2:B100\"))", r: "sum from the selected sheet", n: "F2 contains the sheet name, e.g. \"January\". Apostrophes protect names with spaces." },
      { t: "Named range", f: "=SUM(INDIRECT(\"Sales_\"&F2))", r: "sum of the range", n: "If the names Sales_2025, Sales_2026, etc. exist." }
    ],
    tips: [
      "To choose a sheet, use a validated data list and names without spaces.",
      "Check whether the sheet name needs apostrophes — it's safer to always add them.",
      "If performance matters, replace INDIRECT with tables and ordinary references."
    ],
    watch: [
      "Volatile function — can slow down large workbooks.",
      "It doesn't work reliably with closed external files.",
      "A typo in the text easily gives #REF!.",
      "It can be used to reference unwanted sheets — be careful when distributing files."
    ],
    related: ["PRZESUNIĘCIE", "INDEKS", "WYBIERZ"],
    tags: ["dynamic", "addresses", "sheets"]
  },
  {
    name: "PRZESUNIĘCIE",
    en: "OFFSET",
    cat: "lookup",
    level: 3,
    since: "Every version",
    tagline: "Returns a range shifted by the specified number of rows and columns.",
    about: [
      "OFFSET starts from a reference point and moves sideways and down, then can expand the result to the given height and width. It's a way to build dynamic ranges \"from a cell to the end of the data\".",
      "Like INDIRECT, it's volatile and needs care. In newer Excel, many such tasks are handled by tables and dynamic arrays, which are faster and safer."
    ],
    syntax: "OFFSET(reference, rows, cols, [height], [width])",
    args: [
      { n: "reference", d: "The starting point.", req: true },
      { n: "rows", d: "How many rows to shift (can be negative).", req: true },
      { n: "cols", d: "How many columns to shift (can be negative).", req: true },
      { n: "height", d: "The height of the resulting range. Defaults to the reference's height.", req: false },
      { n: "width", d: "The width of the resulting range.", req: false }
    ],
    returns: "The shifted range or #REF!.",
    examples: [
      { t: "Cell offset", f: "=OFFSET(A1, 4, 2)", r: "value from C5", n: "Four rows down and two columns right from A1." },
      { t: "Fixed-height range", f: "=SUM(OFFSET(A1, 1, 1, 10, 1))", r: "sum of B2:B11", n: "Ten rows down from B2." },
      { t: "Dynamic range", f: "=SUM(OFFSET($B$2, 0, 0, COUNT($B$2:$B$1000), 1))", r: "sum of the data", n: "Height equals the count of numbers in the column. It keeps working as data is added." }
    ],
    tips: [
      "In newer Excel, use a table (Ctrl+T) instead — the range expands by itself.",
      "To reach the last non-empty cell, you can use INDEX with COUNT.",
      "Keep OFFSET for small models; in large files it can be expensive."
    ],
    watch: [
      "Going outside the sheet gives #REF!.",
      "Volatile function — recalculates on every change.",
      "A negative offset can point to a cell before A1 and return an error."
    ],
    related: ["ADR.POŚREDNIE", "INDEKS", "ILE.LICZB"],
    tags: ["dynamic", "ranges", "caution"]
  },
  {
    name: "DZIŚ",
    en: "TODAY",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Returns today's date (without the time).",
    about: [
      "TODAY is the simplest way to get \"today\" in a formula. It returns the date at midnight, so it's suitable for day comparisons, calculating age, and deadlines.",
      "The function is volatile: it recalculates every time the workbook is opened or changed. That's good when you want a current report, but bad when you need a frozen historical date."
    ],
    syntax: "TODAY()",
    args: [],
    returns: "Today's date as a serial number (format depends on the cell).",
    examples: [
      { t: "Age in years", f: "=INT((TODAY()-A2)/365.25)", r: "34", n: "A2 is the date of birth. Simplified, but good enough for reports." },
      { t: "Days to deadline", f: "=A2-TODAY()", r: "12", n: "A positive number = deadline in the future, negative = overdue." },
      { t: "Date in a header", f: "=\"Report for \"&TEXT(TODAY(), \"yyyy-mm-dd\")", r: "Report for 2026-12-14", n: "Combines a description with the date in a sortable format." }
    ],
    tips: [
      "To insert a fixed date, use Ctrl+; — it won't change on refresh.",
      "For date and time, use NOW.",
      "Use TODAY() for comparisons, not a hard-coded date."
    ],
    watch: [
      "TODAY() has no arguments, but the parentheses are required.",
      "A date is a number — if the cell shows 46300, change the format to date.",
      "A volatile function can slow down very large models."
    ],
    related: ["TERAZ", "DATA", "DZIEŃ.ROBOCZY"],
    tags: ["date", "today", "deadlines"]
  },
  {
    name: "TERAZ",
    en: "NOW",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Returns the current date and time.",
    about: [
      "NOW is TODAY plus the time. It returns a full timestamp that Excel stores as a number: the integer part is the date, the decimal part is the time.",
      "It's useful for logs, \"last updated\" timestamps, and duration calculations. Like TODAY, it's volatile."
    ],
    syntax: "NOW()",
    args: [],
    returns: "The current date and time as a serial number.",
    examples: [
      { t: "Update timestamp", f: "=\"Updated: \"&TEXT(NOW(), \"yyyy-mm-dd hh:mm\")", r: "Updated: 2026-12-14 18:30", n: "A readable timestamp in a cell." },
      { t: "Duration", f: "=(NOW()-A2)*24", r: "3.5", n: "Difference in days × 24 = hours. Set the result format to Number." },
      { t: "After 6 PM?", f: "=HOUR(NOW())>=18", r: "TRUE", n: "Simple control for an \"after hours\" message." }
    ],
    tips: [
      "For a fixed timestamp, use Ctrl+Shift+;.",
      "NOW changes on every recalculation — it's not suitable for historical auditing.",
      "To save a moment, copy and paste as values."
    ],
    watch: [
      "The default format may show only the date — change it in Ctrl+1.",
      "Comparing NOW() with a date that has no time takes care.",
      "A volatile function can be costly in large models."
    ],
    related: ["DZIŚ", "DATA", "DNI"],
    tags: ["time", "timestamp", "logs"]
  },
  {
    name: "DATA",
    en: "DATE",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Builds a date from a year, month, and day.",
    about: [
      "DATE assembles a valid date from three numbers. It's safer than typing text like \"2026-12-14\", because Excel immediately understands the result as a date.",
      "The function handles overflow: month 13 rolls over to January of the next year, and day 0 steps back to the last day of the previous month. That's useful for calculating month ends."
    ],
    syntax: "DATE(year, month, day)",
    args: [
      { n: "year", d: "The year, e.g. 2026.", req: true },
      { n: "month", d: "The month 1–12 (or more — Excel will roll it over).", req: true },
      { n: "day", d: "The day 1–31 (or more — Excel will roll it over).", req: true }
    ],
    returns: "A date as a serial number.",
    examples: [
      { t: "First day of the month", f: "=DATE(2026, 3, 1)", r: "1 Mar 2026", n: "A simple, readable date." },
      { t: "Last day of the month", f: "=DATE(2026, 4, 0)", r: "31 Mar 2026", n: "Day 0 steps back to the last day of the previous month." },
      { t: "Date from parts", f: "=DATE(C2, D2, E2)", r: "14 Dec 2026", n: "Year, month, and day from separate columns — typical after an import." },
      { t: "Shift by months", f: "=DATE(2026, 3+6, 1)", r: "1 Sep 2026", n: "Month 9 is valid; 15 would roll over to March of the next year." }
    ],
    tips: [
      "For the last day of the month, use DATE(year, month+1, 0).",
      "Don't type dates as text — DATE is resistant to regional settings.",
      "To shift a date by months, use EDATE, and for the last day of a month, use EOMONTH."
    ],
    watch: [
      "A two-digit year may be interpreted according to system settings — always give four digits.",
      "DATE doesn't validate business sense (e.g. February 31 rolls over to March).",
      "The result may look like a number if the cell format isn't a date."
    ],
    related: ["DZIŚ", "ROK", "MIESIĄC", "DZIEŃ"],
    tags: ["date", "building", "months"]
  },
  {
    name: "ROK",
    en: "YEAR",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Extracts the year from a date.",
    about: [
      "YEAR returns the four-digit year from a date. It works on real dates, not text — if a cell contains \"2026-12-14\" as text, convert it to a date first.",
      "It's the basis for grouping: year, quarter, month. In PivotTables Excel does this for you, but in formulas YEAR is essential."
    ],
    syntax: "YEAR(date)",
    args: [
      { n: "date", d: "A date or a reference to a cell containing a date.", req: true }
    ],
    returns: "The year as an integer.",
    examples: [
      { t: "Year from a date", f: "=YEAR(A2)", r: "2026", n: "For 14 Dec 2026 it returns 2026." },
      { t: "Grouping by year", f: "=YEAR(A2)&\"-Q\"&ROUNDUP(MONTH(A2)/3, 0)", r: "2026-Q4", n: "Year and quarter in a single key." },
      { t: "Leap year?", f: "=IF(MONTH(DATE(YEAR(A2), 2, 29))=2, \"leap\", \"common\")", r: "leap", n: "Checks whether 29 February exists in the year from A2. DATE(…, 2, 29) in a common year rolls over to 1 March." }
    ],
    tips: [
      "For the quarter, use ROUNDUP(MONTH(date)/3, 0).",
      "YEAR doesn't require the date to be in YYYY-MM-DD format — the value matters, not the look.",
      "In PivotTables you can group dates without formulas."
    ],
    watch: [
      "The text \"2026\" isn't a date — YEAR may return an error or an unexpected result.",
      "The year 1900 has a historical leap-day issue in Excel.",
      "Don't confuse YEAR with a year number in code — it's just a number."
    ],
    related: ["MIESIĄC", "DZIEŃ", "DATA"],
    tags: ["year", "grouping", "quarters"]
  },
  {
    name: "MIESIĄC",
    en: "MONTH",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Returns the month number from a date (1–12).",
    about: [
      "MONTH extracts the month as a number. It's the basis for seasonal analysis, budgets, and year-over-year comparisons.",
      "To show a month name, use TEXT(date, \"mmmm\") or CHOOSE(MONTH(date), \"January\", …). Remember that the name is text — a number is better for sorting."
    ],
    syntax: "MONTH(date)",
    args: [
      { n: "date", d: "A date or reference.", req: true }
    ],
    returns: "The month number 1–12.",
    examples: [
      { t: "Month number", f: "=MONTH(A2)", r: "12", n: "For 14 Dec 2026 it returns 12." },
      { t: "Month name", f: "=TEXT(A2, \"mmmm\")", r: "December", n: "The name depends on regional settings." },
      { t: "Quarter", f: "=ROUNDUP(MONTH(A2)/3, 0)", r: "4", n: "December belongs to the fourth quarter." }
    ],
    tips: [
      "For year-over-year comparisons, use the month number, not the name.",
      "Month names sort alphabetically, not chronologically — watch out.",
      "MONTH(date)+1 is handy for working out period boundaries."
    ],
    watch: [
      "It returns a number, not a name.",
      "A text date may give an error.",
      "December is 12, not 0."
    ],
    related: ["ROK", "DZIEŃ", "DATA"],
    tags: ["month", "seasonality", "quarters"]
  },
  {
    name: "DZIEŃ",
    en: "DAY",
    cat: "date",
    level: 1,
    since: "Every version",
    tagline: "Returns the day-of-month number (1–31).",
    about: [
      "DAY extracts the day from a date. On its own it isn't very exciting, but together with YEAR and MONTH it lets you break a date into parts and build your own keys.",
      "It's also useful for deadlines: if DAY(TODAY()) > 25, remind yourself to close the month."
    ],
    syntax: "DAY(date)",
    args: [
      { n: "date", d: "A date or reference.", req: true }
    ],
    returns: "The day number 1–31.",
    examples: [
      { t: "Day from a date", f: "=DAY(A2)", r: "14", n: "For 14 Dec 2026 it returns 14." },
      { t: "End of the month?", f: "=DAY(A2+1)=1", r: "TRUE", n: "If the next day is the first, the current one is the last day of the month." },
      { t: "Date key", f: "=YEAR(A2)&\"-\"&TEXT(MONTH(A2),\"00\")&\"-\"&TEXT(DAY(A2),\"00\")", r: "2026-12-14", n: "A sortable text key built from date parts." }
    ],
    tips: [
      "For the last day of the month, use DATE(YEAR(date), MONTH(date)+1, 0) — simpler than checking days.",
      "DAY doesn't tell you the day of the week — use WEEKDAY for that.",
      "Date formatting doesn't affect the DAY result."
    ],
    watch: [
      "It returns a number, not the day name.",
      "Text values may give an error.",
      "Day 0 in DATE has a special meaning — don't confuse it with DAY."
    ],
    related: ["ROK", "MIESIĄC", "DZIEŃ.TYG"],
    tags: ["day", "dates", "keys"]
  },
  {
    name: "DZIEŃ.TYG",
    en: "WEEKDAY",
    cat: "date",
    level: 2,
    since: "Every version",
    tagline: "Returns the weekday number — with a choice of numbering system.",
    about: [
      "WEEKDAY tells you which day of the week it is. By default Sunday = 1, Monday = 2. The second argument lets you change the start of the week — in Poland Monday = 1 is the natural choice.",
      "It's key to schedules, weekly reports, and weekend formatting. Combined with MOD and conditional formatting, it can highlight Saturdays and Sundays."
    ],
    syntax: "WEEKDAY(date, [return_type])",
    args: [
      { n: "date", d: "A date or reference.", req: true },
      { n: "return_type", d: "1 or omitted: Sunday=1; 2: Monday=1; 3: Monday=0.", req: false }
    ],
    returns: "The weekday number according to the chosen system.",
    examples: [
      { t: "Monday as 1", f: "=WEEKDAY(A2, 2)", r: "1", n: "For a Monday. Tuesday = 2, Sunday = 7." },
      { t: "Weekend?", f: "=WEEKDAY(A2, 2)>5", r: "TRUE", n: "Saturday and Sunday have numbers 6 and 7." },
      { t: "Day name", f: "=TEXT(A2, \"dddd\")", r: "Monday", n: "The name depends on regional settings." }
    ],
    tips: [
      "For reports, type 2 is usually the most intuitive — Monday as the first day of the week.",
      "For weekends, use the condition >5 with type 2.",
      "For the ISO week number, use ISOWEEKNUM, not WEEKDAY."
    ],
    watch: [
      "The default type 1 starts the week on Sunday — a common mistake.",
      "WEEKDAY doesn't return the day name.",
      "Excel's 1900 system has a historical bug involving 29 February 1900."
    ],
    related: ["NUM.TYG.ISO", "DNI.ROBOCZE", "DZIEŃ"],
    tags: ["week", "weekend", "schedule"]
  },
  {
    name: "NUM.TYG.ISO",
    en: "ISOWEEKNUM",
    cat: "date",
    level: 2,
    since: "Excel 2013+",
    tagline: "Returns the week number according to the ISO 8601 standard.",
    about: [
      "ISOWEEKNUM counts weeks the way most European systems do: the week starts on Monday, and the first week of the year is the one containing a Thursday.",
      "This matters because the \"ordinary\" week number and the ISO one can differ around the turn of the year. If you report weeks in an international company, use ISO consistently."
    ],
    syntax: "ISOWEEKNUM(date)",
    args: [
      { n: "date", d: "A date or reference.", req: true }
    ],
    returns: "The week number 1–53.",
    examples: [
      { t: "Week number", f: "=ISOWEEKNUM(A2)", r: "50", n: "For 14 Dec 2026. The result depends on the year's layout." },
      { t: "Week key", f: "=YEAR(A2)&\"-W\"&TEXT(ISOWEEKNUM(A2), \"00\")", r: "2026-W50", n: "A sortable week key for reports." },
      { t: "Start of the week", f: "=A2-WEEKDAY(A2,2)+1", r: "Monday", n: "Step back to the Monday of the current week." }
    ],
    tips: [
      "For weekly reports, use ISO if you work with other countries.",
      "A week number without a year can be confusing — always combine both.",
      "In a PivotTable you can group dates by week, but check whether the system matches ISO."
    ],
    watch: [
      "At the turn of the year, a week number may belong to a different calendar year.",
      "ISOWEEKNUM doesn't return the start date of the week.",
      "Don't confuse it with the US week-number system."
    ],
    related: ["DZIEŃ.TYG", "DNI.ROBOCZE", "DATA"],
    tags: ["week", "ISO", "reports"]
  },
  {
    name: "DNI.ROBOCZE",
    en: "NETWORKDAYS",
    cat: "date",
    level: 2,
    since: "Every version",
    tagline: "Counts working days between two dates, excluding weekends and holidays.",
    about: [
      "NETWORKDAYS answers the question \"how many working days pass from A to B?\". By default it skips Saturdays and Sundays, and optionally a list of holidays too.",
      "The result includes both the start and end dates. That matters when counting deadlines — if you start on Monday and finish on Tuesday, that's two working days."
    ],
    syntax: "NETWORKDAYS(start_date, end_date, [holidays])",
    args: [
      { n: "start_date", d: "The first day of the range.", req: true },
      { n: "end_date", d: "The last day of the range.", req: true },
      { n: "holidays", d: "A range of additional non-working dates.", req: false }
    ],
    returns: "The number of working days (can be negative if the end date is earlier).",
    examples: [
      { t: "Working days in a month", f: "=NETWORKDAYS(DATE(2026,12,1), DATE(2026,12,31), $H$2:$H$15)", r: "21", n: "H2:H15 is the list of holidays. The result includes both ends of the range." },
      { t: "Delivery time", f: "=NETWORKDAYS(A2, B2, Holidays)", r: "5", n: "If A2 is a Monday and B2 is a Friday, the result is 5 days." },
      { t: "Working days to date", f: "=NETWORKDAYS(DATE(2026,1,1), TODAY(), $H$2:$H$15)", r: "247", n: "Useful for tracking progress through the year." }
    ],
    tips: [
      "Always keep the holiday list in one range and pass it with $ locks.",
      "If you only want to exclude weekends, omit the third argument.",
      "To add working days, use WORKDAY."
    ],
    watch: [
      "The function counts days, not hours.",
      "The weekend is fixed (Saturday–Sunday); custom schedules are handled by NETWORKDAYS.INTL.",
      "Holidays must be real dates, not text."
    ],
    related: ["DZIEŃ.ROBOCZY", "DZIEŃ.TYG", "DATA"],
    tags: ["working days", "deadlines", "holidays"]
  },
  {
    name: "DZIEŃ.ROBOCZY",
    en: "WORKDAY",
    cat: "date",
    level: 2,
    since: "Every version",
    tagline: "Adds working days to a date, skipping weekends and holidays.",
    about: [
      "WORKDAY answers the question \"what date falls after X working days?\". It's the inverse of NETWORKDAYS — instead of counting days between dates, it moves a date by a given number of working days.",
      "Classic uses: SLA deadlines, deliveries, payments. If an order arrives on Friday and fulfillment takes 3 working days, the function points to Wednesday."
    ],
    syntax: "WORKDAY(start_date, days, [holidays])",
    args: [
      { n: "start_date", d: "The starting date.", req: true },
      { n: "days", d: "How many working days to add. A negative number moves the date back.", req: true },
      { n: "holidays", d: "A list of additional non-working days.", req: false }
    ],
    returns: "The date after adding the working days.",
    examples: [
      { t: "5-working-day deadline", f: "=WORKDAY(A2, 5, $H$2:$H$15)", r: "21 Dec 2026", n: "From the date in A2 it adds five working days, skipping weekends and holidays." },
      { t: "Deadline 10 days back", f: "=WORKDAY(TODAY(), -10)", r: "4 Dec 2026", n: "A negative number of days moves the date back." },
      { t: "SLA with a time", f: "=WORKDAY(A2, 2)+TIME(17,0,0)", r: "16 Dec 2026 17:00", n: "Adds a fixed end-of-day time." }
    ],
    tips: [
      "The holiday list should be a named range — it's easier to use in many formulas.",
      "For a custom weekend, use WORKDAY.INTL.",
      "Combined with NETWORKDAYS, you can build a full deadline calculator."
    ],
    watch: [
      "The start day isn't counted as one of the working days — the function starts from the next one.",
      "Text holidays don't work.",
      "With negative days, the result may fall before 1900 and return an error."
    ],
    related: ["DNI.ROBOCZE", "DZIŚ", "DATA"],
    tags: ["deadlines", "SLA", "working days"]
  },
  {
    name: "DNI",
    en: "DAYS",
    cat: "date",
    level: 1,
    since: "Excel 2013+",
    tagline: "Counts the difference in days between two dates.",
    about: [
      "DAYS returns the number of days from the start date to the end date. It's simpler and more readable than subtracting dates, though mathematically it gives the same result.",
      "The argument order can be confusing: the end date first, then the start date. If you pass them the other way round, you get a negative number."
    ],
    syntax: "DAYS(end_date, start_date)",
    args: [
      { n: "end_date", d: "The later date.", req: true },
      { n: "start_date", d: "The earlier date.", req: true }
    ],
    returns: "The number of days (can be negative).",
    examples: [
      { t: "Days between dates", f: "=DAYS(B2, A2)", r: "45", n: "45 days pass from A2 to B2." },
      { t: "Age in days", f: "=DAYS(TODAY(), A2)", r: "12,418", n: "The number of days from the date of birth to today." },
      { t: "Delay", f: "=DAYS(TODAY(), A2)", r: "-3", n: "A negative result means the deadline hasn't passed yet (with this argument order)." }
    ],
    tips: [
      "For working days, use NETWORKDAYS, not DAYS.",
      "For a difference in months or years, use DATEDIF — it's available, though Excel doesn't suggest it in autocomplete.",
      "Remember the order: end first, then start."
    ],
    watch: [
      "The result ignores weekends and holidays.",
      "Dates must be real dates.",
      "A difference in days isn't the same as a difference in years."
    ],
    related: ["DNI.ROBOCZE", "DATA", "DZIŚ"],
    tags: ["difference", "days", "age"]
  }
]);
