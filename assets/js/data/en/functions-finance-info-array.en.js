/* ARKUSZ — English translation: functions-finance-info-array.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enFunctions = (ARKUSZ.enFunctions || []).concat([
  {
    name: "PŁATNOŚĆ",
    en: "PMT",
    cat: "finance",
    level: 2,
    since: "All versions",
    tagline: "Calculates the fixed payment of a loan or mortgage.",
    about: [
      "PMT answers the question “how much per month?”. It takes the interest rate, the number of periods and the loan amount, and returns an equal annuity payment.",
      "By default the result is negative, because from the borrower’s point of view it is cash flowing out. You can either accept the minus, wrap the formula in a minus sign, or enter the loan amount as a negative number.",
      "Remember to keep the periods consistent: if the payment is monthly, the rate must be monthly (annual / 12) and the number of periods must be in months."
    ],
    syntax: "PMT(rate, nper, pv, [fv], [type])",
    args: [
      { n: "rate", d: "Interest rate for the period (e.g. 7%/12 for a monthly payment).", req: true },
      { n: "nper", d: "Total number of payments.", req: true },
      { n: "pv", d: "Loan amount (positive) or investment amount.", req: true },
      { n: "fv", d: "Balance after the last payment. Defaults to 0.", req: false },
      { n: "type", d: "0 = payment at the end of the period, 1 = at the beginning.", req: false }
    ],
    returns: "The fixed payment amount (negative for a positive loan).",
    examples: [
      { t: "Loan payment", f: "=PMT(7%/12, 60, 100000)", r: "-PLN 1,980.12", n: "A PLN 100,000 loan over 5 years at 7% annually, monthly payment. The minus means cash flowing out." },
      { t: "Positive value", f: "=-PMT(7%/12, 60, 100000)", r: "PLN 1,980.12", n: "The minus in front of the function flips the sign so the report shows the cost as a positive number." },
      { t: "Payment at the start of the period", f: "=PMT(7%/12, 60, 100000, 0, 1)", r: "-PLN 1,968.63", n: "Paying in advance is slightly lower, because the money works for one period longer." }
    ],
    tips: [
      "Always divide the annual rate by the number of payments per year, and multiply the years by the same number.",
      "To compare loans, use the sum of payments: PMT × nper shows the total cost.",
      "Type 1 is useful for rent paid in advance and some savings products."
    ],
    watch: [
      "Mixing a monthly rate with a number of years gives absurd results.",
      "Cash flow signs must be consistent: inflows positive, outflows negative.",
      "PMT does not include fees, insurance or a variable rate."
    ],
    related: ["LICZBA.OKRESÓW", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["loan", "payment", "finance"]
  },
  {
    name: "WAR.BIEŻĄCA",
    en: "PV",
    cat: "finance",
    level: 2,
    since: "All versions",
    tagline: "Present value of future payments — what it is worth today.",
    about: [
      "PV answers the question “how much are future amounts worth today?”. The future amount is discounted, because money today can be invested.",
      "Classic uses: valuing an investment, comparing lease offers, and calculating how much you need to set aside today to have a specific balance years later."
    ],
    syntax: "PV(rate, nper, pmt, [fv], [type])",
    args: [
      { n: "rate", d: "Discount rate per period.", req: true },
      { n: "nper", d: "Number of periods.", req: true },
      { n: "pmt", d: "Fixed payment in each period (can be 0).", req: true },
      { n: "fv", d: "Amount at the end. Defaults to 0.", req: false },
      { n: "type", d: "0 = end of period, 1 = beginning.", req: false }
    ],
    returns: "The present value (the sign depends on the direction of the cash flows).",
    examples: [
      { t: "How much to set aside today?", f: "=PV(5%/12, 120, 0, 50000)", r: "-PLN 30,326.00", n: "To have PLN 50,000 after 10 years at 5% annually, you need to deposit about PLN 30,326 today." },
      { t: "Valuing a series of payments", f: "=PV(6%, 5, -10000)", r: "PLN 42,123.00", n: "Five payments of PLN 10,000 at 6% are worth about PLN 42,123 today." },
      { t: "Comparison with the cost", f: "=PV(6%, 5, -10000)-40000", r: "PLN 2,123.00", n: "A positive difference means the investment pays off at the assumed rate." }
    ],
    tips: [
      "The discount rate is your “what else could I earn” rate — not always the loan rate.",
      "To compare projects, use NPV, which sums many different cash flows.",
      "Keep the periods consistent, just like in PMT."
    ],
    watch: [
      "The result is sensitive to the rate — small changes can significantly change the valuation.",
      "Cash flow signs must be consistent.",
      "PV does not explicitly account for risk or inflation."
    ],
    related: ["WAR.PRZYSZŁA", "NPV", "PŁATNOŚĆ"],
    tags: ["value", "discounting", "investments"]
  },
  {
    name: "WAR.PRZYSZŁA",
    en: "FV",
    cat: "finance",
    level: 2,
    since: "All versions",
    tagline: "Future value of savings or an investment.",
    about: [
      "FV tells you how much money set aside today will be worth after a given time and rate. It is the function for planning goals: “how much will I accumulate by saving PLN 500 a month for 10 years?”.",
      "Like the other financial functions, it requires consistent periods and consistent signs. Your own deposits are usually entered as negative, and the result comes out positive."
    ],
    syntax: "FV(rate, nper, pmt, [pv], [type])",
    args: [
      { n: "rate", d: "Rate per period.", req: true },
      { n: "nper", d: "Number of periods.", req: true },
      { n: "pmt", d: "Fixed deposit in each period.", req: true },
      { n: "pv", d: "Starting amount. Defaults to 0.", req: false },
      { n: "type", d: "0 = end of period, 1 = beginning.", req: false }
    ],
    returns: "The future value of the investment.",
    examples: [
      { t: "Monthly saving", f: "=FV(4%/12, 120, -500)", r: "PLN 73,481.00", n: "Saving PLN 500 a month for 10 years at 4% annually, you will accumulate about PLN 73,481." },
      { t: "Starting capital", f: "=FV(5%, 10, 0, -20000)", r: "PLN 32,578.00", n: "PLN 20,000 placed for 10 years at 5% will grow to about PLN 32,578." },
      { t: "Deposits in advance", f: "=FV(4%/12, 120, -500, 0, 1)", r: "PLN 73,726.00", n: "Deposits at the start of the month give slightly more." }
    ],
    tips: [
      "For goal planning, use “how much must I save” instead — that is PMT with a future value.",
      "Real rate = nominal rate minus inflation (approximately).",
      "The result is a forecast, not a guarantee — markets do not grow evenly."
    ],
    watch: [
      "Mixing periods ruins the result.",
      "Taxes and fees are not included.",
      "With a rate of 0 the function simply returns the sum of the deposits."
    ],
    related: ["WAR.BIEŻĄCA", "PŁATNOŚĆ", "STOPA"],
    tags: ["saving", "forecast", "investments"]
  },
  {
    name: "STOPA",
    en: "RATE",
    cat: "finance",
    level: 3,
    since: "All versions",
    tagline: "Calculates the rate of return or the interest rate from cash flows.",
    about: [
      "RATE looks for the rate at which the present value of the cash flows equals zero. It is useful when you know the payment and the loan amount but not the effective interest rate.",
      "It is an iterative function: Excel tries successive values until it finds a solution. Sometimes it needs a hint in the form of a guess — especially with unusual cash flows."
    ],
    syntax: "RATE(nper, pmt, pv, [fv], [type], [guess])",
    args: [
      { n: "nper", d: "Number of payments.", req: true },
      { n: "pmt", d: "Payment in each period (with its sign).", req: true },
      { n: "pv", d: "Loan or investment amount.", req: true },
      { n: "fv", d: "Final balance. Defaults to 0.", req: false },
      { n: "type", d: "0 = end of period, 1 = beginning.", req: false },
      { n: "guess", d: "Starting point for the iteration. Defaults to 10%.", req: false }
    ],
    returns: "The rate per period, or #NUM! if the iteration does not converge.",
    examples: [
      { t: "Effective interest rate", f: "=RATE(60, -1980.12, 100000)*12", r: "7.00%", n: "Since the payment is PLN 1,980.12 on PLN 100,000 over 60 months, the annual interest rate is about 7%." },
      { t: "Savings rate", f: "=RATE(120, -500, 0, 73481)", r: "0.33% per month", n: "Saving PLN 500 for 10 years up to PLN 73,481 gives a monthly rate of about 0.33%." },
      { t: "With a guess", f: "=RATE(60, -1980.12, 100000, 0, 0, 0.01)*12", r: "7.00%", n: "Providing a guess helps when the default iteration does not find a solution." }
    ],
    tips: [
      "Multiply the result by the number of periods per year to get the annual rate.",
      "If you get #NUM!, change the guess or check the signs of the cash flows.",
      "For irregular cash flows, use XIRR instead of RATE."
    ],
    watch: [
      "The iteration may not converge with unrealistic data.",
      "Cash flow signs must be consistent.",
      "The result is the nominal rate per period, not the effective annual rate."
    ],
    related: ["PŁATNOŚĆ", "LICZBA.OKRESÓW", "IRR"],
    tags: ["rate", "interest", "iteration"]
  },
  {
    name: "LICZBA.OKRESÓW",
    en: "NPER",
    cat: "finance",
    level: 2,
    since: "All versions",
    tagline: "Calculates how many payments or periods are needed to reach a goal.",
    about: [
      "NPER answers the question “how long?”. Given the payment, rate and amount, it returns the number of periods needed to repay a loan or reach a savings goal.",
      "The result can be fractional — Excel does not round to whole months. In practice you usually round up, because the last payment must be a full one."
    ],
    syntax: "NPER(rate, pmt, pv, [fv], [type])",
    args: [
      { n: "rate", d: "Rate per period.", req: true },
      { n: "pmt", d: "Fixed payment or deposit.", req: true },
      { n: "pv", d: "Loan or investment amount.", req: true },
      { n: "fv", d: "Final goal. Defaults to 0.", req: false },
      { n: "type", d: "0 = end of period, 1 = beginning.", req: false }
    ],
    returns: "The number of periods (may be fractional).",
    examples: [
      { t: "Loan repayment", f: "=NPER(7%/12, -1980.12, 100000)", r: "60", n: "With a payment of PLN 1,980.12 the loan will be repaid in 60 months." },
      { t: "Time to reach a goal", f: "=NPER(4%/12, -500, 0, 73481)", r: "120", n: "Saving PLN 500 a month, you will reach the PLN 73,481 goal after 120 months." },
      { t: "Rounding up", f: "=ROUNDUP(NPER(7%/12, -1980.12, 100000), 0)", r: "60", n: "In practice always round up to whole periods." }
    ],
    tips: [
      "Remember to keep the rate and the periods consistent.",
      "A fractional result means the last payment will be different.",
      "To compare options, use PMT and NPER together."
    ],
    watch: [
      "If the payment is too low relative to the interest, the function may have no solution.",
      "Cash flow signs must be consistent.",
      "The result does not account for overpayments or a variable rate."
    ],
    related: ["PŁATNOŚĆ", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["periods", "repayment", "planning"]
  },
  {
    name: "NPV",
    en: "NPV",
    cat: "finance",
    level: 3,
    since: "All versions",
    tagline: "Net present value of a series of future cash flows.",
    about: [
      "NPV sums future cash flows after discounting them to today. A positive result means the project returns more than the cost of capital.",
      "An important detail: NPV assumes the first cash flow occurs after the first period. The initial outlay (usually in period 0) is added separately, outside the function."
    ],
    syntax: "NPV(rate, value1, [value2], …)",
    args: [
      { n: "rate", d: "Discount rate per period.", req: true },
      { n: "value1", d: "Cash flow in the first period.", req: true },
      { n: "value2…", d: "Subsequent cash flows (up to 254).", req: false }
    ],
    returns: "The net present value of the cash flows.",
    examples: [
      { t: "A simple project", f: "=NPV(10%, 30000, 40000, 50000)-100000", r: "-PLN 1,157.00", n: "Outlay of PLN 100,000, three cash flows. A negative NPV means the project does not pay off at a 10% rate." },
      { t: "Without the outlay", f: "=NPV(8%, B2:B6)", r: "present value", n: "A range of cash flows from successive periods. Add the outlay separately." },
      { t: "Comparing rates", f: "=NPV(12%, B2:B6)-C2", r: "decision", n: "The higher the discount rate, the lower the value of future cash flows." }
    ],
    tips: [
      "The discount rate should reflect the cost of capital or the required rate of return.",
      "A positive NPV is an argument for the project, but not the only one — risk matters too.",
      "For irregular dates, use XNPV."
    ],
    watch: [
      "NPV does not include the initial outlay unless you add it.",
      "The order of the cash flows matters.",
      "Do not compare the NPV of projects of different scales without context."
    ],
    related: ["IRR", "WAR.BIEŻĄCA", "STOPA"],
    tags: ["NPV", "project", "discounting"]
  },
  {
    name: "IRR",
    en: "IRR",
    cat: "finance",
    level: 3,
    since: "All versions",
    tagline: "Internal rate of return — the rate at which NPV equals zero.",
    about: [
      "IRR is the return on an investment calculated from its cash flows. It says what percentage the project “earns”, assuming the cash flows are reinvested at the same rate.",
      "You compare IRR with the cost of capital: if IRR is higher, the project makes sense. The function requires at least one negative and one positive cash flow."
    ],
    syntax: "IRR(values, [guess])",
    args: [
      { n: "values", d: "Range of cash flows with at least one negative and one positive value.", req: true },
      { n: "guess", d: "Starting point for the iteration. Defaults to 10%.", req: false }
    ],
    returns: "The rate of return per period, or #NUM!.",
    examples: [
      { t: "Project IRR", f: "=IRR(B2:B6)", r: "14.2%", n: "Cash flows: -100,000, 30,000, 40,000, 50,000, 20,000. The project returns about 14.2%." },
      { t: "Decision", f: "=IF(IRR(B2:B6)>8%, \"invest\", \"reject\")", r: "invest", n: "Compared with the required rate of return of 8%." },
      { t: "With a guess", f: "=IRR(B2:B6, 0.2)", r: "14.2%", n: "A guess helps when the iteration refuses to converge." }
    ],
    tips: [
      "IRR assumes reinvestment at the same rate — that is a strong assumption.",
      "For projects with irregular dates, use XIRR.",
      "Always pair IRR with NPV; the rate alone does not show the scale of the profit."
    ],
    watch: [
      "There may be multiple IRRs with unusual cash flows.",
      "A missing negative or positive cash flow produces an error.",
      "A high IRR on a small outlay can look better than it is."
    ],
    related: ["NPV", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["IRR", "return", "projects"]
  },
  {
    name: "CZY.BŁĄD",
    en: "ISERROR",
    cat: "info",
    level: 2,
    since: "All versions",
    tagline: "Checks whether the result is any kind of error.",
    about: [
      "ISERROR returns TRUE for every error: #N/A, #DIV/0!, #VALUE!, #NAME?, #REF!, #NUM!, #SPILL! and newer ones.",
      "It is a diagnostic function. Unlike IFERROR it does not mask the error — it lets you detect it, count it and show it in a control report."
    ],
    syntax: "ISERROR(value)",
    args: [
      { n: "value", d: "Formula, reference or value to check.", req: true }
    ],
    returns: "TRUE or FALSE.",
    examples: [
      { t: "Detect an error", f: "=ISERROR(A2/B2)", r: "TRUE", n: "If B2 is zero or empty, the result will be an error and ISERROR will confirm it." },
      { t: "Count errors in a report", f: "=SUMPRODUCT(--ISERROR(B2:B100))", r: "3", n: "The double negation turns TRUE/FALSE into 1/0." },
      { t: "Lookup check", f: "=ISERROR(XLOOKUP(A2, F:F, G:G))", r: "FALSE", n: "FALSE means the value was found." }
    ],
    tips: [
      "For #N/A alone, use ISNA — it is more precise.",
      "ISERROR covers #N/A, while ISNA covers only #N/A.",
      "To count errors in a range, use SUMPRODUCT or COUNTIF with an error array."
    ],
    watch: [
      "It does not say which error it is — only that there is one.",
      "It is not a substitute for fixing the data.",
      "In modern Excel it also works on arrays, returning an array of TRUE/FALSE."
    ],
    related: ["CZY.BRAK", "JEŻELI.BŁĄD", "I.BŁĄD"],
    tags: ["errors", "control", "diagnostics"]
  },
  {
    name: "CZY.BRAK",
    en: "ISNA",
    cat: "info",
    level: 2,
    since: "All versions",
    tagline: "Checks whether the result is specifically #N/A.",
    about: [
      "ISNA reacts only to #N/A — meaning “not found”. It will not catch division by zero or a typo in a function name.",
      "This is useful when you want to distinguish “missing data” from “calculation error”. In sales reports, a missing customer in the dictionary is a different situation from a broken formula."
    ],
    syntax: "ISNA(value)",
    args: [
      { n: "value", d: "Formula or reference.", req: true }
    ],
    returns: "TRUE for #N/A, otherwise FALSE.",
    examples: [
      { t: "Not found in a lookup", f: "=ISNA(XLOOKUP(A2, F:F, G:G))", r: "TRUE", n: "A2 does not appear in column F." },
      { t: "A readable message", f: "=IF(ISNA(XLOOKUP(A2,F:F,G:G)), \"new customer\", XLOOKUP(A2,F:F,G:G))", r: "new customer", n: "Distinguishes a missing match from a broken formula." },
      { t: "Other errors", f: "=ISNA(1/0)", r: "FALSE", n: "Division by zero is not #N/A, so the function says FALSE." }
    ],
    tips: [
      "Paired with IFERROR it gives precise control over missing data.",
      "For all errors, use ISERROR.",
      "Do not confuse ISNA with ISERROR — the names are similar, the behaviour is different."
    ],
    watch: [
      "It will not detect other errors.",
      "It can be confused with “is the cell empty” — for emptiness use the condition A2=\"\" or COUNTBLANK.",
      "The #N/A result must actually occur — you cannot type it as text and detect it."
    ],
    related: ["CZY.BŁĄD", "I.BŁĄD", "X.WYSZUKAJ"],
    tags: ["errors", "missing", "lookup"]
  },
  {
    name: "CZY.LICZBA",
    en: "ISNUMBER",
    cat: "info",
    level: 1,
    since: "All versions",
    tagline: "Checks whether a value is a number.",
    about: [
      "ISNUMBER returns TRUE for numbers, including dates and times, because Excel stores them as numbers. For text, logical values and errors it returns FALSE.",
      "It is a quick way to detect “numbers disguised as text” after an import. If ISNUMBER returns FALSE for an amount column, you know SUM will not count them."
    ],
    syntax: "ISNUMBER(value)",
    args: [
      { n: "value", d: "A value, reference or formula.", req: true }
    ],
    returns: "TRUE or FALSE.",
    examples: [
      { t: "Amount check", f: "=ISNUMBER(D2)", r: "TRUE", n: "D2 contains a real number, so it can be summed." },
      { t: "A date is a number", f: "=ISNUMBER(A2)", r: "TRUE", n: "The date 12/14/2026 is the number 46368 — that is why ISNUMBER gives TRUE." },
      { t: "A number as text", f: "=ISNUMBER(\"1200\")", r: "FALSE", n: "The text “1200” is not a number. Convert it with VALUE or by multiplying by 1." }
    ],
    tips: [
      "To check whether a cell is not empty, use A2<>\"\" or COUNTA.",
      "ISNUMBER is often used in validation and conditional formatting.",
      "To detect dates, use ISNUMBER — there is no separate “ISDATE” function."
    ],
    watch: [
      "TRUE/FALSE are not numbers for this function, even though Excel sometimes treats them as 1/0.",
      "Numbers stored as text return FALSE.",
      "Errors return FALSE, not an error."
    ],
    related: ["ILE.LICZB", "CZY.BŁĄD", "CZY.BRAK"],
    tags: ["types", "control", "import"]
  },
  {
    name: "ILE.NIEPUSTYCH",
    en: "COUNTA",
    cat: "info",
    level: 1,
    since: "All versions",
    tagline: "Counts non-empty cells — text, numbers, dates, errors.",
    about: [
      "COUNTA counts everything that is not empty. Unlike COUNT it does not care about the type. It is the function for checking completeness: how many rows have a name entered, how many responses came back in a survey.",
      "Note: a cell with a formula returning “” is technically not empty, so COUNTA will count it even though it looks empty."
    ],
    syntax: "COUNTA(value1, [value2], …)",
    args: [
      { n: "value1", d: "A range or value.", req: true },
      { n: "value2…", d: "Additional ranges or values.", req: false }
    ],
    returns: "The number of non-empty cells.",
    examples: [
      { t: "Form completeness", f: "=COUNTA(B2:B200)", r: "187", n: "187 rows have a name entered. The other 13 are empty." },
      { t: "A difference in types", f: "=COUNTA(D2:D200)-COUNT(D2:D200)", r: "14", n: "14 cells contain something that is not a number — probably text." },
      { t: "Counting headers", f: "=COUNTA(A1:Z1)", r: "12", n: "A quick check of how many columns have a header." }
    ],
    tips: [
      "To count only numbers, use COUNT.",
      "To count empty cells, use COUNTBLANK.",
      "In PivotTables the count of non-empty cells is the default aggregation for text."
    ],
    watch: [
      "Formulas returning “” are counted as non-empty.",
      "Spaces are also non-empty.",
      "Errors are counted — this is not a count of valid values."
    ],
    related: ["ILE.LICZB", "ILE.PUSTYCH", "CZY.LICZBA"],
    tags: ["counting", "completeness", "surveys"]
  },
  {
    name: "ILE.PUSTYCH",
    en: "COUNTBLANK",
    cat: "info",
    level: 1,
    since: "Excel 2007+",
    tagline: "Counts empty cells in a range.",
    about: [
      "COUNTBLANK counts cells that are empty or contain a formula returning “”. It is a control function for spotting gaps in data.",
      "Unlike COUNTA it looks at the result, not at “is there a formula”. That way it also shows gaps in calculated columns."
    ],
    syntax: "COUNTBLANK(range)",
    args: [
      { n: "range", d: "The range to check.", req: true }
    ],
    returns: "The number of empty cells.",
    examples: [
      { t: "Gaps in the data", f: "=COUNTBLANK(D2:D200)", r: "14", n: "Fourteen rows have no amount." },
      { t: "Quality control", f: "=IF(COUNTBLANK(A2:F200)>0, \"gaps found\", \"complete\")", r: "gaps found", n: "A simple audit before reporting." },
      { t: "Emptiness from a formula", f: "=COUNTBLANK(A2:A10)", r: "3", n: "It also counts cells whose formula returns “”. This matters for calculated columns." }
    ],
    tips: [
      "To check a single cell, use the condition =A2=\"\"; for a whole range, use COUNTBLANK.",
      "Empty cells in a table can break charts and PivotTables.",
      "In Power Query gaps are represented as null — clean them before loading."
    ],
    watch: [
      "A space is not emptiness.",
      "A formula returning “” is counted as empty.",
      "The range must be valid; the function does not accept multiple ranges."
    ],
    related: ["ILE.NIEPUSTYCH", "CZY.LICZBA", "USUŃ.ZBĘDNE.ODSTĘPY"],
    tags: ["gaps", "control", "data"]
  },
  {
    name: "FILTRUJ",
    en: "FILTER",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Returns only the rows that meet a condition — a live filter in a formula.",
    about: [
      "FILTER creates a dynamic array from the rows that meet a condition. The result spills into the neighbouring cells and updates when the data changes.",
      "It is like a table filter, but without clicking and with the option to process the result further. Perfect for dashboards, “top” lists and cell-driven reports.",
      "If nothing matches, you can provide a message instead of the #CALC! error."
    ],
    syntax: "FILTER(array, include, [if_empty])",
    args: [
      { n: "array", d: "The range or array to filter.", req: true },
      { n: "include", d: "A TRUE/FALSE array with the same height as the array.", req: true },
      { n: "if_empty", d: "What to return when nothing matches.", req: false }
    ],
    returns: "The filtered array.",
    examples: [
      { t: "Rows for a region", f: "=FILTER(A2:D200, B2:B200=\"North\", \"no data\")", r: "table", n: "Returns all columns A:D only for rows where B = North." },
      { t: "Two conditions", f: "=FILTER(A2:D200, (B2:B200=\"North\")*(D2:D200>1000), \"none\")", r: "table", n: "Multiplying conditions works like AND. For OR, use addition." },
      { t: "Selected columns only", f: "=FILTER(INDEX(A2:D200, 0, {1,4}), B2:B200=\"North\", \"\")", r: "two columns", n: "INDEX with row number 0 and an array of columns narrows the result to columns A and D." }
    ],
    tips: [
      "The condition must have the same number of rows as the array; on a mismatch you get #VALUE!.",
      "To sort the result, wrap FILTER in SORT.",
      "Leave free space to the right and below — the result spills."
    ],
    watch: [
      "The result is dynamic; overwriting cells in the spill range gives #SPILL!.",
      "It does not work in older versions of Excel.",
      "Very large arrays can slow down the workbook."
    ],
    related: ["SORTUJ", "UNIKAT", "SORTUJ.WG"],
    tags: ["filtering", "arrays", "reports"]
  },
  {
    name: "SORTUJ",
    en: "SORT",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Sorts a range with a formula, without changing the source data.",
    about: [
      "SORT returns a sorted copy of an array. The source data stays untouched and the result updates automatically.",
      "You can sort by a chosen column, ascending or descending, and also sort rows instead of columns. This is handy in dashboards where order matters but you do not want to touch the base data."
    ],
    syntax: "SORT(array, [sort_index], [sort_order], [by_col])",
    args: [
      { n: "array", d: "The range or array to sort.", req: true },
      { n: "sort_index", d: "The column/row number to sort by. Defaults to 1.", req: false },
      { n: "sort_order", d: "1 = ascending, -1 = descending.", req: false },
      { n: "by_col", d: "FALSE = sort rows (default), TRUE = sort columns.", req: false }
    ],
    returns: "The sorted array.",
    examples: [
      { t: "Sorting by amount", f: "=SORT(A2:D200, 4, -1)", r: "table", n: "Sorts rows in descending order by the fourth column of the range." },
      { t: "Sorting by name", f: "=SORT(A2:D200, 1, 1)", r: "table", n: "Ascending by the first column." },
      { t: "With a filter", f: "=SORT(FILTER(A2:D200, B2:B200=\"North\"), 4, -1)", r: "table", n: "Filter first, then sort — the classic reporting duo." }
    ],
    tips: [
      "The column number is counted relative to the array, not the sheet.",
      "To sort by a column that is not in the result, use SORTBY.",
      "Text sorting depends on regional settings — accented characters may come out differently than you expect."
    ],
    watch: [
      "It is a copy, not a change to the source.",
      "The spill range must be empty.",
      "With duplicates the order may be unpredictable."
    ],
    related: ["SORTUJ.WG", "FILTRUJ", "UNIKAT"],
    tags: ["sorting", "arrays", "reports"]
  },
  {
    name: "SORTUJ.WG",
    en: "SORTBY",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Sorts an array by another array or by several keys.",
    about: [
      "SORTBY lets you sort data by a column that is not in the result — or by several keys at once. You provide the array to return and the key arrays.",
      "It is the formula equivalent of multi-level table sorting. The keys must have the same number of rows as the array being sorted."
    ],
    syntax: "SORTBY(array, by_array1, [sort_order1], [by_array2, sort_order2], …)",
    args: [
      { n: "array", d: "What to return (can be a slice of columns).", req: true },
      { n: "by_array1", d: "The values to sort by.", req: true },
      { n: "sort_order1", d: "1 = ascending, -1 = descending.", req: false },
      { n: "by_array2…", d: "Additional sort keys.", req: false }
    ],
    returns: "The sorted array.",
    examples: [
      { t: "Sort by a column outside the result", f: "=SORTBY(A2:B200, D2:D200, -1)", r: "table", n: "Returns columns A:B but sorts by D." },
      { t: "Two keys", f: "=SORTBY(A2:D200, B2:B200, 1, D2:D200, -1)", r: "table", n: "First by region ascending, and within a region by amount descending." },
      { t: "With a filter", f: "=SORTBY(FILTER(A2:D200, D2:D200>1000), D2:D200, -1)", r: "table", n: "Filter large orders and sort them from the largest." }
    ],
    tips: [
      "Use this when the order of the result should depend on a column you do not want to show.",
      "The keys must be the same size as the array.",
      "For simple sorting by a column in the result, SORT is enough."
    ],
    watch: [
      "Do not mix up the argument order: the result first, then the key.",
      "Too many keys makes the formula hard to read — consider LET.",
      "The spill range must be free."
    ],
    related: ["SORTUJ", "FILTRUJ", "UNIKAT"],
    tags: ["sorting", "keys", "arrays"]
  },
  {
    name: "UNIKAT",
    en: "UNIQUE",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Returns unique values from a range — a list without duplicates.",
    about: [
      "UNIQUE builds a list of values that occur only once in the sense of uniqueness: each for the first time. It is the fastest way to get a list of regions, categories or customers without a PivotTable.",
      "The result is dynamic — when a new category appears, the list grows by itself. You can also ask for only the values that occur exactly once."
    ],
    syntax: "UNIQUE(array, [by_col], [exactly_once])",
    args: [
      { n: "array", d: "A range or array.", req: true },
      { n: "by_col", d: "FALSE = unique rows (default), TRUE = unique columns.", req: false },
      { n: "exactly_once", d: "TRUE = only values that occur exactly once.", req: false }
    ],
    returns: "An array of unique values.",
    examples: [
      { t: "List of regions", f: "=UNIQUE(B2:B200)", r: "North | South | West", n: "Each region appears once, in order of first occurrence." },
      { t: "A sorted list", f: "=SORT(UNIQUE(B2:B200))", r: "alphabetically", n: "Combining with SORT gives a duplicate-free list in order." },
      { t: "Only one-offs", f: "=UNIQUE(B2:B200, FALSE, TRUE)", r: "rare values", n: "Returns only the values that occur exactly once — useful for spotting anomalies." }
    ],
    tips: [
      "For a dropdown, use UNIQUE + SORT and point to the result as the validation source (if your version allows it).",
      "UNIQUE does not count frequencies — for that use COUNTIF or a PivotTable.",
      "Remember to leave room for the result."
    ],
    watch: [
      "The result is not sorted automatically.",
      "Text values that differ by a space or letter case are treated as different.",
      "Older versions of Excel do not support this function."
    ],
    related: ["SORTUJ", "FILTRUJ", "ILE.JEŻELI"],
    tags: ["unique", "lists", "duplicates"]
  },
  {
    name: "SEKWENCJA",
    en: "SEQUENCE",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Generates a series of numbers — rows, columns or a grid.",
    about: [
      "SEQUENCE creates an array of numbers: 1, 2, 3… or 10, 20, 30… You can set the number of rows, columns, starting value and step.",
      "It is a helper function for building calendars, numbering, grids and tests. Combined with DATE and WEEKDAY it can build an entire monthly calendar."
    ],
    syntax: "SEQUENCE(rows, [columns], [start], [step])",
    args: [
      { n: "rows", d: "How many rows to generate.", req: true },
      { n: "columns", d: "How many columns. Defaults to 1.", req: false },
      { n: "start", d: "The first value. Defaults to 1.", req: false },
      { n: "step", d: "The increment. Defaults to 1.", req: false }
    ],
    returns: "An array of numbers.",
    examples: [
      { t: "1 to 10", f: "=SEQUENCE(10)", r: "1…10", n: "A vertical list of ten numbers." },
      { t: "Even numbers up to 20", f: "=SEQUENCE(10, 1, 2, 2)", r: "2, 4, 6…20", n: "Start at 2, step 2." },
      { t: "A 3×3 grid", f: "=SEQUENCE(3, 3)", r: "1 2 3 / 4 5 6 / 7 8 9", n: "Fills the rows with successive numbers." },
      { t: "Calendar", f: "=DATE(2026,12,1)+SEQUENCE(31)-1", r: "December dates", n: "A single formula generates all the days of the month." }
    ],
    tips: [
      "SEQUENCE works great with INDEX: =INDEX(list, SEQUENCE(5)) returns the first five items.",
      "To number filtered results, use SEQUENCE(ROWS(result)).",
      "The step can be fractional or negative."
    ],
    watch: [
      "Too large a sequence can flood the sheet — watch the size.",
      "The number of rows must be positive.",
      "The result is an array; do not overwrite the spill range."
    ],
    related: ["FILTRUJ", "SORTUJ", "DATA"],
    tags: ["series", "calendar", "arrays"]
  },
  {
    name: "LET",
    en: "LET",
    cat: "arrays",
    level: 3,
    since: "Excel 365 / 2021",
    tagline: "Gives names to parts of a formula so you do not repeat calculations.",
    about: [
      "LET lets you define variables inside a formula. Instead of writing the same reference five times, you name it once and use it afterwards. The formula becomes shorter, faster and easier to read.",
      "It is like notes in the margin: “let price mean B2 and VAT mean 23%”. Then you calculate from those names. The scope of the names is local — it does not clash with names in the workbook."
    ],
    syntax: "LET(name1, value1, [name2, value2], …, calculation)",
    args: [
      { n: "name1", d: "Any variable name (no spaces).", req: true },
      { n: "value1", d: "The value or formula assigned to the name.", req: true },
      { n: "name2…", d: "Additional name–value pairs.", req: false },
      { n: "calculation", d: "The last argument — the result of the whole formula.", req: true }
    ],
    returns: "The result of the calculation.",
    examples: [
      { t: "Price with VAT", f: "=LET(price, B2, rate, 0.23, price*(1+rate))", r: "24.60", n: "Two names and a result. More readable than B2*(1+0.23)." },
      { t: "No more repetition", f: "=LET(data, FILTER(A2:D200, B2:B200=\"North\"), total, SUM(INDEX(data, 0, 4)), IF(total>0, total, \"none\"))", r: "PLN 18,940.00", n: "You filter once and then use the result twice." },
      { t: "A readable threshold", f: "=LET(amount, D2, limit, 1000, IF(amount>=limit, \"large\", \"small\"))", r: "large", n: "The names describe meaning, not cell addresses." }
    ],
    tips: [
      "Name variables with nouns: price, limit, start_date — not a, b, x.",
      "LET cannot refer to a name defined later.",
      "Combined with LAMBDA it builds readable custom functions."
    ],
    watch: [
      "It requires Excel 365/2021 — in older versions the formula will not work.",
      "Names cannot contain spaces or start with a digit.",
      "Do not overuse LET to hide complexity — sometimes a helper column is better."
    ],
    related: ["LAMBDA", "FILTRUJ", "X.WYSZUKAJ"],
    tags: ["readability", "variables", "performance"]
  },
  {
    name: "LAMBDA",
    en: "LAMBDA",
    cat: "arrays",
    level: 3,
    since: "Excel 365",
    tagline: "Creates your own function without VBA.",
    about: [
      "LAMBDA lets you define a function with parameters and save it in the Name Manager. Afterwards you use it like a built-in one: =MY_TAX(A2) instead of repeating a long formula.",
      "It is a big step towards “programming” in Excel without macros. A function can take many arguments and, in newer versions, even call itself (recursion).",
      "Without saving it under a name, LAMBDA is just an anonymous function — you call it immediately in parentheses."
    ],
    syntax: "LAMBDA(parameter1, [parameter2], …, calculation)",
    args: [
      { n: "parameter1", d: "The name of the first argument.", req: true },
      { n: "parameter2…", d: "Additional parameters (up to 253).", req: false },
      { n: "calculation", d: "A formula returning the result, using the parameters.", req: true }
    ],
    returns: "A function that can be called or saved as a name.",
    examples: [
      { t: "Anonymous call", f: "=LAMBDA(x, x*2)(5)", r: "10", n: "You define a function and call it right away. The result is 10." },
      { t: "Saved under a name", f: "=LAMBDA(price, vat, price*(1+vat))", r: "function GROSS_PRICE", n: "In the Name Manager (Ctrl+F3) create the name GROSS_PRICE and paste this formula. Then use =GROSS_PRICE(A2, 0.23)." },
      { t: "A custom trim", f: "=LAMBDA(t, TRIM(SUBSTITUTE(t, CHAR(160), \" \")))", r: "function CLEAN_TEXT", n: "The function cleans ordinary and non-breaking spaces." }
    ],
    tips: [
      "Save functions under names with a prefix, e.g. my_ — they are easier to find.",
      "Document the parameters in a comment or a separate sheet — LAMBDA has no hints.",
      "Test on small data; an error in LAMBDA is harder to locate."
    ],
    watch: [
      "A LAMBDA not saved under a name cannot be used elsewhere.",
      "Recursion requires a stop condition, otherwise Excel will loop forever.",
      "Not all context functions (e.g. sheet references) work in LAMBDA as you would expect."
    ],
    related: ["LET", "FILTRUJ", "SEKWENCJA"],
    tags: ["custom functions", "no VBA", "advanced"]
  }
]);
