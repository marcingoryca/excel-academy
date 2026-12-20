/* ARKUSZ — English translation: theory-foundations.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enTracks = (ARKUSZ.enTracks || []).concat([
  {
    id: "fundamenty",
    num: "01",
    title: "Spreadsheet foundations",
    subtitle: "How Excel works before it starts calculating",
    accent: "green",
    level: "From zero",
    minutes: 46,
    summary: "The anatomy of a workbook, addressing, how a formula is built and how to read errors. Four chapters that put your way of thinking about a spreadsheet in order.",
    chapters: [
      {
        id: "anatomia",
        title: "Anatomy of a worksheet",
        minutes: 11,
        lead: "Excel looks like a small table, but it is a machine for processing data. Before you type your first formula it is worth knowing what is what \u2014 because most problems come from mixing up the layers.",
        blocks: [
          { t: "p", text: "On screen you see several areas, each with a different job. The ribbon holds the commands, the formula bar shows the truth about the active cell, and the worksheet is a grid of cells. The tabs at the bottom let you keep many sheets in one file \u2014 a workbook is the whole file, a worksheet is a single page." },
          {
            t: "table",
            head: ["Element", "What it is for", "Why it matters"],
            rows: [
              ["Ribbon", "Commands and tools", "Most operations have a shortcut \u2014 worth knowing it"],
              ["Formula bar", "Shows the value or the formula", "Shows the real content, not just the appearance"],
              ["Workspace", "The grid of cells", "The place for data, calculations and presentation"],
              ["Sheet tabs", "Many sheets in one file", "Let you separate data, logic and the report"],
              ["Status bar", "Sum, average, count", "A quick preview without writing a formula"]
            ]
          },
          { t: "h", text: "A cell has three layers" },
          { t: "p", text: "This is one of the most important ideas in all of Excel. The same cell can hold three things at once, and they are easy to confuse." },
          {
            t: "list",
            items: [
              "Value \u2014 what the cell actually stores: a number, text, a date, an error.",
              "Formula \u2014 the recipe that calculates that value. Visible only in the formula bar.",
              "Format \u2014 the way it is presented. It does not change the value, only its appearance."
            ]
          },
          { t: "tip", title: "Quick test", text: "Click a cell and look at the formula bar. If you see =, it is a formula. If you see 1234.56 in the formula bar while the cell shows 1235, that is formatting, not rounding. F2 enters edit mode, Esc leaves without changes." },
          { t: "h", text: "An address is not the same as a name" },
          { t: "p", text: "A cell has an address, for example B7. You can also give it a name, for example VATRate. A name is easier to read, survives inserted rows, and lets you write formulas that a human understands, not just Excel." },
          {
            t: "steps",
            items: [
              "Select the cell or range.",
              "Click the name box on the left side of the formula bar.",
              "Type a name without spaces, for example VATRate, and confirm with Enter.",
              "Use the name in a formula: =B2*(1+VATRate)."
            ]
          },
          { t: "warn", title: "Merged cells", text: "Merging looks nice in a header, but it breaks sorting, filtering, pivot tables and copying. Instead of merging, centre the text across the selection (Ctrl+1 \u2192 Alignment \u2192 Center Across Selection)." },
          { t: "p", text: "A good worksheet reads like a sentence: data in one place, logic in another, presentation in a third. If everything is everywhere, even a correct formula becomes impossible to maintain." },
          { t: "info", title: "The three-zone rule", text: "In practice this split works well: Data (the raw material), Calculations (formulas, helper columns), Report (what the audience sees). Do not mix them in one table." }
        ],
        keys: [
          "A workbook is the file, a worksheet is a page \u2014 do not confuse the two.",
          "Value, formula and format are three different layers of a cell.",
          "Range names improve readability and make formulas sturdier.",
          "Merged cells are better replaced with centring across the selection.",
          "Split the sheet into zones: data, calculations, report."
        ]
      },
      {
        id: "adresowanie",
        title: "Addressing and references",
        minutes: 12,
        lead: "Copying a formula is the most common action in Excel. Whether the formula works in every row or only in the first one depends on how well you understand the $ sign.",
        blocks: [
          { t: "p", text: "A relative reference, for example B2, changes when you copy it. Move the formula one row down and Excel moves the reference too. That behaviour is usually what you want: you are calculating the same thing for the next row." },
          { t: "p", text: "An absolute reference, for example $B$2, is locked. Copy the formula anywhere and it still points at B2. That is useful for fixed parameters: a VAT rate, an exchange rate, a threshold." },
          {
            t: "table",
            head: ["Written as", "Name", "What happens when you copy"],
            rows: [
              ["B2", "relative", "Both the row and the column change"],
              ["$B$2", "absolute", "Nothing changes"],
              ["B$2", "mixed (row)", "The column changes, the row stays"],
              ["$B2", "mixed (column)", "The row changes, the column stays"]
            ]
          },
          { t: "h", text: "How to read it in practice" },
          { t: "p", text: "Picture a multiplication table: the column headers in the first row, the row headers in the first column, and the product in the middle. The formula has to lock the row and the column in the right way." },
          { t: "formula", code: "=B$1*$A2", caption: "The multiplication-table pattern: the header row is locked, the header column is locked, and the middle moves freely." },
          { t: "formula", code: "=B2*$F$1", caption: "The typical case: the amount from the current row times a fixed rate in F1. Copied down, B2 moves and F1 stays." },
          { t: "tip", title: "The F4 key", text: "While editing a formula, put the cursor on the reference and press F4. Excel cycles through: B2 \u2192 $B$2 \u2192 B$2 \u2192 $B2. It is the fastest way to lock references." },
          { t: "h", text: "References to other sheets and workbooks" },
          { t: "p", text: "A sheet in the same file: =Sum!B2. A sheet name with a space needs apostrophes: ='Q1 2026'!B2. A reference across many sheets at once (3D) looks like this: =SUM('Q1:Q4'!B2) \u2014 it sums B2 from every sheet in the range." },
          { t: "warn", title: "Whole columns", text: "References such as B:B are convenient, but on large files they calculate a million rows. In tables and models, use specific ranges or structured references." },
          {
            t: "cards",
            items: [
              { title: "Copying down?", desc: "Lock both the row and the column of the parameter: $F$1." },
              { title: "Copying right?", desc: "Lock the column of the parameter: $F1." },
              { title: "Building a grid?", desc: "Mix the locks: B$1*$A2." }
            ]
          },
          { t: "p", text: "If a formula works in the first row and gives nonsense below, in 90% of cases the culprit is a reference that should not have moved. Before you dig any deeper, check the $ signs." }
        ],
        keys: [
          "B2 changes when you copy it, $B$2 does not.",
          "F4 cycles through the reference types.",
          "Mixed references (B$2, $B2) are the key to grids and tables.",
          "Sheet names with spaces need apostrophes.",
          "Avoid whole columns in large models."
        ]
      },
      {
        id: "formuly",
        title: "Formulas without secrets",
        minutes: 12,
        lead: "A formula is a recipe: it takes data, processes it by rules and returns a result. Once you understand the order of operations and brackets, it stops being black magic.",
        blocks: [
          { t: "p", text: "Every formula starts with the = sign. After it comes an expression: numbers, text in double quotes, cell references, operators and functions. Excel reads them in a strictly defined order." },
          {
            t: "table",
            head: ["Operator", "Meaning", "Example"],
            rows: [
              ["+ \u2212 * /", "addition, subtraction, multiplication, division", "=A2+B2"],
              ["^", "exponentiation", "=A2^2"],
              ["%", "percent", "=A2*10%"],
              ["&", "joining text", "=A2&\" \"&B2"],
              ["= <> > < >= <=", "comparisons", "=A2>=1000"],
              [": ,", "range and argument separator", "=SUM(A2:A10, C2)"]
            ]
          },
          { t: "h", text: "Order of operations" },
          { t: "p", text: "Excel calculates exponentiation first, then multiplication and division, and finally addition and subtraction. Brackets take precedence. If you are not sure, add brackets \u2014 they cost nothing and save the result." },
          { t: "formula", code: "=A2+B2*C2", caption: "B2*C2 first, then A2 is added. This is not the same as (A2+B2)*C2." },
          { t: "formula", code: "=(A2+B2)*C2", caption: "The bracket forces the addition first. Whenever you are in doubt, use brackets." },
          { t: "h", text: "Text, numbers and dates" },
          { t: "p", text: "Text must be in double quotes: =\"North\". Numbers go without quotes: =1000. A date is a number in disguise \u2014 =DATE(2026,12,14) is safer than typing text. The argument separator depends on your regional settings: in English Excel it is a comma, in Polish Excel it is a semicolon." },
          { t: "tip", title: "Quotes are not decoration", text: "If you type =North without quotes, Excel treats it as a name and returns #NAME?. Text always goes in quotes, even when it looks like an ordinary word." },
          { t: "h", text: "Nesting functions" },
          { t: "p", text: "Functions can be placed inside one another. The innermost one is calculated first. Read a formula from the inside out, not from left to right." },
          { t: "formula", code: "=IF(AND(D2>=1000, B2=\"North\"), \"priority\", \"standard\")", caption: "AND checks the two conditions first, then IF picks the result. Two levels, easy to read." },
          { t: "h", text: "How to debug a formula" },
          {
            t: "steps",
            items: [
              "Select a fragment of the formula in the formula bar and press F9 \u2014 you will see its value. Esc undoes the preview.",
              "Use Formulas \u2192 Evaluate Formula to walk through the calculation step by step.",
              "Turn on Formulas \u2192 Trace Precedents to see where the data comes from.",
              "Check for hidden spaces and make sure the numbers are not stored as text.",
              "Split a long formula into helper columns \u2014 you will see which step is failing."
            ]
          },
          { t: "warn", title: "Magic numbers", text: "Hard-coding 0.23 into fifty formulas is asking for trouble. Keep parameters in one cell or one name and refer to them." },
          { t: "p", text: "A formula is good when you still understand what it does a month later. If you don't \u2014 simplify it. Excel does not reward length." }
        ],
        keys: [
          "A formula starts with =, and text needs double quotes.",
          "Brackets take precedence \u2014 use them deliberately.",
          "Read nested formulas from the inside out.",
          "F9 and Evaluate Formula are the fastest debugging tools.",
          "Keep parameters in cells, not inside formulas."
        ]
      },
      {
        id: "bledy",
        title: "Errors and how to fix them",
        minutes: 11,
        lead: "An error in Excel is not a defeat \u2014 it is a hint. Every code tells you what to look for. Learn to read them instead of covering them with colour straight away.",
        blocks: [
          { t: "p", text: "Most errors come from one of five causes: the wrong data type, no match, division by zero, a broken reference or an array that is too large. The code itself hints at which category it is." },
          {
            t: "table",
            head: ["Error", "What it means", "Where to look"],
            rows: [
              ["#DIV/0!", "Division by zero or by an empty cell", "The denominator of the formula"],
              ["#N/A", "Value not found", "The lookup key, spaces, the data type"],
              ["#NULL!", "Bad function argument", "The number and type of the arguments"],
              ["#NAME?", "Excel does not recognise the name", "A typo, missing quotes, a missing function"],
              ["#REF!", "Reference outside the sheet", "The range, deleted rows or columns"],
              ["#NUM!", "Invalid number", "Dates, percentages, a value that is too large"],
              ["#VALUE!", "Wrong type of value", "Text instead of a number, mismatched ranges"],
              ["#SPILL!", "The array does not fit", "The spill range, neighbouring data"],
              ["#SPILL!", "Something blocks the array result", "Empty space around the formula"]
            ]
          },
          { t: "h", text: "Fix it, don't hide it" },
          { t: "p", text: "IFERROR and ISERROR are useful, but they are not a cure. If you turn every error into zero, the report will look clean and will be lying. Understand the cause first, then decide what to show the audience." },
          { t: "formula", code: "=ISERROR(XLOOKUP(A2, F:F, G:G), \"not in the dictionary\")", caption: "Good use: a missing match is predictable and we want to describe it. Real errors will still be visible." },
          { t: "formula", code: "=IFERROR(A2/B2, 0)", caption: "Risky: zero can mean \u201cno sales\u201d or \u201ca broken formula\u201d. The audience cannot tell the difference." },
          { t: "h", text: "The most common data traps" },
          {
            t: "list",
            items: [
              "A number stored as text \u2014 aligned to the left, and SUM ignores it.",
              "A date stored as text \u2014 it will not work in NETWORKDAYS or on a timeline.",
              "A hidden trailing space \u2014 XLOOKUP returns #N/A even though the values \u201clook the same\u201d.",
              "A non-breaking space (CHAR(160)) \u2014 TRIM does not see it.",
              "A circular reference \u2014 the formula depends on itself."
            ]
          },
          { t: "tip", title: "A check before you report", text: "Build a check column: =COUNT(range) versus =COUNTA(range). If the numbers differ, you have text in a numeric column. That is 10 seconds that saves the report." },
          { t: "warn", title: "Circular reference", text: "If Excel warns you about a circular reference, do not just click \u201cContinue\u201d without thinking. Find the cell that indirectly refers to itself. Formulas \u2192 Trace Dependents helps to locate it." },
          { t: "p", text: "A good habit: reproduce the error on a small example first. One row, one formula, one variable. Only then go back to the big file." }
        ],
        keys: [
          "The error code points to the category of the problem \u2014 read it before you cover it up.",
          "IFERROR hides every error, ISERROR only #N/A.",
          "The most common cause of #N/A is spaces or the data type, not a bad function.",
          "A check column of COUNT versus COUNTA detects text stored as numbers.",
          "A circular reference needs a fix, not a workaround."
        ]
      }
    ]
  },
  {
    id: "dane",
    num: "02",
    title: "Data and order",
    subtitle: "From a raw file to a table you can actually work on",
    accent: "teal",
    level: "Basics",
    minutes: 39,
    summary: "Excel Tables, the rules of clean data and Power Query. Three chapters on how to prepare your material before the analysis starts.",
    chapters: [
      {
        id: "tabele",
        title: "Excel Tables",
        minutes: 12,
        lead: "A table is not a range with a nice colour. It is an object that expands on its own, remembers its headers and understands column names. If you are doing anything more than a one-off sum, it is worth having one.",
        blocks: [
          { t: "p", text: "A plain range is simply a rectangle of cells. A table (Ctrl+T) is a structure with a name, headers, filters and automatic expansion. When you add a row underneath, the table absorbs it \u2014 formulas and formatting included." },
          {
            t: "steps",
            items: [
              "Select any cell in the data.",
              "Press Ctrl+T (or Insert \u2192 Table).",
              "Make sure \u201cMy table has headers\u201d is ticked.",
              "In Table Design, give it a readable name, for example tblSales.",
              "Write formulas with structured references: =SUM(tblSales[Amount])."
            ]
          },
          { t: "formula", code: "=SUMIF(tblSales[Region], \"North\", tblSales[Amount])", caption: "A structured reference reads like a sentence. You do not have to remember which column holds the amount." },
          {
            t: "table",
            head: ["Feature", "Plain range", "Table"],
            rows: [
              ["Expanding", "manual", "automatic"],
              ["Formulas", "copied", "calculated column"],
              ["Headers", "text", "column names in formulas"],
              ["Pivot tables", "you must refresh the range", "they see new rows"],
              ["Filters", "separate", "built in"]
            ]
          },
          { t: "tip", title: "A name instead of an address", text: "The table name is visible in the Name Manager and in autocomplete. Thanks to it, a formula survives an inserted column, a deleted row and a change in field order." },
          { t: "warn", title: "What breaks a table", text: "Merged headers, blank rows in the middle, several tables inside one rectangle and irregular headers. A table needs one header row and a continuous block of data." },
          { t: "p", text: "Tables have one more advantage: they enforce discipline. If the data does not fit into a rectangle, it is probably not ready for analysis yet." }
        ],
        keys: [
          "Ctrl+T creates a table that expands along with the data.",
          "Structured references are clearer and more durable than addresses.",
          "A table needs one header row and a continuous block of data.",
          "Pivot tables and charts are easier to connect to a table than to a range.",
          "Give tables short, descriptive names without spaces."
        ]
      },
      {
        id: "czyszczenie",
        title: "Order in the data",
        minutes: 14,
        lead: "The prettiest chart will not save data that cannot be processed. The rules of clean data are boring, but they decide whether the analysis takes a minute or a whole day.",
        blocks: [
          { t: "p", text: "Tabular data has one iron rule: one row is one record, one column is one variable. Anything that breaks that rule makes filtering, summing and pivot tables harder." },
          {
            t: "compare",
            left: {
              title: "This is what a report looks like",
              items: [
                "A \u201cSales 2026\u201d heading above the table",
                "Merged region cells",
                "Total rows in the middle of the data",
                "Two values in one cell: \u201cCoffee / Tea\u201d",
                "Blank rows separating sections"
              ]
            },
            right: {
              title: "This is what data looks like",
              items: [
                "A single header row",
                "Each row is one order",
                "Separate columns: date, region, product, amount",
                "Totals calculated with a formula or in a pivot table",
                "No merged cells and no blank rows"
              ]
            }
          },
          { t: "h", text: "Six rules that are enough" },
          {
            t: "list",
            items: [
              "One table = one topic. Do not mix sales and budget in one rectangle.",
              "One row = one record. Do not add rows \u201cfor decoration\u201d.",
              "One column = one variable. The date in one column \u2014 not the year and the month separately, if together they are meant to form a date.",
              "No totals and subtotals inside the data. Pivot tables are there for that.",
              "Consistent types: numbers as numbers, dates as dates, text as text.",
              "No units inside cells. \u201c1,200 PLN\u201d is text; keep the unit in the header."
            ]
          },
          { t: "h", text: "A typical cleaning sequence" },
          {
            t: "steps",
            items: [
              "Remove the unnecessary rows and columns, keep only the fields you need.",
              "Standardise the headers: short, no spaces, no merging.",
              "Clean the text: TRIM, SUBSTITUTE for CHAR(160), fix the letter case.",
              "Turn text numbers into numbers: VALUE or multiplying by 1.",
              "Turn text dates into dates: DATE from the parts, or the Text to Columns tool.",
              "Remove duplicates and check for gaps: COUNTBLANK, UNIQUE.",
              "Turn the range into a table and only then analyse it."
            ]
          },
          { t: "formula", code: "=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))", caption: "Two steps of text cleaning: the non-breaking space first, then the ordinary spaces." },
          { t: "formula", code: "=IF(ISNUMBER(D2), D2, VALUE(SUBSTITUTE(D2, \" \", \"\")))", caption: "A fallback conversion for an amount stored as text with spaces. Watch out for the decimal separators." },
          { t: "tip", title: "Do not destroy the original", text: "Always keep a sheet with the raw data. Do the cleaning on a copy or in Power Query. If something goes wrong, you go back to the source, not to last week's backup." },
          { t: "warn", title: "Leading zeros", text: "Postcodes, customer numbers and phone numbers often have leading zeros. If you convert them to numbers, the zeros disappear. Keep such fields as text \u2014 it is the one sensible exception." },
          { t: "info", title: "Data versus presentation", text: "Do not try to store data and build a view at the same time. The \u201cReport\u201d sheet should draw from the \u201cData\u201d sheet, not be the same thing." }
        ],
        keys: [
          "One row = one record, one column = one variable.",
          "Totals and subtotals do not belong in the data table.",
          "Numbers and dates must be real numbers and real dates.",
          "Clean the text of hidden spaces, including CHAR(160).",
          "Keep codes with leading zeros as text."
        ]
      },
      {
        id: "power-query",
        title: "Power Query in a nutshell",
        minutes: 13,
        lead: "Power Query is a built-in ETL: it fetches data, cleans it and loads it in a repeatable way. Instead of doing the same steps every week, you click \u201cRefresh\u201d.",
        blocks: [
          { t: "p", text: "ETL stands for Extract, Transform, Load \u2014 fetch, transform, load. Power Query records every step as a query. When the data changes, you just refresh and all the steps run again." },
          {
            t: "steps",
            items: [
              "Data \u2192 Get Data \u2192 From Table/Range (or from a CSV file, a folder, a database).",
              "In the Power Query editor, remove the unnecessary columns and rows.",
              "Set the data types: date as date, amount as decimal number.",
              "Clean the text and merge or split columns as needed.",
              "Close & Load: to a table, to the data model, or connection only.",
              "On the next update click Refresh \u2014 the steps repeat automatically."
            ]
          },
          {
            t: "table",
            head: ["Task", "Power Query", "A formula in the sheet"],
            rows: [
              ["Remove duplicates", "the \u201cRemove duplicates\u201d step", "UNIQUE (a copy, not a change)"],
              ["Split a column", "Split Column", "TEXTSPLIT"],
              ["Change a type", "Data Type", "VALUE / DATE"],
              ["Merge tables", "Append / Merge", "XLOOKUP (as a one-off)"],
              ["Filter", "Filter Rows", "FILTER (a copy)"],
              ["Group", "Group By", "a pivot table"]
            ]
          },
          { t: "tip", title: "The steps are auditable", text: "In the \u201cApplied Steps\u201d pane you see the whole history of transformations. You can click any step and see the state of the data at that moment. That is far better than hunting for the place where a column disappeared." },
          { t: "warn", title: "Do not edit the result by hand", text: "If you type something into the loaded table, it will vanish on refresh. Do all permanent transformations in the query, not after the fact." },
          { t: "p", text: "Power Query does not replace formulas \u2014 it complements them. Formulas are great for calculations in a report, Power Query for preparing data. The bigger and more repetitive the file, the bigger the advantage of PQ." },
          { t: "info", title: "When to switch to PQ", text: "When you import files regularly, combine several sources, clean more than a few columns, or the file starts to drag. That is when manual work stops scaling." }
        ],
        keys: [
          "Power Query is a repeatable ETL recorded as steps.",
          "A refresh runs the whole process from scratch.",
          "Set the data types in the query, not after loading.",
          "Do not edit the loaded table by hand \u2014 the changes will disappear.",
          "PQ prepares the data, formulas calculate the result."
        ]
      }
    ]
  }
]);
