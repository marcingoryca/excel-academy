/* ARKUSZ — English translation: functions-logic-text.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enFunctions = (ARKUSZ.enFunctions || []).concat([
  {
    name: "JEŻELI",
    en: "IF",
    cat: "logic",
    level: 1,
    since: "All versions",
    tagline: "Makes a decision: if the condition holds, one thing; otherwise, another.",
    about: [
      "IF is a fork in the road. It tests a condition and then picks one of two paths. The condition must evaluate to TRUE or FALSE — Excel automatically converts numbers and text to logical values.",
      "You can nest IFs, but each level makes the formula harder to read. In newer versions, instead of five IFs inside each other, it is better to use IFS or SWITCH."
    ],
    syntax: "IF(logical_test, value_if_true, [value_if_false])",
    args: [
      { n: "logical_test", d: "Condition, e.g. A2>100 or B2=\"North\".", req: true },
      { n: "value_if_true", d: "What to return when the condition is met.", req: true },
      { n: "value_if_false", d: "What to return otherwise. Defaults to FALSE.", req: false }
    ],
    returns: "One of two values — of any type.",
    examples: [
      { t: "Sales threshold", f: '=IF(D2>=1000, "target", "below")', r: "target", n: "If the amount in D2 is at least 1000, \"target\" appears." },
      { t: "Two thresholds (nesting)", f: '=IF(D2>=2000, "A", IF(D2>=1000, "B", "C"))', r: "B", n: "It works, but with three or more thresholds IFS will be more readable." },
      { t: "Empty result instead of zero", f: '=IF(A2="", "", A2*1.23)', r: "24.60", n: "Before calculating, check whether the cell is not empty. You will avoid misleading zeros." },
      { t: "Text condition", f: '=IF(B2="North", "priority", "standard")', r: "priority", n: "Text comparisons are not case-sensitive." }
    ],
    tips: [
      "Combine conditions with AND / OR instead of nesting more IFs.",
      "Do not write =IF(A2>0,TRUE,FALSE) — =A2>0 is enough.",
      "In modern Excel, IFS reads like a list of cases: condition1 → result1, condition2 → result2."
    ],
    watch: [
      "Quotation marks around text are mandatory; around numbers they are not.",
      "\"100\" (text) and 100 (number) are not the same thing.",
      "Nesting too deeply is hard to maintain — split the formula into helper columns or use LET."
    ],
    related: ["WARUNKI", "PRZEŁĄCZ", "ORAZ", "JEŻELI.BŁĄD"],
    tags: ["conditions", "decisions", "basics"]
  },
  {
    name: "WARUNKI",
    en: "IFS",
    cat: "logic",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Multiple conditions in one formula — without nesting IFs.",
    about: [
      "IFS tests conditions in order and returns the result of the first one that is met. It is like a list of cases in a manual: “if A, do this; if B, do that”.",
      "The order matters enormously. If you test “>0” first, the condition “>1000” will never get a chance to apply to the value 1200. Always set thresholds from the most specific to the most general."
    ],
    syntax: "IFS(condition1, result1, [condition2, result2], …, [TRUE, default_result])",
    args: [
      { n: "condition1", d: "First logical test.", req: true },
      { n: "result1", d: "Result if condition1 is true.", req: true },
      { n: "condition2…", d: "Further condition–result pairs (up to 127).", req: false },
      { n: "TRUE, default_result", d: "The last pair as a fallback default.", req: false }
    ],
    returns: "The result of the first condition that is met, or #N/A if none matches.",
    examples: [
      { t: "Sales thresholds", f: '=IFS(D2>=2000, "A", D2>=1000, "B", TRUE, "C")', r: "B", n: "Order from the highest threshold. The final TRUE pair catches everything else." },
      { t: "Order status", f: '=IFS(F2="completed", "OK", F2="cancelled", "STOP", TRUE, "in progress")', r: "OK", n: "More readable than three nested IFs." },
      { t: "No fallback", f: '=IFS(D2>1000, "large")', r: "#N/A", n: "When no condition matches, the result is an error. Add a TRUE, “small” pair if possible." }
    ],
    tips: [
      "Always add a final TRUE, default_result pair unless the error is intentional.",
      "If there are very many conditions or they all concern one value, use SWITCH.",
      "Keep thresholds in cells — IFS(D2>=$F$2, …) is easier to change."
    ],
    watch: [
      "The order of conditions changes the result.",
      "No match gives #N/A.",
      "In older Excel versions the function may be unavailable — then IF remains."
    ],
    related: ["JEŻELI", "PRZEŁĄCZ", "LUB"],
    tags: ["conditions", "thresholds", "readability"]
  },
  {
    name: "PRZEŁĄCZ",
    en: "SWITCH",
    cat: "logic",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Picks a result based on the exact value of an expression.",
    about: [
      "SWITCH works like a switchboard: it takes one value and compares it against a list of possibilities. It is more convenient than several IFs when you check specific codes, categories or names.",
      "Unlike IFS, you do not build comparisons (“>=1000”); you just provide a value and its result. At the end you can add a default value."
    ],
    syntax: "SWITCH(expression, value1, result1, [value2, result2], …, [default])",
    args: [
      { n: "expression", d: "The value or formula you are comparing.", req: true },
      { n: "value1", d: "First possible variant.", req: true },
      { n: "result1", d: "What to return when expression equals value1.", req: true },
      { n: "default", d: "The last, optional argument — the result when nothing matches.", req: false }
    ],
    returns: "The result of the matched variant, the default value, or #N/A.",
    examples: [
      { t: "Region code", f: '=SWITCH(B2, "N", "North", "S", "South", "W", "West", "other")', r: "North", n: "The last argument is the default value for unknown codes." },
      { t: "Month to quarter", f: '=SWITCH(MONTH(A2), 1, "Q1", 2, "Q1", 3, "Q1", 4, "Q2", 5, "Q2", 6, "Q2", "Q3/Q4")', r: "Q1", n: "It works, but with more variants a mapping table will be better." },
      { t: "No match", f: '=SWITCH(B2, "N", "North", "S", "South")', r: "#N/A", n: "Without a default value, an unknown code returns an error." }
    ],
    tips: [
      "To map many values, use a lookup table + XLOOKUP — it is easier to extend.",
      "Values must be exact; SWITCH does not support wildcards.",
      "The default value is optional, but in practice it is almost always worth adding."
    ],
    watch: [
      "This is not a programming “switch” — there is no fall-through and there are no ranges.",
      "Text comparisons are not case-sensitive.",
      "Very long lists are hard to maintain — consider a mapping table."
    ],
    related: ["WARUNKI", "JEŻELI", "X.WYSZUKAJ"],
    tags: ["categories", "mapping", "codes"]
  },
  {
    name: "ORAZ",
    en: "AND",
    cat: "logic",
    level: 1,
    since: "All versions",
    tagline: "Returns TRUE only when all conditions are met.",
    about: [
      "AND is the logic of “and”. All conditions must be true at once. If even one fails, the result is FALSE.",
      "It is most often used inside IF, IFS or conditional formatting. On its own it only returns TRUE/FALSE — sometimes that is enough, e.g. in a check column."
    ],
    syntax: "AND(condition1, [condition2], …)",
    args: [
      { n: "condition1", d: "Logical test or logical value.", req: true },
      { n: "condition2…", d: "Further conditions (up to 255).", req: false }
    ],
    returns: "TRUE when all conditions are true; otherwise FALSE.",
    examples: [
      { t: "Two conditions", f: '=AND(D2>=1000, B2="North")', r: "TRUE", n: "An amount of at least 1000 and the North region — only together do they give TRUE." },
      { t: "Inside IF", f: '=IF(AND(D2>=1000, B2="North"), "priority", "standard")', r: "priority", n: "AND handles the condition, IF handles choosing the result." },
      { t: "Date range", f: "=AND(A2>=DATE(2026,1,1), A2<=DATE(2026,3,31))", r: "TRUE", n: "The date falls within the first quarter of 2026." }
    ],
    tips: [
      "In modern Excel you can multiply conditions: (D2>=1000)*(B2=\"North\") — that is also AND, useful in arrays.",
      "For conditional formatting, use AND without IF — the rule evaluates TRUE/FALSE on its own.",
      "Remember that AND with an empty cell can give FALSE — check for empty values."
    ],
    watch: [
      "AND does not work correctly with ranges in older Excel versions without an array entry.",
      "All arguments must be conditions; the numbers 0/1 are also accepted.",
      "Do not confuse AND (everything) with OR (anything)."
    ],
    related: ["LUB", "NIE", "JEŻELI"],
    tags: ["logic", "conditions", "AND"]
  },
  {
    name: "LUB",
    en: "OR",
    cat: "logic",
    level: 1,
    since: "All versions",
    tagline: "Returns TRUE when at least one condition is met.",
    about: [
      "OR is the logic of “either”. One true condition is enough for the result to be TRUE. FALSE appears only when all conditions fail.",
      "It is useful for alternatives: the North or South region, a new or in-progress status, a date before the deadline or no deadline at all."
    ],
    syntax: "OR(condition1, [condition2], …)",
    args: [
      { n: "condition1", d: "Logical test or logical value.", req: true },
      { n: "condition2…", d: "Further conditions (up to 255).", req: false }
    ],
    returns: "TRUE when at least one condition is true; otherwise FALSE.",
    examples: [
      { t: "Two regions", f: '=OR(B2="North", B2="South")', r: "TRUE", n: "It is enough that the region is one of the two." },
      { t: "Statuses needing attention", f: '=OR(F2="new", F2="in progress")', r: "TRUE", n: "Flags orders that are not closed yet." },
      { t: "Inside IF", f: '=IF(OR(D2="", D2<TODAY()), "check", "OK")', r: "check", n: "No date or a date in the past — in both cases you need to react." }
    ],
    tips: [
      "In arrays you can build an alternative by adding conditions: (B2=\"North\")+(B2=\"South\").",
      "With many text variants, XLOOKUP with a match table is often more convenient.",
      "Beware of double counting when you combine OR with conditional summing."
    ],
    watch: [
      "OR does not return “the first true one” — only TRUE/FALSE.",
      "Empty cells are sometimes treated as FALSE, not as missing data.",
      "An overly broad alternative can make the condition always true."
    ],
    related: ["ORAZ", "NIE", "JEŻELI"],
    tags: ["logic", "alternatives", "OR"]
  },
  {
    name: "NIE",
    en: "NOT",
    cat: "logic",
    level: 1,
    since: "All versions",
    tagline: "Reverses a logical value: TRUE becomes FALSE and vice versa.",
    about: [
      "NOT is the simplest logical function — negation. It is useful when you want to say “everything except this” or reverse an existing condition.",
      "It can often be replaced by the <> operator, but NOT is sometimes more readable with complex conditions: NOT(AND(...)) means “it is not true that both hold at once”."
    ],
    syntax: "NOT(logical_value)",
    args: [
      { n: "logical_value", d: "Condition or a TRUE/FALSE value.", req: true }
    ],
    returns: "The opposite logical value.",
    examples: [
      { t: "Negating a condition", f: "=NOT(D2>1000)", r: "TRUE", n: "D2 is not greater than 1000 (that is, it is less than or equal to 1000)." },
      { t: "Not both at once", f: '=NOT(AND(B2="North", F2="cancelled"))', r: "TRUE", n: "Excludes North and cancelled at the same time, but allows every other combination." },
      { t: "Inside IF", f: '=IF(NOT(ISNA(XLOOKUP(A2,F:F,G:G))), "found", "missing")', r: "found", n: "More readable than doing a double negation in your head." }
    ],
    tips: [
      "For simple inequalities use <>, leave NOT for complex conditions.",
      "NOT(ISERROR(...)) is the classic way to say “if there is no error”.",
      "Mind the precedence: NOT binds more tightly than comparisons in some contexts — use parentheses."
    ],
    watch: [
      "NOT takes one argument.",
      "Negating text or a number can give an unexpected result — first make sure the value is logical.",
      "Double negation is legal, but rarely readable."
    ],
    related: ["ORAZ", "LUB", "JEŻELI"],
    tags: ["negation", "logic", "conditions"]
  },
  {
    name: "JEŻELI.BŁĄD",
    en: "IFERROR",
    cat: "logic",
    level: 2,
    since: "Excel 2007+",
    tagline: "Replaces any formula error with the specified value.",
    about: [
      "IFERROR checks whether a formula returned an error and, if so, shows an alternative. That way a report is not scared by red #N/A and #DIV/0! errors.",
      "It is a presentation tool, not a fix. If you hide an error with empty text, you still need to know why it occurred. Otherwise, instead of a visible problem you get a silent zero."
    ],
    syntax: "IFERROR(value, value_if_error)",
    args: [
      { n: "value", d: "Formula or reference to check.", req: true },
      { n: "value_if_error", d: "What to show instead of the error (text, number, empty \"\").", req: true }
    ],
    returns: "The formula result or the fallback value.",
    examples: [
      { t: "No lookup result", f: '=IFERROR(XLOOKUP(A2,F:F,G:G), "not found")', r: "not found", n: "A readable message appears instead of #N/A." },
      { t: "Division by zero", f: "=IFERROR(D2/E2, 0)", r: "0", n: "If E2 is zero or empty, the result is 0. Make sure zero really is the right answer." },
      { t: "Empty text", f: '=IFERROR(XLOOKUP(A2,F:F,G:G), "")', r: "(empty)", n: "Common in forms — the cell looks empty until there is data." }
    ],
    tips: [
      "Use it only where an error is predictable and acceptable.",
      "To catch only #N/A, use IFNA — you will not hide other problems.",
      "When debugging, remove IFERROR to see the real error."
    ],
    watch: [
      "It hides all errors, including typos in names and wrong references.",
      "It can mask data problems for many months.",
      "Returning 0 instead of an error is sometimes worse than a visible #N/A."
    ],
    related: ["I.BŁĄD", "CZY.BŁĄD", "X.WYSZUKAJ"],
    tags: ["errors", "reports", "cleanup"]
  },
  {
    name: "I.BŁĄD",
    en: "IFNA",
    cat: "logic",
    level: 2,
    since: "Excel 2013+",
    tagline: "Replaces only the #N/A error — leaves the remaining errors visible.",
    about: [
      "IFNA is a more precise tool than IFERROR. It reacts only to #N/A, the classic “not found” from lookup functions.",
      "Thanks to this, a typo in a function name, division by zero or a wrong data type will still be visible. In practice it is the safer choice for table lookups."
    ],
    syntax: "IFNA(value, value_if_na)",
    args: [
      { n: "value", d: "Formula or reference.", req: true },
      { n: "value_if_na", d: "The value returned when the result is #N/A.", req: true }
    ],
    returns: "The formula result or the fallback value for #N/A.",
    examples: [
      { t: "Lookup without #N/A", f: '=IFNA(XLOOKUP(A2,F:F,G:G), "missing")', r: "missing", n: "Only a missing match is masked. Other errors remain visible." },
      { t: "Report protection", f: '=IFNA(VLOOKUP(A2,F:G,2,FALSE), "—")', r: "—", n: "It is also useful in an old report with VLOOKUP." },
      { t: "Check", f: "=ISERROR(IFNA(1/0, 0))", r: "TRUE", n: "Division by zero is not #N/A, so IFNA does not catch it — and rightly so." }
    ],
    tips: [
      "For table lookups, almost always choose IFNA over IFERROR.",
      "If you want to catch all errors, use IFERROR — but do it deliberately.",
      "To test whether a result is an error, use ISERROR."
    ],
    watch: [
      "It will not handle #DIV/0!, #VALUE!, etc.",
      "The name IFNA is sometimes confused with IFERROR — note the missing “IF”.",
      "Masking #N/A does not replace data correctness."
    ],
    related: ["JEŻELI.BŁĄD", "CZY.BRAK", "X.WYSZUKAJ"],
    tags: ["errors", "lookup", "precision"]
  },
  {
    name: "ZŁĄCZ.TEKSTY",
    en: "TEXTJOIN",
    cat: "text",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Joins many texts with a delimiter and skips empty cells.",
    about: [
      "TEXTJOIN is the elegant successor to the chain A2&\" \"&B2&\" \"&C2. You give the delimiter once, decide whether to skip empty cells, and specify the range.",
      "It works great with arrays: it can turn a column of first names into one string “Anna, Bartek, Celina” without manual concatenation."
    ],
    syntax: "TEXTJOIN(delimiter, ignore_empty, text1, [text2], …)",
    args: [
      { n: "delimiter", d: "Text inserted between items, e.g. “, ”.", req: true },
      { n: "ignore_empty", d: "TRUE = skip empty cells; FALSE = keep the delimiters.", req: true },
      { n: "text1", d: "Range or first text.", req: true },
      { n: "text2…", d: "Further ranges or texts (up to 252).", req: false }
    ],
    returns: "One text made of items joined with the delimiter.",
    examples: [
      { t: "List of names", f: '=TEXTJOIN(", ", TRUE, A2:A10)', r: "Anna, Bartek, Celina", n: "Empty cells are skipped, so no double commas appear." },
      { t: "Address from parts", f: '=TEXTJOIN(" ", TRUE, A2, B2, C2, D2)', r: "12 Lipowa St Warsaw", n: "Joins several cells with a space. Empty parts leave no gaps." },
      { t: "Without skipping", f: '=TEXTJOIN("-", FALSE, A2:C2)', r: "Anna--Celina", n: "With FALSE, empty cells still produce a delimiter. Rarely needed, but sometimes useful." }
    ],
    tips: [
      "To join two or three items, the & operator is enough.",
      "TEXTJOIN with a range works like an array — you do not need Ctrl+Shift+Enter in modern Excel.",
      "TEXTSPLIT is used to split text — it is the reverse operation."
    ],
    watch: [
      "The delimiter \"\" is allowed and joins without gaps.",
      "TRUE/FALSE in the second argument is mandatory — it cannot be omitted.",
      "In older Excel versions the function is unavailable."
    ],
    related: ["PODZIEL.TEKST", "LEWY", "PODSTAW"],
    tags: ["joining", "lists", "text"]
  },
  {
    name: "LEWY",
    en: "LEFT",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Extracts the first characters of text from the left.",
    about: [
      "LEFT takes the beginning of a text. You specify how many characters you want — one by default. It is the basis for extracting prefixes, codes and initials.",
      "If you ask for more characters than the text contains, the function returns the whole text without an error. That is convenient, but it can be a trap when validating length."
    ],
    syntax: "LEFT(text, [num_chars])",
    args: [
      { n: "text", d: "Text or cell reference.", req: true },
      { n: "num_chars", d: "How many characters from the left. Defaults to 1.", req: false }
    ],
    returns: "A text fragment from the beginning.",
    examples: [
      { t: "Three-character code", f: "=LEFT(A2, 3)", r: "KRA", n: "Extracts “KRA” from “KRA-2026”." },
      { t: "Initial", f: "=LEFT(B2, 1)", r: "A", n: "The first letter of a first name. Great for avatars and grouping." },
      { t: "Year prefix", f: '=LEFT(TEXT(A2, "yyyy-mm-dd"), 4)', r: "2026", n: "First convert the date to text, then extract the year." }
    ],
    tips: [
      "To extract from the right use RIGHT, and from the middle — MID.",
      "A number of characters less than zero gives #VALUE!.",
      "If you need a fragment up to the first delimiter, combine LEFT with FIND."
    ],
    watch: [
      "LEFT counts characters, not bytes — Polish characters are also one character.",
      "Do not extract numbers as text if you later want to sum them; use VALUE.",
      "Leading zeros will disappear if the result is treated as a number."
    ],
    related: ["PRAWY", "FRAGMENT.TEKSTU", "ZNAJDŹ"],
    tags: ["extraction", "codes", "text"]
  },
  {
    name: "PRAWY",
    en: "RIGHT",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Extracts the last characters of text.",
    about: [
      "RIGHT takes the end of a text: a file extension, the last digits of a code, a name after a delimiter. It works like LEFT, only from the other side.",
      "With irregular data it is better to combine it with FIND or TEXTSPLIT, because the number of characters is often variable."
    ],
    syntax: "RIGHT(text, [num_chars])",
    args: [
      { n: "text", d: "Text or reference.", req: true },
      { n: "num_chars", d: "How many characters from the right. Defaults to 1.", req: false }
    ],
    returns: "A text fragment from the end.",
    examples: [
      { t: "Last 4 characters", f: "=RIGHT(A2, 4)", r: "2026", n: "Extracts “2026” from “KRA-2026”." },
      { t: "File extension", f: '=RIGHT(A2, LEN(A2)-FIND(".", A2))', r: "xlsx", n: "Extract everything after the dot — dynamic length." },
      { t: "Last three digits", f: '=RIGHT(TEXT(A2, "000"), 3)', r: "042", n: "First formats the number with zeros, then extracts the ending." }
    ],
    tips: [
      "To extract a domain from an e-mail, use RIGHT with LEN and FIND(\"@\").",
      "RIGHT does not remove spaces — use TRIM first.",
      "In modern Excel, TEXTAFTER or TEXTSPLIT is often more convenient when splitting at a delimiter."
    ],
    watch: [
      "A number of characters greater than the text length returns the whole text.",
      "Polish characters are counted as one character.",
      "The result is text — use VALUE for further calculations."
    ],
    related: ["LEWY", "FRAGMENT.TEKSTU", "DŁUGOŚĆ"],
    tags: ["extraction", "files", "text"]
  },
  {
    name: "FRAGMENT.TEKSTU",
    en: "MID",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Extracts a text fragment from a specified position.",
    about: [
      "MID lets you extract the middle: characters from position X, length Y. It is the function for codes with a fixed structure, national ID numbers and document numbers.",
      "If you know the delimiter, it is better to use FIND to calculate the starting position than to hard-code it."
    ],
    syntax: "MID(text, start_num, num_chars)",
    args: [
      { n: "text", d: "Source text.", req: true },
      { n: "start_num", d: "Which character to start at (1 = first).", req: true },
      { n: "num_chars", d: "How many characters to extract.", req: true }
    ],
    returns: "A text fragment.",
    examples: [
      { t: "Middle of a code", f: "=MID(A2, 5, 4)", r: "2026", n: "Extracts characters 5–8 from “KRA-2026-01”." },
      { t: "Month from a text date", f: "=MID(A2, 6, 2)", r: "03", n: "For the YYYY-MM-DD format. Remember that the result is text." },
      { t: "After a delimiter", f: '=MID(A2, FIND("-", A2)+1, 4)', r: "2026", n: "The starting position is calculated dynamically, so it works for different prefixes." }
    ],
    tips: [
      "The starting position is counted from 1, not 0.",
      "If the number of characters goes past the end of the text, the function returns what is left — without an error.",
      "To extract between two delimiters, use two FIND calls and subtraction."
    ],
    watch: [
      "Position 0 or a negative one gives #VALUE!.",
      "The result is always text, even if it looks like a number.",
      "With variable text structure, TEXTSPLIT will be better."
    ],
    related: ["LEWY", "PRAWY", "ZNAJDŹ"],
    tags: ["extraction", "codes", "ID numbers"]
  },
  {
    name: "DŁUGOŚĆ",
    en: "LEN",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Counts characters in text, including spaces.",
    about: [
      "LEN returns the number of characters. Spaces count, Polish characters count too (as one character). Empty cells have length 0.",
      "It is a checking and helper function: it detects entries that are too long, hidden spaces, and differences between “Coffee” and “Coffee ”."
    ],
    syntax: "LEN(text)",
    args: [
      { n: "text", d: "Text or reference.", req: true }
    ],
    returns: "The number of characters.",
    examples: [
      { t: "Code length", f: "=LEN(A2)", r: "9", n: "“KRA-2026” has 8 characters; “KRA-2026 ” with a hidden space has 9." },
      { t: "Length validation", f: '=IF(LEN(A2)=11, "OK", "check")', r: "OK", n: "A tax ID has 10 digits and a national ID number 11 — you can easily check the length before importing." },
      { t: "Hidden spaces", f: "=LEN(A2)<>LEN(TRIM(A2))", r: "TRUE", n: "A signal that the cell contains unnecessary spaces." }
    ],
    tips: [
      "Compare LEN before and after TRIM to find hidden spaces.",
      "LEN(\"\") = 0, so it is easy to tell empty text from missing data.",
      "Do not confuse the number of characters with the number of bytes — in Unicode they are not the same."
    ],
    watch: [
      "Trailing spaces are counted.",
      "It does not remove spaces — that is what TRIM is for.",
      "LEN converts a number to text and counts its digits, not its value."
    ],
    related: ["USUŃ.ZBĘDNE.ODSTĘPY", "LEWY", "PRAWY"],
    tags: ["validation", "length", "spaces"]
  },
  {
    name: "ZNAJDŹ",
    en: "FIND",
    cat: "text",
    level: 2,
    since: "All versions",
    tagline: "Returns the position of a fragment in text — case-sensitive.",
    about: [
      "FIND tells you where the searched fragment starts. It counts from 1. If the fragment is not there, it returns #VALUE!.",
      "It is the key to dynamic extraction: instead of guessing how many characters a prefix has, you ask FIND where the delimiter ends and add 1."
    ],
    syntax: "FIND(find_text, within_text, [start_num])",
    args: [
      { n: "find_text", d: "What you are looking for.", req: true },
      { n: "within_text", d: "The text you are searching in.", req: true },
      { n: "start_num", d: "Which character to start at (defaults to 1).", req: false }
    ],
    returns: "The position of the first occurrence or #VALUE!.",
    examples: [
      { t: "Position of a hyphen", f: '=FIND("-", A2)', r: "4", n: "In “KRA-2026”, the hyphen is the fourth character." },
      { t: "Fragment after the hyphen", f: '=MID(A2, FIND("-", A2)+1, 4)', r: "2026", n: "Position + 1, because we want to start after the delimiter." },
      { t: "Fragment not found", f: '=FIND("@", A2)', r: "#VALUE!", n: "If the text has no at sign. Wrap it in IFERROR if this is a normal situation." }
    ],
    tips: [
      "FIND is case-sensitive; if you do not want that, use SEARCH.",
      "The starting position lets you find the second occurrence: FIND(\"-\", A2, FIND(\"-\", A2)+1).",
      "To extract after a delimiter, always add 1 to the position."
    ],
    watch: [
      "No match is an error, not 0.",
      "FIND does not support wildcards.",
      "Polish characters are counted as one character."
    ],
    related: ["FRAGMENT.TEKSTU", "PODSTAW", "DŁUGOŚĆ"],
    tags: ["position", "delimiter", "extraction"]
  },
  {
    name: "PODSTAW",
    en: "SUBSTITUTE",
    cat: "text",
    level: 2,
    since: "All versions",
    tagline: "Replaces a text fragment with another — all occurrences or a selected one.",
    about: [
      "SUBSTITUTE replaces text: “St.” with “Street”, a comma with a dot, a non-breaking space with a regular one. Unlike FIND, it does not care about position — it looks for the pattern.",
      "In newer versions you can specify which occurrence to replace. This is useful when you want to remove only the second hyphen in a phone number."
    ],
    syntax: "SUBSTITUTE(text, old_text, new_text, [instance_num])",
    args: [
      { n: "text", d: "Source text.", req: true },
      { n: "old_text", d: "What to replace.", req: true },
      { n: "new_text", d: "What to replace it with. Empty \"\" removes the fragment.", req: true },
      { n: "instance_num", d: "Which occurrence to change. Omitted = all.", req: false }
    ],
    returns: "The text after replacement.",
    examples: [
      { t: "Remove spaces", f: '=SUBSTITUTE(A2, " ", "")', r: "KRA2026", n: "Replaces every space with nothing — cleans up identifiers." },
      { t: "Replace a delimiter", f: '=SUBSTITUTE(A2, ",", ".")', r: "12.50", n: "A comma with a dot. Remember that the result is still text." },
      { t: "Only the second occurrence", f: '=SUBSTITUTE(A2, "-", "/", 2)', r: "KRA-2026/01", n: "The first hyphen stays, the second one changes." },
      { t: "Non-breaking space", f: '=SUBSTITUTE(A2, CHAR(160), " ")', r: "Coffee", n: "CHAR(160) is a space that TRIM does not see. A classic problem after importing from the web." }
    ],
    tips: [
      "SUBSTITUTE is case-sensitive.",
      "To remove all characters except digits, a chain of SUBSTITUTE calls is often more effective than regular expressions (which Excel does not have in formulas).",
      "To replace text in the middle, use MID + SUBSTITUTE."
    ],
    watch: [
      "It replaces all occurrences if you do not provide a number.",
      "The result is text — numbers need to be converted.",
      "SUBSTITUTE does not support wildcards, unlike some lookup functions."
    ],
    related: ["ZNAJDŹ", "USUŃ.ZBĘDNE.ODSTĘPY", "TEKST"],
    tags: ["replacement", "cleanup", "delimiters"]
  },
  {
    name: "Z.WIELKIEJ.LITERY",
    en: "UPPER",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Converts all letters to uppercase.",
    about: [
      "UPPER normalises text to uppercase. It is useful when comparing data from different systems, where “KRA” and “kra” should mean the same thing.",
      "It does not change digits or special characters. Polish letters are handled correctly.",
      "For the look of headings it is better to use formatting or a style — the function changes the value, not the appearance."
    ],
    syntax: "UPPER(text)",
    args: [
      { n: "text", d: "Text or reference.", req: true }
    ],
    returns: "Text written in uppercase letters.",
    examples: [
      { t: "Country code", f: "=UPPER(A2)", r: "PL", n: "Normalises “pl”, “Pl” and “PL” to a single form." },
      { t: "Case-insensitive comparison", f: "=UPPER(A2)=UPPER(B2)", r: "TRUE", n: "A way to compare texts that is resistant to letter case." },
      { t: "Initials", f: "=LEFT(UPPER(A2), 1)&LEFT(UPPER(B2), 1)", r: "AK", n: "The first letters of the first and last name, always uppercase." }
    ],
    tips: [
      "For text comparisons, use UPPER on both sides rather than relying on the insensitivity of the = operator.",
      "Do not use uppercase for whole paragraphs — it hurts readability.",
      "The result is a new text; the original remains unchanged."
    ],
    watch: [
      "It does not change the cell formatting.",
      "It can be surprising with abbreviations that should keep a specific case (e.g. “iPhone”).",
      "It does not remove spaces."
    ],
    related: ["Z.MAŁEJ.LITERY", "USUŃ.ZBĘDNE.ODSTĘPY", "PODSTAW"],
    tags: ["letters", "normalisation", "text"]
  },
  {
    name: "Z.MAŁEJ.LITERY",
    en: "LOWER",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Converts all letters to lowercase.",
    about: [
      "LOWER is the opposite of UPPER. It normalises e-mail addresses, usernames and tags that should be written in lowercase.",
      "Combined with TRIM it gives a simple text-cleaning standard: trim + lower. It is the basis for matching data from different sources."
    ],
    syntax: "LOWER(text)",
    args: [
      { n: "text", d: "Text or reference.", req: true }
    ],
    returns: "Text written in lowercase letters.",
    examples: [
      { t: "E-mail", f: "=LOWER(A2)", r: "anna.kowalska@company.com", n: "E-mail addresses are practically always written in lowercase." },
      { t: "Cleaning tags", f: "=LOWER(TRIM(A2))", r: "premium", n: "Two steps: remove spaces and normalise letter case." },
      { t: "Match key", f: '=LOWER(A2)&"|"&B2', r: "coffee|north", n: "Builds a key for case-insensitive lookup." }
    ],
    tips: [
      "For e-mails and logins, use lowercase consistently.",
      "Do not change proper names that have marketing significance this way.",
      "Combined with SUBSTITUTE you can build a simple slug: lowercase letters, hyphens instead of spaces."
    ],
    watch: [
      "It does not remove spaces or special characters.",
      "It can reduce the readability of headings.",
      "The original value does not change — the result is a new text."
    ],
    related: ["Z.WIELKIEJ.LITERY", "USUŃ.ZBĘDNE.ODSTĘPY", "PODSTAW"],
    tags: ["letters", "e-mail", "normalisation"]
  },
  {
    name: "USUŃ.ZBĘDNE.ODSTĘPY",
    en: "TRIM",
    cat: "text",
    level: 1,
    since: "All versions",
    tagline: "Removes spaces from the beginning and end and reduces multiple spaces in the middle.",
    about: [
      "TRIM cleans text of unnecessary spaces: it trims those at the edges and turns runs of spaces in the middle into a single space. It is the first step of almost every data cleanup.",
      "Note: the function handles the regular space (code 32), but not the non-breaking space (code 160), which often gets into Excel from HTML and PDF files."
    ],
    syntax: "TRIM(text)",
    args: [
      { n: "text", d: "Text to clean.", req: true }
    ],
    returns: "The cleaned text.",
    examples: [
      { t: "Cleaning a name", f: "=TRIM(A2)", r: "Arabica Coffee", n: "“  Arabica   Coffee  ” becomes “Arabica Coffee”." },
      { t: "Key without extra spaces", f: "=TRIM(LOWER(A2))", r: "arabica coffee", n: "The standard cleaning duo: trim + lower." },
      { t: "Non-breaking space", f: '=TRIM(SUBSTITUTE(A2, CHAR(160), " "))', r: "Arabica Coffee", n: "First replace character 160 with a regular space, then clean." }
    ],
    tips: [
      "Always clean data before looking it up — a hidden space is the most common cause of #N/A.",
      "To detect differences, use LEN before and after.",
      "In Power Query the equivalent is the “Trim” and “Clean” commands."
    ],
    watch: [
      "It does not remove non-breaking spaces (CHAR(160)).",
      "It does not change other whitespace characters, e.g. tabs.",
      "It will not fix typos or different codes for the same product."
    ],
    related: ["DŁUGOŚĆ", "PODSTAW", "Z.MAŁEJ.LITERY"],
    tags: ["cleanup", "spaces", "import"]
  },
  {
    name: "TEKST",
    en: "TEXT",
    cat: "text",
    level: 2,
    since: "All versions",
    tagline: "Formats a number or date and turns it into text.",
    about: [
      "TEXT lets you control how a value looks inside a formula: “PLN 24.90”, “03/2026”, “12%”. The result is text, so it is no longer suitable for calculations without conversion.",
      "Format codes are the same as in the Format Cells dialog (Ctrl+1), but they depend on regional settings. In English Excel the year is “yyyy”, the month “mm”, the day “dd”."
    ],
    syntax: "TEXT(value, format_text)",
    args: [
      { n: "value", d: "Number, date or formula result.", req: true },
      { n: "format_text", d: "Format in quotes, e.g. “#,##0.00”, “yyyy-mm-dd”.", req: true }
    ],
    returns: "Text formatted according to the code.",
    examples: [
      { t: "Currency in a message", f: '="Sales: "&TEXT(D2, "#,##0.00")&" PLN"', r: "Sales: 12,340.50 PLN", n: "Joins a description with a nicely formatted amount." },
      { t: "Date in a file name", f: '="report_"&TEXT(TODAY(), "yyyy-mm-dd")&".xlsx"', r: "report_2026-12-14.xlsx", n: "The date code in a sortable format — ideal for files." },
      { t: "Percentage with one decimal place", f: '=TEXT(0.256, "0.0%")', r: "25.6%", n: "0.256 turns into the text “25.6%”." },
      { t: "Number with leading zeros", f: '=TEXT(42, "0000")', r: "0042", n: "Leading zeros are only possible in text. For display it is better to use a cell format." }
    ],
    tips: [
      "If you are only displaying a value, use cell formatting — you will keep the number.",
      "TEXT is useful in messages, file names and chart labels.",
      "Format codes depend on locale; do not assume that “mmmm” means the same everywhere."
    ],
    watch: [
      "The result is text and will not go into SUM without conversion.",
      "A wrong format code can give a strange result, e.g. only zeros.",
      "Do not format numbers before calculations — you will lose precision."
    ],
    related: ["DATA", "ZŁĄCZ.TEKSTY", "Z.WIELKIEJ.LITERY"],
    tags: ["format", "text", "reports"]
  },
  {
    name: "PODZIEL.TEKST",
    en: "TEXTSPLIT",
    cat: "text",
    level: 3,
    since: "Excel 365",
    tagline: "Splits text into columns or rows at a delimiter.",
    about: [
      "TEXTSPLIT is a dynamic alternative to the “Text to Columns” wizard. You provide a delimiter and get an array of fragments that spills into adjacent cells.",
      "You can provide different delimiters for columns and rows, and also decide whether to skip empty fragments. This is convenient when parsing addresses, CSV and parameters."
    ],
    syntax: "TEXTSPLIT(text, col_delimiter, [row_delimiter], [ignore_empty])",
    args: [
      { n: "text", d: "Text to split.", req: true },
      { n: "col_delimiter", d: "Delimiter or array of delimiters for columns.", req: true },
      { n: "row_delimiter", d: "Delimiter for rows (optional).", req: false },
      { n: "ignore_empty", d: "TRUE/1 = skip empty fragments.", req: false }
    ],
    returns: "An array of text fragments.",
    examples: [
      { t: "Split at a comma", f: '=TEXTSPLIT(A2, ",")', r: "Coffee | Arabica | 250 g", n: "The result spills into three cells to the right." },
      { t: "Two delimiters", f: '=TEXTSPLIT(A2, {",", ";"})', r: "four fragments", n: "An array of delimiters lets you handle different notation variants." },
      { t: "Address into parts", f: '=TEXTSPLIT(A2, " ", , TRUE)', r: "12 | Lipowa | St", n: "The fourth argument TRUE skips empty fragments after multiple spaces." }
    ],
    tips: [
      "To extract only the first or last part, use TEXTBEFORE / TEXTAFTER, if available.",
      "The result is an array — plan space to the right or use indexing.",
      "For permanent cleanup of large files, use Power Query, not a formula."
    ],
    watch: [
      "In older Excel versions the function does not exist.",
      "The result can overwrite data to the right — check that there is room.",
      "The delimiter is character-sensitive; a comma is not a semicolon."
    ],
    related: ["ZŁĄCZ.TEKSTY", "FRAGMENT.TEKSTU", "UNIKAT"],
    tags: ["splitting", "CSV", "arrays"]
  }
]);
