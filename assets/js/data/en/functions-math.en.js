/* ARKUSZ — English translation: functions-math.js */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.enCategories = [
  { id: "math", label: "Math", en: "Math", icon: "sigma", color: "#0f6b4f", desc: "Counting, conditional sums, rounding." },
  { id: "stats", label: "Statistics", en: "Statistics", icon: "chart", color: "#31649b", desc: "Averages, spread, correlation, distributions." },
  { id: "logic", label: "Logical", en: "Logical", icon: "branch", color: "#8a5a2b", desc: "Decisions, conditions, error handling." },
  { id: "text", label: "Text", en: "Text", icon: "type", color: "#76569b", desc: "Joining, slicing, cleaning text." },
  { id: "lookup", label: "Lookup", en: "Lookup", icon: "target", color: "#b4552d", desc: "Finding data in tables." },
  { id: "date", label: "Date & time", en: "Date & time", icon: "clock", color: "#2c7375", desc: "Dates, weeks, working days." },
  { id: "finance", label: "Financial", en: "Financial", icon: "coins", color: "#8a741f", desc: "Instalments, interest, the time value of money." },
  { id: "info", label: "Information", en: "Information", icon: "info", color: "#5b6b63", desc: "Checking types and errors." },
  { id: "arrays", label: "Dynamic arrays", en: "Dynamic arrays", icon: "grid", color: "#0e6f8a", desc: "Modern formulas that return ranges." }
];

ARKUSZ.enLevels = {
  1: { label: "Beginner", short: "01" },
  2: { label: "Intermediate", short: "02" },
  3: { label: "Advanced", short: "03" }
};

ARKUSZ.enFunctions = (ARKUSZ.enFunctions || []).concat([
  {
    name: "SUMA",
    en: "SUM",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Adds numbers from ranges, cells, and values typed directly into the formula.",
    about: [
      "SUM is the first function most people learn — and rightly so. In practice, though, it is more than the AutoSum button. It can add several separate ranges, skip text cells, and include values typed straight into the formula.",
      "Imagine you are collecting receipts. SUM is the cashier who takes only the ones with an amount and quietly puts aside the notes marked \"to check\". In ranges it ignores text and empty cells, but errors (such as #DIV/0!) still spoil the result."
    ],
    syntax: "SUM(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range, cell, or number. Required.", req: true },
      { n: "number2…", d: "Further ranges or numbers — up to 255 arguments.", req: false }
    ],
    returns: "The sum of all numeric values. Text and empty cells inside ranges are ignored.",
    examples: [
      { t: "Sum of a column", f: "=SUM(B2:B13)", r: "PLN 48,320.00", n: "The most common case: one range and the answer is ready. Press Alt+= and Excel proposes the range above the active cell." },
      { t: "Two separate ranges", f: "=SUM(B2:B13, E2:E13)", r: "PLN 61,480.00", n: "Arguments are separated by commas. Ranges do not have to sit next to each other." },
      { t: "Sum with a calculation inside", f: "=SUM(B2:B13, C2*0.23)", r: "PLN 48,320.00 + VAT", n: "SUM also accepts the result of an operation. Just remember that C2*0.23 is calculated first." }
    ],
    tips: [
      "Alt+= inserts SUM with an automatically detected range — it also works across several selected rows at once.",
      "Read a range's totals without writing a formula: sum, average, and count appear on the status bar.",
      "In an Excel table use the total row (Table Design → Total Row). It expands together with the data."
    ],
    watch: [
      "An error in one cell of the range breaks the whole sum — SUM does not skip errors.",
      "Numbers stored as text (for example from an import) are not added. Check whether they are right-aligned.",
      "Do not include the total row in the summed range — the classic double-counting mistake."
    ],
    related: ["SUMA.JEŻELI", "SUMA.WARUNKÓW", "SUMA.ILOCZYNÓW"],
    tags: ["basics", "summing", "ranges"]
  },
  {
    name: "SUMA.JEŻELI",
    en: "SUMIF",
    cat: "math",
    level: 1,
    since: "Excel 2007+",
    tagline: "Adds only those values that meet a single condition.",
    about: [
      "SUMIF answers the question: \"how much in total, but only for…?\". You give the range where the condition is checked, the condition itself, and — optionally — the range the sum should come from.",
      "It is like counting only those receipts that carry the label \"North\". The rest stay in the box. If there is more than one condition, move on to SUMIFS."
    ],
    syntax: "SUMIF(range, criteria, [sum_range])",
    args: [
      { n: "range", d: "The range where the condition is checked (for example a region column).", req: true },
      { n: "criteria", d: "The condition: a number, text, comparison (\"<100\"), date, or cell reference.", req: true },
      { n: "sum_range", d: "What to add up. If omitted, Excel sums the range from the first argument.", req: false }
    ],
    returns: "The sum of the values in the sum range for the rows that meet the criteria.",
    examples: [
      { t: "Total for a region", f: "=SUMIF(B2:B200, \"North\", D2:D200)", r: "PLN 18,940.00", n: "Column B is searched for \"North\", and the amounts are summed from column D." },
      { t: "Values above a threshold", f: "=SUMIF(D2:D200, \">1000\")", r: "PLN 42,300.00", n: "When the third argument is omitted, the sum is taken from the same range where the condition is checked." },
      { t: "Condition from a cell", f: "=SUMIF(B2:B200, F1, D2:D200)", r: "depends on F1", n: "Type \"North\" in F1. Changing that cell changes the result immediately — you do not edit the formula." },
      { t: "Part of a text string", f: "=SUMIF(A2:A200, \"*PRO*\", D2:D200)", r: "PLN 7,120.00", n: "The asterisk stands for any sequence of characters. \"*PRO*\" catches \"PRO-2026\", \"project\", and \"apro\". Case does not matter." }
    ],
    tips: [
      "Build a numeric condition from a cell with the ampersand: \">\"&F1. A bare \">F1\" will be treated as text.",
      "Compare dates through DATE(): \">=\"&DATE(2026,1,1), because Excel stores dates as numbers.",
      "The criterion \"<>\" (not equal to blank) counts all non-empty cells."
    ],
    watch: [
      "The sum range is matched by position, not by heading. Both ranges should be the same size.",
      "SUMIF handles only one condition. Two conditions need SUMIFS.",
      "Whole-column references (A:A) work, but on large files they are slower than a table range."
    ],
    related: ["SUMA.WARUNKÓW", "ILE.JEŻELI", "ŚREDNIA.JEŻELI"],
    tags: ["conditions", "summing", "reports"]
  },
  {
    name: "SUMA.WARUNKÓW",
    en: "SUMIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Adds values that meet several conditions at once (AND).",
    about: [
      "SUMIFS is the older multi-criteria sibling of SUMIF. Every criteria pair must be met at the same time — this is AND logic, not OR.",
      "The argument order differs from SUMIF: first you say what to sum, and only then do you list the conditions. This is a common source of mistakes, so remember the rule \"result first, filters later\"."
    ],
    syntax: "SUMIFS(sum_range, range1, criteria1, [range2, criteria2], …)",
    args: [
      { n: "sum_range", d: "The column or range holding the values to add up.", req: true },
      { n: "range1", d: "The first range where a condition is checked.", req: true },
      { n: "criteria1", d: "The condition for the first range.", req: true },
      { n: "range2…", d: "Further range–condition pairs (up to 127 pairs).", req: false }
    ],
    returns: "The sum of the values for which all the given conditions are met.",
    examples: [
      { t: "Region + month", f: "=SUMIFS(D2:D500, B2:B500, \"North\", C2:C500, \"Jan\")", r: "PLN 6,240.00", n: "Column D is summed only where the region is North and the month is Jan." },
      { t: "Date range", f: "=SUMIFS(D2:D500, A2:A500, \">=\"&DATE(2026,1,1), A2:A500, \"<=\"&DATE(2026,3,31))", r: "PLN 31,800.00", n: "Two conditions on the same column act as a from–to interval." },
      { t: "Exclusion", f: "=SUMIFS(D2:D500, B2:B500, \"<>North\")", r: "PLN 42,010.00", n: "\"<>\" means \"not equal to\". Great for \"everything except…\" totals." }
    ],
    tips: [
      "Keep thresholds in cells and build conditions with them: \">=\"&F2 and \"<=\"&F3.",
      "For date intervals use the same column twice — it is legal and readable.",
      "If you need OR logic, use SUM(SUMIFS(...), SUMIFS(...)) or SUMPRODUCT."
    ],
    watch: [
      "All range pairs must be exactly the same size, otherwise you get #VALUE!.",
      "Do not swap the order: the sum range always comes first.",
      "Text criteria are not case-sensitive, but text comparisons can be sensitive to spaces — clean your data."
    ],
    related: ["SUMA.JEŻELI", "ILE.WARUNKÓW", "ŚREDNIA.WARUNKÓW"],
    tags: ["conditions", "reports", "dates"]
  },
  {
    name: "ILE.LICZB",
    en: "COUNT",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Counts cells that contain numbers — and only numbers.",
    about: [
      "COUNT does not count \"everything\", only cells with a numeric value. A date is a number too, so it is counted. Text, blanks, and errors are not.",
      "It is a control function: when COUNT returns fewer results than COUNTA after a data import, that is a signal that some numbers were stored as text."
    ],
    syntax: "COUNT(value1, [value2], …)",
    args: [
      { n: "value1", d: "A range, array, or single value.", req: true },
      { n: "value2…", d: "Further ranges or values (up to 255).", req: false }
    ],
    returns: "The number of cells containing numbers (dates and times count as well).",
    examples: [
      { t: "How many numeric results?", f: "=COUNT(D2:D200)", r: "186", n: "Out of 200 rows only 186 hold a number. The other 14 are empty or text." },
      { t: "Import check", f: "=COUNT(D2:D200) / COUNTA(D2:D200)", r: "186 / 200", n: "If the denominator is larger, 14 cells are not numbers — check whether the amounts arrived as text." }
    ],
    tips: [
      "Dates are numbers — COUNT handles them without a problem.",
      "To count non-empty cells (including text), use COUNTA.",
      "To count by condition use COUNTIF, not COUNT."
    ],
    watch: [
      "A number stored as text (\"1,200\") is not counted.",
      "Logical TRUE/FALSE values in a range are not counted; passed directly as arguments, they are.",
      "Errors in the range do not bother COUNT, but they can break other calculations."
    ],
    related: ["ILE.NIEPUSTYCH", "ILE.JEŻELI", "CZY.LICZBA"],
    tags: ["counting", "checks", "import"]
  },
  {
    name: "ILE.JEŻELI",
    en: "COUNTIF",
    cat: "math",
    level: 1,
    since: "Excel 2007+",
    tagline: "Counts the cells that meet a single condition.",
    about: [
      "COUNTIF is a counter with a filter. Instead of summing amounts, you count occurrences: how many orders from the North region, how many ratings above 4, how many times the same e-mail repeats.",
      "It is perfect for quick data-quality checks — duplicates, empty values, unusual entries."
    ],
    syntax: "COUNTIF(range, criteria)",
    args: [
      { n: "range", d: "The range where you look for the condition.", req: true },
      { n: "criteria", d: "A number, text, comparison, or reference.", req: true }
    ],
    returns: "The number of cells that meet the criteria.",
    examples: [
      { t: "Number of orders in a region", f: "=COUNTIF(B2:B200, \"North\")", r: "54", n: "Counts the occurrences of the text \"North\" in column B." },
      { t: "Ratings above 4", f: "=COUNTIF(E2:E200, \">4\")", r: "71", n: "A numeric condition is written inside quotation marks." },
      { t: "Duplicates", f: "=COUNTIF($A$2:$A$200, A2)>1", r: "TRUE", n: "A formula for checking whether a given identifier appears more than once. Paste it next to the data and filter on TRUE." },
      { t: "Empty cells", f: "=COUNTIF(A2:A200, \"\")", r: "8", n: "Empty quotation marks count blank cells plus those whose formula returns \"\"." }
    ],
    tips: [
      "Wildcards work as in SUMIF: \"*@gmail.com\" counts Gmail addresses.",
      "A question mark \"?\" stands for exactly one character.",
      "To count unique values, combine it with UNIQUE and COUNT."
    ],
    watch: [
      "Text criteria are not case-sensitive.",
      "\">\"&F1 is safer than hard-coding a threshold.",
      "A range containing errors can distort the result — clean the data first."
    ],
    related: ["ILE.WARUNKÓW", "SUMA.JEŻELI", "UNIKAT"],
    tags: ["counting", "conditions", "duplicates"]
  },
  {
    name: "ILE.WARUNKÓW",
    en: "COUNTIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Counts the rows that meet several conditions at once.",
    about: [
      "COUNTIFS works like a filter with several fields: region = North AND status = completed AND date within this quarter. It returns the number of rows that pass all the filters.",
      "This is a control function in reports: before you trust a total, check how many records it was calculated on."
    ],
    syntax: "COUNTIFS(range1, criteria1, [range2, criteria2], …)",
    args: [
      { n: "range1", d: "The first range to check.", req: true },
      { n: "criteria1", d: "The condition for the first range.", req: true },
      { n: "range2…", d: "Further range–condition pairs (up to 127).", req: false }
    ],
    returns: "The number of rows that meet all the conditions.",
    examples: [
      { t: "Two conditions", f: "=COUNTIFS(B2:B500, \"North\", F2:F500, \"completed\")", r: "38", n: "Only rows that are both North and have the status completed." },
      { t: "Date interval", f: "=COUNTIFS(A2:A500, \">=\"&DATE(2026,1,1), A2:A500, \"<=\"&DATE(2026,1,31))", r: "112", n: "January 2026. Two conditions on the same column are normal practice." },
      { t: "Completeness check", f: "=COUNTIFS(D2:D500, \"<>\", E2:E500, \"<>\")", r: "476", n: "Counts the rows where the two key columns are not empty." }
    ],
    tips: [
      "Combined with COUNT it gives a quick audit: how many records, how many complete, how many excluded.",
      "For OR logic, add two COUNTIFS together (watch out for double-counting the overlap).",
      "In Excel tables use structured references — they expand on their own."
    ],
    watch: [
      "All ranges must be the same size.",
      "Blank cells and cells containing \"\" are sometimes counted differently depending on the data source — test it on a sample.",
      "Text criteria ignore case."
    ],
    related: ["ILE.JEŻELI", "SUMA.WARUNKÓW", "FILTRUJ"],
    tags: ["counting", "conditions", "audit"]
  },
  {
    name: "ŚREDNIA",
    en: "AVERAGE",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Calculates the arithmetic mean of numeric values.",
    about: [
      "AVERAGE adds the numbers and divides by how many there are — but only those that are numbers. Empty cells and text are skipped, so the denominator can be smaller than it looks.",
      "It is the simplest measure of the \"typical level\", but it is sensitive to outliers. One very large amount can pull the average up more than ten typical ones."
    ],
    syntax: "AVERAGE(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The sum of the numbers divided by their count. If there are no numbers — #DIV/0!.",
    examples: [
      { t: "Average sales", f: "=AVERAGE(D2:D200)", r: "PLN 1,284.50", n: "It divides by the number of cells with numbers, not by the number of rows." },
      { t: "Average excluding zero", f: "=AVERAGEIF(D2:D200, \">0\")", r: "PLN 1,402.10", n: "Zeros are numbers and plain AVERAGE includes them. If zero means \"no data\", use a condition." },
      { t: "Weighted average", f: "=SUMPRODUCT(C2:C10, D2:D10)/SUM(D2:D10)", r: "3.84", n: "When each grade has a different weight, a plain average lies." }
    ],
    tips: [
      "Check whether the data contains zeros pretending to be missing data — that is the most common averaging mistake.",
      "Use MEDIAN to compare with the mean; if they differ sharply, the distribution is skewed.",
      "AVERAGEIF and AVERAGEIFS let you average within segments."
    ],
    watch: [
      "An error anywhere in the range spoils the result.",
      "An average says nothing about the spread — two people can share the same average and have completely different results.",
      "Round only the final result, not the components."
    ],
    related: ["MEDIANA", "ŚREDNIA.JEŻELI", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["averages", "statistics", "reports"]
  },
  {
    name: "ŚREDNIA.JEŻELI",
    en: "AVERAGEIF",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Calculates the average only for the rows that meet a single condition.",
    about: [
      "AVERAGEIF filters first, then averages. It works like SUMIF, but instead of the total it returns the mean of the selected values.",
      "It is useful when comparing segments: average order value in a region, average rating in a team, average handling time for a category."
    ],
    syntax: "AVERAGEIF(range, criteria, [average_range])",
    args: [
      { n: "range", d: "The range where the condition is checked.", req: true },
      { n: "criteria", d: "The condition (text, number, comparison).", req: true },
      { n: "average_range", d: "The values to average. Defaults to the same range as range.", req: false }
    ],
    returns: "The average of the values that meet the condition. If nothing matches — #DIV/0!.",
    examples: [
      { t: "Average in a region", f: "=AVERAGEIF(B2:B200, \"North\", D2:D200)", r: "PLN 1,356.00", n: "Averages only the orders from the North." },
      { t: "Average of ratings above 3", f: "=AVERAGEIF(E2:E200, \">3\")", r: "4.12", n: "It skips ratings 1–3, but still divides by the number of ratings that meet the condition." },
      { t: "No blanks", f: "=AVERAGEIF(D2:D200, \"<>\", D2:D200)", r: "PLN 1,290.00", n: "The \"<>\" condition rejects empty cells. Sometimes it is the only way to keep the average stable." }
    ],
    tips: [
      "For two or more conditions use AVERAGEIFS.",
      "Remember that the criterion can be a cell reference — build a small filter panel.",
      "If the result should be 0 instead of an error, wrap the formula in IFERROR."
    ],
    watch: [
      "The average range is matched by position, not by column name.",
      "Zeros in the data are included in the average unless you exclude them with a condition.",
      "No matches produce an error, not zero."
    ],
    related: ["ŚREDNIA.WARUNKÓW", "SUMA.JEŻELI", "ILE.JEŻELI"],
    tags: ["averages", "conditions", "segments"]
  },
  {
    name: "ŚREDNIA.WARUNKÓW",
    en: "AVERAGEIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "The average for rows that meet several conditions at once.",
    about: [
      "This is the multi-criteria version of AVERAGEIF. First you give the range to average, then the condition pairs — similar to SUMIFS.",
      "It works well in segment analysis: average delivery cost for a given region and month, average handling time for a priority and team."
    ],
    syntax: "AVERAGEIFS(average_range, range1, criteria1, [range2, criteria2], …)",
    args: [
      { n: "average_range", d: "The values the average is calculated from.", req: true },
      { n: "range1", d: "The first condition range.", req: true },
      { n: "criteria1", d: "The condition for the first range.", req: true },
      { n: "range2…", d: "Further range–condition pairs.", req: false }
    ],
    returns: "The average of the values that meet all the conditions.",
    examples: [
      { t: "Region + category", f: "=AVERAGEIFS(D2:D500, B2:B500, \"North\", C2:C500, \"Coffee\")", r: "PLN 842.00", n: "The average order value for coffee in the North." },
      { t: "Date interval", f: "=AVERAGEIFS(D2:D500, A2:A500, \">=\"&DATE(2026,1,1), A2:A500, \"<=\"&DATE(2026,3,31))", r: "PLN 1,102.00", n: "The average in the first quarter of 2026." },
      { t: "Above a threshold", f: "=AVERAGEIFS(D2:D500, D2:D500, \">1000\", B2:B500, \"South\")", r: "PLN 2,410.00", n: "The average of large orders from the South only." }
    ],
    tips: [
      "Keep thresholds in cells and build criteria with \">=\"&F2 — the report becomes controllable.",
      "To check how many rows you are averaging, use COUNTIFS with the same conditions.",
      "Do not average percentages without weights — use SUMPRODUCT."
    ],
    watch: [
      "All ranges must be the same size.",
      "No matches return #DIV/0!.",
      "Empty cells in the average range are skipped — usually good, but not always."
    ],
    related: ["ŚREDNIA.JEŻELI", "SUMA.WARUNKÓW", "ILE.WARUNKÓW"],
    tags: ["averages", "conditions", "quarters"]
  },
  {
    name: "MAX",
    en: "MAX",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Returns the largest number in a range.",
    about: [
      "MAX finds the record: the highest sale, the longest time, the top rating. In ranges it ignores text and blanks, so you do not have to remove them.",
      "It is worth remembering that if a range contains not a single number, MAX returns 0 — not an error. This is a frequent source of surprise with empty reports."
    ],
    syntax: "MAX(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The largest numeric value. With no numbers — 0.",
    examples: [
      { t: "Highest sale", f: "=MAX(D2:D500)", r: "PLN 9,840.00", n: "It returns the value, not the whole row. To find out who achieved it, use XLOOKUP." },
      { t: "Maximum across several columns", f: "=MAX(B2:B50, D2:D50, F2:F50)", r: "PLN 12,400.00", n: "MAX accepts many ranges." },
      { t: "Maximum with a condition", f: "=MAXIFS(D2:D500, B2:B500, \"North\")", r: "PLN 7,200.00", n: "MAXIFS (Excel 365) filters before looking for the maximum." }
    ],
    tips: [
      "MAX instead of sorting descending — faster and without reordering the data.",
      "To find the latest date, use MAX on a date column; format the result as a date.",
      "If you need the second result, use LARGE(range, 2)."
    ],
    watch: [
      "Empty ranges give 0, not an error.",
      "Text numbers are ignored.",
      "MAX will not find the row — it returns only the value."
    ],
    related: ["MIN", "RANGA", "X.WYSZUKAJ"],
    tags: ["minimum", "maximum", "ranking"]
  },
  {
    name: "MIN",
    en: "MIN",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Returns the smallest number in a range.",
    about: [
      "MIN is the mirror image of MAX: the lowest cost, the shortest time, the smallest reserve. It ignores text and empty cells.",
      "Like MAX, it returns 0 when the range holds no numbers. When checking stock levels this can hide missing data — verify with COUNT."
    ],
    syntax: "MIN(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The smallest numeric value. With no numbers — 0.",
    examples: [
      { t: "Lowest cost", f: "=MIN(D2:D500)", r: "PLN 18.90", n: "The cheapest item in the cost column." },
      { t: "Minimum with a condition", f: "=MINIFS(D2:D500, B2:B500, \"North\")", r: "PLN 24.00", n: "MINIFS is available in Excel 365." },
      { t: "Earliest date", f: "=MIN(A2:A500)", r: "2 Jan 2026", n: "Change the date format with Ctrl+1. The value is still a number." }
    ],
    tips: [
      "For the second smallest value use SMALL(range, 2).",
      "MIN with dates is excellent for finding the start of a period.",
      "If the minimum is 0 but you expect positive numbers, check whether the data contains empty cells with a formula returning 0."
    ],
    watch: [
      "Empty ranges give 0.",
      "Text numbers are ignored.",
      "MIN cannot tell zero from missing data — that is your analytical call."
    ],
    related: ["MAX", "RANGA", "ŚREDNIA"],
    tags: ["minimum", "maximum", "checks"]
  },
  {
    name: "ZAOKR",
    en: "ROUND",
    cat: "math",
    level: 1,
    since: "All versions",
    tagline: "Rounds a number to the given number of decimal places.",
    about: [
      "ROUND changes the value, not just the appearance. That is the key difference from formatting: a formatted number still has full precision, a rounded one does not.",
      "The second argument says how many decimal places to keep. A negative value rounds to tens, hundreds, and so on. Excel rounds halves away from zero (2.5 → 3; -2.5 → -3)."
    ],
    syntax: "ROUND(number, num_digits)",
    args: [
      { n: "number", d: "The value to round.", req: true },
      { n: "num_digits", d: "The number of decimal places. 0 = whole number, -1 = tens, -2 = hundreds.", req: true }
    ],
    returns: "The rounded numeric value.",
    examples: [
      { t: "Two decimal places", f: "=ROUND(1234.5678, 2)", r: "1234.57", n: "Two decimal places are kept." },
      { t: "To hundreds", f: "=ROUND(1234.5678, -2)", r: "1200", n: "A negative digit count rounds to the left of the decimal point." },
      { t: "Price with VAT", f: "=ROUND(A2*1.23, 2)", r: "PLN 24.59", n: "First calculate the full value, then round to cents." },
      { t: "Rounding up", f: "=ROUNDUP(A2, 0)", r: "25", n: "When you must stay within whole units — use ROUNDUP." }
    ],
    tips: [
      "For display purposes prefer a number format (Ctrl+1) over ROUND — you keep the precision.",
      "With costs, round only the final result, not every component.",
      "ROUNDUP, ROUNDDOWN, and INT are separate functions with different rules."
    ],
    watch: [
      "The \"2 decimal places\" format does not change the value used in calculations.",
      "Floating-point quirks (0.1+0.2) can surprise you — they are not ROUND's fault.",
      "Do not round tax rates before multiplying, or the errors accumulate."
    ],
    related: ["MOD", "SEKWENCJA", "MAX"],
    tags: ["rounding", "money", "precision"]
  },
  {
    name: "MOD",
    en: "MOD",
    cat: "math",
    level: 2,
    since: "All versions",
    tagline: "Returns the remainder of a division — indispensable for parity and cycles.",
    about: [
      "MOD answers the question \"what is left after dividing?\". 7 divided by 3 leaves 2. It is a simple mechanism that solves a surprising number of spreadsheet problems.",
      "With MOD you can check whether a row is even, whether a full week has passed, or whether a period number repeats. In Excel the result takes the sign of the divisor — MOD(-1,3) returns 2, not -1."
    ],
    syntax: "MOD(number, divisor)",
    args: [
      { n: "number", d: "The number whose remainder you want.", req: true },
      { n: "divisor", d: "What you divide by. It cannot be zero.", req: true }
    ],
    returns: "The remainder of the division, with the sign of the divisor.",
    examples: [
      { t: "Row parity", f: "=MOD(ROW(), 2)=0", r: "TRUE / FALSE", n: "The classic formula for zebra stripes in conditional formatting." },
      { t: "Remainder after packing", f: "=MOD(17, 5)", r: "2", n: "17 items in packs of 5: three full packs and 2 items left over." },
      { t: "Is it a full hour?", f: "=MOD(HOUR(A2), 1)=0", r: "TRUE", n: "HOUR extracts the hour; MOD checks whether it is a full hour." }
    ],
    tips: [
      "Zebra stripes: =MOD(ROW(),2)=0 is lighter than counting by hand.",
      "For cyclical numbers (1,2,3,1,2,3) use MOD(n-1,3)+1.",
      "MOD with time values is excellent for schedules."
    ],
    watch: [
      "A divisor of 0 gives #DIV/0!.",
      "The sign of the result depends on the divisor — that is not a bug, it is the definition.",
      "MOD is no substitute for rounding."
    ],
    related: ["ZAOKR", "SEKWENCJA", "SUMA.WARUNKÓW"],
    tags: ["remainder", "parity", "cycles"]
  },
  {
    name: "SUMA.ILOCZYNÓW",
    en: "SUMPRODUCT",
    cat: "math",
    level: 3,
    since: "All versions",
    tagline: "Multiplies corresponding array elements and sums the results.",
    about: [
      "SUMPRODUCT does two things at once: it multiplies successive pairs of values, then sums the products. The classic uses are the weighted average and multi-condition sums without helper columns.",
      "In modern Excel many of these tasks are taken over by dynamic arrays and LET, but SUMPRODUCT is still flawless when you need to calculate something \"in place\", without spilling helper ranges."
    ],
    syntax: "SUMPRODUCT(array1, [array2], …)",
    args: [
      { n: "array1", d: "The first array or range.", req: true },
      { n: "array2…", d: "Further arrays of the same size.", req: false }
    ],
    returns: "The sum of the products of corresponding elements.",
    examples: [
      { t: "Weighted average", f: "=SUMPRODUCT(C2:C6, D2:D6)/SUM(D2:D6)", r: "3.84", n: "C = grades, D = weights. We divide by the sum of the weights so the result makes sense." },
      { t: "Sum with two conditions (AND)", f: "=SUMPRODUCT((B2:B100=\"North\")*(C2:C100=\"Coffee\")*D2:D100)", r: "PLN 4,820.00", n: "TRUE/FALSE turns into 1/0, so the multiplication acts as a filter." },
      { t: "Sum with OR logic", f: "=SUMPRODUCT(((B2:B100=\"North\")+(B2:B100=\"South\"))*D2:D100)", r: "PLN 12,300.00", n: "Adding conditions gives OR. Beware: a row meeting both conditions would be counted twice." },
      { t: "Dot product", f: "=SUMPRODUCT({1;2;3}, {4;5;6})", r: "32", n: "1*4 + 2*5 + 3*6 = 32. Pure array mathematics." }
    ],
    tips: [
      "All arrays must be exactly the same size — otherwise #VALUE!.",
      "Instead of multiplying by conditions, newer versions let you use FILTER and SUM — that reads more clearly.",
      "For a weighted average always divide by the sum of the weights, not by the number of observations."
    ],
    watch: [
      "OR logic through addition can double-count the overlap.",
      "Empty cells are treated as 0 — usually helpful, but sometimes misleading.",
      "SUMPRODUCT is not limited by the @ sign the way ordinary array formulas are."
    ],
    related: ["SUMA", "ŚREDNIA", "FILTRUJ"],
    tags: ["arrays", "weighted average", "conditions"]
  }
]);
