/* ARKUSZ — English translation: reference.js */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.enRecipes = [
  {
    id: "unikalne",
    title: "List without duplicates",
    kicker: "Clean-up",
    problem: "You have a column with repeating regions and need a clean list for a report or a drop-down.",
    steps: [
      "Leave free space to the right and below — the result will spill.",
      "Type the formula into an empty cell.",
      "If you want alphabetical order, wrap the result in SORT.",
      "For a drop-down, point to the result range or give it a name."
    ],
    formula: "=SORT(UNIQUE(B2:B200))",
    note: "UNIQUE returns each value once, SORT puts them in alphabetical order. When a new region appears, the list grows on its own.",
    tags: ["UNIQUE", "SORT", "lists"]
  },
  {
    id: "wiele-kryteriow",
    title: "Lookup by two criteria",
    kicker: "Lookup",
    problem: "The key consists of two columns (e.g. customer + product) and you don't want to add a helper column.",
    steps: [
      "Build a condition on both columns at once.",
      "Use FILTER if you want to see whole rows.",
      "Use XLOOKUP with a combined key if you need a single value.",
      "Make sure the ranges are the same length."
    ],
    formula: "=FILTER(D2:D200, (A2:A200=F2)*(B2:B200=G2), \"none\")",
    note: "Multiplying conditions works like AND. The result is the prices of all rows that meet both conditions — if the key is unique, you get a single value.",
    tags: ["FILTER", "conditions", "keys"]
  },
  {
    id: "lista-zalezna",
    title: "Dependent drop-down list",
    kicker: "Forms",
    problem: "The user first picks a region, and the product list should show only products from that region.",
    steps: [
      "Pick the region in cell F2 (drop-down list).",
      "Next to it, build a product list filtered by region.",
      "Point validation (Excel 365) to the FILTER result, or use names and INDIRECT.",
      "Add a message when the list is empty."
    ],
    formula: "=FILTER($B$2:$B$200, $A$2:$A$200=$F$2, \"no products\")",
    note: "In new Excel, validation can point to a dynamic array result. In older versions, use range names and INDIRECT.",
    tags: ["FILTER", "validation", "forms"]
  },
  {
    id: "top-n",
    title: "Top 5 with a filter",
    kicker: "Rankings",
    problem: "You want to show the five largest orders for a selected region without sorting the source.",
    steps: [
      "First filter the data by region.",
      "Sort the result by amount in descending order.",
      "Take the first five rows with INDEX and SEQUENCE.",
      "Wrap it all in LET so you don't repeat the filters."
    ],
    formula: "=LET(data, SORT(FILTER(A2:D200, B2:B200=F2), 4, -1), INDEX(data, SEQUENCE(5), 0))",
    note: "INDEX with column number 0 returns the whole row. SEQUENCE(5) points to the first five rows. If there are fewer than five records, the result will be shorter.",
    tags: ["FILTER", "SORT", "LET", "SEQUENCE"]
  },
  {
    id: "szukaj-fragment",
    title: "Search by fragment",
    kicker: "Lookup",
    problem: "You want to type part of a name in a cell and see all matching items — like a search box.",
    steps: [
      "Prepare a cell for the phrase (e.g. F2).",
      "Build a condition with wildcards: \"*\"&F2&\"*\".",
      "Use FILTER to return the matching rows.",
      "Add SORT if order matters."
    ],
    formula: "=FILTER(A2:D200, ISNUMBER(FIND(LOWER(F2), LOWER(C2:C200)))>0, \"no results\")",
    note: "FIND is case-sensitive, so we convert both sides to lowercase. Wildcards in FILTER only work in some functions — FIND is more reliable.",
    tags: ["FILTER", "FIND", "search"]
  },
  {
    id: "terminy",
    title: "SLA due date",
    kicker: "Dates",
    problem: "An order arrives on Friday and fulfilment takes 3 working days. You want the delivery date, skipping weekends and holidays.",
    steps: [
      "Prepare a list of holidays in a separate range.",
      "Use WORKDAY with the start date and the number of days.",
      "Add validation so the start date is a real date.",
      "Format the result as a date."
    ],
    formula: "=WORKDAY(A2, 3, $H$2:$H$15)",
    note: "The start day is not counted as one of the three. If A2 is Friday, the result is Wednesday (Monday and Tuesday are two days, Wednesday is the third).",
    tags: ["WORKDAY", "NETWORKDAYS", "SLA"]
  },
  {
    id: "narastajaco",
    title: "Running total",
    kicker: "Reports",
    problem: "You want to see sales build up day by day without a pivot table.",
    steps: [
      "Sort the data by date (or make sure it is already in order).",
      "In the first row, start with the amount from that row.",
      "In the following rows, sum from the start to the current row.",
      "Lock the start of the range with $."
    ],
    formula: "=SUM($D$2:D2)",
    note: "When copied down, the range grows: D2, D2:D3, D2:D4… That is the simplest running total. In a table, use =SUMIFS(D$2:D2, A$2:A2, \"<=\"&A2).",
    tags: ["SUM", "running total", "trend"]
  },
  {
    id: "duplikaty",
    title: "Spotting duplicates",
    kicker: "Checks",
    problem: "You want to flag IDs that appear more than once before the data goes into a report.",
    steps: [
      "Add a check column next to the data.",
      "Count how many times the ID appears in the whole column.",
      "Return TRUE if there is more than one.",
      "Filter by TRUE or use conditional formatting."
    ],
    formula: "=COUNTIF($A$2:$A$200, A2)>1",
    note: "Locking the whole range is essential. In new Excel you can also use UNIQUE with TRUE as the third argument to see values that occur exactly once.",
    tags: ["COUNTIF", "duplicates", "checks"]
  },
  {
    id: "kpi",
    title: "KPI with context",
    kicker: "Dashboard",
    problem: "You want to show not just the value but also the target and the variance — so the number means something.",
    steps: [
      "Calculate the current value (SUM or AVERAGE).",
      "Calculate the target and the percentage variance.",
      "Add a text status or an icon.",
      "Format the result with colour only at the end."
    ],
    formula: "=LET(value, SUM(D2:D200), goal, F2, deviation, (value-goal)/goal, status, IF(deviation>=0, \"on target\", \"below\"), TEXT(deviation, \"+0.0%;-0.0%\")&\" · \"&status)",
    note: "A KPI without a target and a change is just a number. Show the value, the reference and the direction. Add colour only once the number itself is clear.",
    tags: ["LET", "KPI", "dashboard"]
  },
  {
    id: "budzet",
    title: "Budget alert",
    kicker: "Checks",
    problem: "You want spending above 90% of the budget to turn red, and above 100% — even stronger.",
    steps: [
      "Select the spending range.",
      "Add a formula-based conditional formatting rule.",
      "Compare the spending with the budget in the same row.",
      "Set the rule order and \"Stop If True\"."
    ],
    formula: "=$D2>=$F2",
    note: "This is a conditional formatting condition, not a regular cell formula. $F2 locks the budget column while the row stays relative, so the rule works for each row separately.",
    tags: ["conditional formatting", "budget", "alert"]
  }
];

ARKUSZ.enChartTypes = [
  {
    id: "column",
    name: "Column",
    family: "Comparison",
    when: "You compare values across categories: regions, products, channels. Categories sit on the X axis.",
    avoid: "Too many categories (more than 10–12) and long names — a horizontal bar chart works better then.",
    tips: ["Sort in descending order if order doesn't matter.", "Start the Y axis at zero.", "Highlight one column with an accent colour."]
  },
  {
    id: "bar",
    name: "Bar",
    family: "Comparison",
    when: "Category names are long or there are many of them. The horizontal layout leaves more room for labels.",
    avoid: "Trends over time — use a line chart for that.",
    tips: ["Sort from the largest value at the top.", "Don't rotate labels if bars can do the job.", "Leave gaps between the bars."]
  },
  {
    id: "line",
    name: "Line",
    family: "Trend",
    when: "You show change over time: days, weeks, months, years. The X axis is continuous.",
    avoid: "Categories without a natural order. Don't mix different units on one axis.",
    tips: ["Label the last point directly.", "Don't add markers if there are too many points.", "Mark periods or events if they help interpretation."]
  },
  {
    id: "area",
    name: "Area",
    family: "Trend and structure",
    when: "You want to show a trend and the share of parts in a whole at the same time (e.g. sales by channel over time).",
    avoid: "Many overlapping series — areas hide one another. A line chart is better for comparing trends.",
    tips: ["Use at most 3–4 series.", "Start with the largest or most important one.", "Don't use 3D."]
  },
  {
    id: "scatter",
    name: "Scatter",
    family: "Relationship",
    when: "You check whether two variables are related: budget vs sales, price vs demand, tenure vs score.",
    avoid: "Categorical data and small datasets with many ties.",
    tips: ["Add a trendline only after looking at the points.", "Watch out for outliers.", "Don't infer causation."]
  },
  {
    id: "pie",
    name: "Pie",
    family: "Composition",
    when: "You show the share of a few parts in a whole — ideally 2–5 categories that add up to 100%.",
    avoid: "More than 5 categories, comparing similar shares, and data that don't add up to the whole.",
    tips: ["Start with the largest slice at the top.", "Label values directly.", "Don't use 3D or exploded slices."]
  },
  {
    id: "histogram",
    name: "Histogram",
    family: "Distribution",
    when: "You show the distribution of values: how many orders fall into each amount bracket, how delivery times are spread.",
    avoid: "Small datasets (fewer than 30 observations) and categories instead of intervals.",
    tips: ["Choose sensible bins.", "Mark the mean and median as lines.", "Explain what a bar means."]
  },
  {
    id: "waterfall",
    name: "Waterfall",
    family: "Change",
    when: "You show how individual components add up to a result: from opening profit to closing profit, through revenue and costs.",
    avoid: "Data without a logical total or sequence.",
    tips: ["Order by largest impact.", "Clearly mark increases and decreases.", "Label values at the bars."]
  }
];

ARKUSZ.enCheats = {
  shortcuts: [
    {
      group: "Navigation",
      items: [
        { keys: "Ctrl + Arrow", desc: "Jump to the edge of the data" },
        { keys: "Ctrl + Shift + Arrow", desc: "Select to the edge" },
        { keys: "Ctrl + Home", desc: "Start of the sheet (A1)" },
        { keys: "Ctrl + PageUp / PageDown", desc: "Previous / next sheet" },
        { keys: "Ctrl + G / F5", desc: "Go to a cell or range" }
      ]
    },
    {
      group: "Selection",
      items: [
        { keys: "Ctrl + Space", desc: "Entire column" },
        { keys: "Shift + Space", desc: "Entire row" },
        { keys: "Ctrl + A", desc: "Current range / entire sheet" },
        { keys: "Ctrl + Shift + +", desc: "Insert cells, rows or columns" },
        { keys: "Ctrl + -", desc: "Delete cells, rows or columns" }
      ]
    },
    {
      group: "Formulas",
      items: [
        { keys: "Alt + =", desc: "AutoSum" },
        { keys: "F2", desc: "Edit the active cell" },
        { keys: "F4", desc: "Toggle reference type / repeat" },
        { keys: "Ctrl + Enter", desc: "Fill the whole selection" },
        { keys: "Ctrl + `", desc: "Show formulas instead of results" },
        { keys: "Ctrl + Shift + Enter", desc: "Array formula (older versions)" }
      ]
    },
    {
      group: "Formatting",
      items: [
        { keys: "Ctrl + 1", desc: "Format Cells" },
        { keys: "Ctrl + B / I / U", desc: "Bold / italic / underline" },
        { keys: "Ctrl + Shift + $", desc: "Currency format" },
        { keys: "Ctrl + Shift + %", desc: "Percentage format" },
        { keys: "Ctrl + Shift + #", desc: "Date format" },
        { keys: "Alt + Enter", desc: "New line within a cell" }
      ]
    },
    {
      group: "Data and files",
      items: [
        { keys: "Ctrl + T", desc: "Create a table" },
        { keys: "Ctrl + Shift + L", desc: "Filter" },
        { keys: "Ctrl + ;", desc: "Today's date (static)" },
        { keys: "Ctrl + Shift + ;", desc: "Current time (static)" },
        { keys: "Ctrl + S", desc: "Save" },
        { keys: "Ctrl + F3", desc: "Name Manager" }
      ]
    }
  ],
  errors: [
    { code: "#DIV/0!", meaning: "Division by zero or by an empty cell.", fix: "Check the denominator; use IF or COUNT before dividing." },
    { code: "#N/A", meaning: "Value not found.", fix: "Check the key, spaces, data type and range. Consider IFERROR with a message." },
    { code: "#NUM!", meaning: "Bad function argument.", fix: "Check the number and type of arguments; look up the function syntax." },
    { code: "#NAME?", meaning: "Excel doesn't recognise the name.", fix: "Missing quotes around text, a typo, or a function not available in your version." },
    { code: "#REF!", meaning: "Reference outside the sheet.", fix: "Check for deleted rows/columns and invalid ranges." },
    { code: "#NUM!", meaning: "Invalid number.", fix: "Check dates, percentages and values that are too large." },
    { code: "#VALUE!", meaning: "Wrong value type.", fix: "Convert text to a number or make the ranges the same size." },
    { code: "#SPILL!", meaning: "The result doesn't fit on the sheet.", fix: "Move the formula or shrink the array." },
    { code: "#SPILL!", meaning: "Something blocks the spill area.", fix: "Delete data or merged cells to the right and below." },
    { code: "#CIRC!", meaning: "Circular reference.", fix: "Find the cell that refers to itself, directly or indirectly." }
  ],
  operators: [
    { op: "+", desc: "Addition", ex: "=A2+B2" },
    { op: "-", desc: "Subtraction", ex: "=A2-B2" },
    { op: "*", desc: "Multiplication", ex: "=A2*B2" },
    { op: "/", desc: "Division", ex: "=A2/B2" },
    { op: "^", desc: "Exponentiation", ex: "=A2^2" },
    { op: "%", desc: "Percentage", ex: "=A2*10%" },
    { op: "&", desc: "Text concatenation", ex: "=A2&\" \"&B2" },
    { op: "= <> > < >= <=", desc: "Comparisons", ex: "=A2>=1000" }
  ],
  dateCodes: [
    { code: "yyyy", desc: "Four-digit year", ex: "2026" },
    { code: "yy", desc: "Two-digit year", ex: "26" },
    { code: "mm", desc: "Two-digit month", ex: "12" },
    { code: "m", desc: "Month without a leading zero", ex: "12" },
    { code: "mmmm", desc: "Full month name", ex: "December" },
    { code: "mmm", desc: "Short month name", ex: "Dec" },
    { code: "dd", desc: "Two-digit day", ex: "14" },
    { code: "dddd", desc: "Full day name", ex: "Monday" },
    { code: "hh", desc: "Hour", ex: "18" },
    { code: "mm:ss", desc: "Minutes and seconds", ex: "30:00" }
  ]
};

ARKUSZ.enStatsRef = {
  measures: [
    { name: "Mean", formula: "=AVERAGE(range)", use: "The typical level in a symmetric distribution.", watch: "Sensitive to extremes." },
    { name: "Median", formula: "=MEDIAN(range)", use: "The typical value with skew and outliers.", watch: "Doesn't show the spread." },
    { name: "Standard deviation", formula: "=STDEV.S(range)", use: "The average distance from the mean.", watch: "Sensitive to outliers; same unit as the data." },
    { name: "IQR", formula: "=QUARTILE(range,3)-QUARTILE(range,1)", use: "The width of the middle half of the data.", watch: "Doesn't cover the tails." },
    { name: "Coefficient of variation", formula: "=STDEV.S(range)/AVERAGE(range)", use: "Comparing variability across different scales.", watch: "Pointless when the mean is close to zero." },
    { name: "Correlation", formula: "=CORREL(x,y)", use: "Strength of a linear relationship, from -1 to 1.", watch: "Doesn't prove causation." }
  ],
  normal: [
    ["±1 SD", "≈ 68%", "most typical observations"],
    ["±2 SD", "≈ 95%", "almost all typical observations"],
    ["±3 SD", "≈ 99.7%", "the edge of extreme values"],
    ["z = 2", "≈ 97.7% below", "a high score relative to the mean"],
    ["z = -1", "≈ 15.9% below", "a low score relative to the mean"]
  ],
  regression: [
    "Always start with a scatter plot.",
    "Check whether the relationship looks linear.",
    "Calculate correlation and R², but don't interpret them apart from the scale.",
    "Check residuals and outliers.",
    "Don't extrapolate beyond the data range.",
    "Remember: regression describes a relationship; it doesn't prove cause."
  ]
};

ARKUSZ.enAppsRef = {
  principles: [
    { title: "Separate the layers", desc: "Input, logic and report on separate sheets. The user should never see formulas." },
    { title: "One screen", desc: "Form and result without scrolling. If it doesn't fit, simplify." },
    { title: "Guide the user", desc: "Labels, examples, validation and messages instead of instructions at the end." },
    { title: "Colour has meaning", desc: "One accent and semantic colours. Not a rainbow." },
    { title: "Protect the logic", desc: "Lock calculated cells, leave only input fields open." },
    { title: "Document it", desc: "An \"Info\" sheet with version, source and logic description. Always." }
  ],
  layout: [
    ["Header", "Title, date, version, short instructions"],
    ["Filter panel", "Region, period, category — slicers if possible"],
    ["KPIs", "3–5 numbers with a target or change"],
    ["Main chart", "One message, the rest supports it"],
    ["Details", "Exception table or ranking"],
    ["Footer", "Data source, caveats, author"]
  ],
  checklist: [
    "Does the form fit on one screen?",
    "Are the input fields unlocked and the logic protected?",
    "Does every list have validation and an error message?",
    "Do the KPIs have context (target, change, trend)?",
    "Do the colours carry meaning rather than just decorate?",
    "Do the charts state a point in their title?",
    "Does the file work when opened on another computer?",
    "Is there an \"Info\" sheet with version and source?",
    "Has printing or mobile view been checked?",
    "Did someone outside the project manage without asking?"
  ],
  layers: [
    { name: "Start / form", desc: "What the user sees: fields, lists, buttons, result." },
    { name: "Logic", desc: "Formulas, mappings, helper tables. Sheet hidden or protected." },
    { name: "Data", desc: "Raw table, history, source. Don't edit by hand." },
    { name: "Report", desc: "Dashboard, summary, printout. Read-only." }
  ]
};
