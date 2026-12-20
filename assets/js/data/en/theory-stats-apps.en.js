/* ARKUSZ — English translation: theory-stats-apps.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enTracks = (ARKUSZ.enTracks || []).concat([
  {
    id: "statystyka",
    num: "05",
    title: "Statistics in Excel",
    subtitle: "From describing data to drawing conclusions",
    accent: "violet",
    level: "Intermediate",
    minutes: 58,
    summary: "Descriptive measures, distributions, correlation and regression, plus the basics of inference. Four chapters that help you read data without magic spells.",
    chapters: [
      {
        id: "opisowa",
        title: "Descriptive statistics",
        minutes: 14,
        lead: "Before you start testing hypotheses, describe the data. The mean, the median, the spread and the shape of the distribution tell you what you are really working with.",
        blocks: [
          { t: "p", text: "Descriptive statistics answers the question “what do these data look like?”. It does not draw conclusions about a population, it only organises the observations. It is the foundation of every analysis — without it you can easily compare apples with oranges." },
          { t: "table",
            head: ["Measure", "Excel function", "When to use"],
            rows: [
              ["Mean", "AVERAGE", "symmetric data, no extremes"],
              ["Median", "MEDIAN", "skewed data, with outliers"],
              ["Mode", "MODE", "the most frequent category or value"],
              ["Standard deviation", "STDEV.S", "spread around the mean"],
              ["Variance", "VAR.S", "calculations, tests, regression"],
              ["Quartiles", "QUARTILE", "the middle half, outliers"],
              ["Minimum / maximum", "MIN / MAX", "range and extreme values"]
            ]
          },
          { t: "h", text: "The mean is not always the “typical” value" },
          { t: "p", text: "The mean is sensitive to outliers. If nine people earn 5,000 PLN and one earns 50,000 PLN, the mean is 9,500 PLN and describes nobody. The median in the same group is 5,000 PLN — and that is what shows the “typical” salary better." },
          { t: "formula", code: "=MEDIAN(B2:B120)", caption: "Use the middle value when the distribution is skewed or the data contain extremes." },
          { t: "formula", code: "=STDEV.S(B2:B120)/AVERAGE(B2:B120)", caption: "Coefficient of variation: lets you compare the spread of datasets measured on different scales." },
          { t: "h", text: "Spread tells the other half of the story" },
          { t: "p", text: "Two teams can have identical average sales, but one is stable while the other jumps between records and zero. Standard deviation, range and quartiles show exactly that second part." },
          { t: "formula", code: "=QUARTILE(B2:B120, 3)-QUARTILE(B2:B120, 1)", caption: "Interquartile range (IQR) — the width of the middle half of the data. Resistant to extremes." },
          { t: "tip", title: "Compare, don't choose", text: "The mean and the median together say more than either one alone. A large gap between them is a signal of skewness or outliers." },
          { t: "warn", title: "Zeros and gaps", text: "A zero is sometimes a real value (no sales) and sometimes a fake missing value. Before you compute an average, decide what zero means in your table. Otherwise the result will be precise and wrong." },
          { t: "info", title: "Chart before number", text: "A histogram or a box plot can show things a table hides: two groups, a tail, a gap. Before you trust a single number, look at the shape." }
        ],
        keys: [
          "The mean and the median describe different things — use both.",
          "Standard deviation measures spread in the units of the data.",
          "IQR is resistant to outliers.",
          "Zeros and gaps need a decision, not automatic skipping.",
          "Always look at the distribution, not just one measure."
        ]
      },
      {
        id: "rozklady",
        title: "Distributions and variability",
        minutes: 15,
        lead: "The normal distribution is a convenient model, not a law of nature. It is worth knowing when it fits and when it tells a fairy tale.",
        blocks: [
          { t: "p", text: "In a normal distribution most observations cluster around the mean, and the further away you go, the fewer results there are. The bell shape lets you estimate what share of the data lies within a given interval." },
          { t: "h", text: "The 68–95–99.7 rule" },
          { t: "list", items: [
            "About 68% of observations lie within ±1 standard deviation of the mean.",
            "About 95% within ±2 standard deviations.",
            "About 99.7% within ±3 standard deviations."
          ] },
          { t: "p", text: "This approximation works well for many measurements, but not for incomes, flat prices, waiting times and other long-tailed phenomena. There the distribution is skewed and the 68–95–99.7 rule can mislead you badly." },
          { t: "formula", code: "=NORM.DIST(120, 100, 15, TRUE)", caption: "The probability that an observation is less than or equal to 120, with a mean of 100 and an SD of 15. The result is about 0.91." },
          { t: "formula", code: "=(120-100)/15", caption: "The result is 1.33. That is a z-score: how many standard deviations separate the value from the mean." },
          { t: "h", text: "Sample versus population" },
          { t: "p", text: "The population is everyone the study concerns. The sample is the part you have. With a small sample the mean is less precise — and that uncertainty is exactly what the standard error and the confidence interval describe." },
          { t: "table",
            head: ["Concept", "What it says", "Excel"],
            rows: [
              ["Standard deviation", "spread of observations", "STDEV.S"],
              ["Standard error", "precision of the mean", "SD / SQRT(n)"],
              ["Confidence interval", "range of likely means", "CONFIDENCE.NORM"],
              ["Z-score", "position in the distribution", "(x − mean) / SD"]
            ]
          },
          { t: "formula", code: "=CONFIDENCE.NORM(0.05, STDEV.S(B2:B101), COUNT(B2:B101))", caption: "Half the width of the 95% confidence interval for the mean. Add it to and subtract it from the mean to get the bounds." },
          { t: "warn", title: "The normal distribution is an assumption", text: "Do not assume normality automatically. Check the histogram, the skewness and the outliers. With small samples the normal interval is often too narrow — the t distribution is better." },
          { t: "tip", title: "Z-scores for comparisons", text: "A z-score lets you compare results on different scales. A customer waiting 14 minutes in a process with a mean of 10 and an SD of 2 has a z-score of 2 — worse than 97% of typical cases." },
          { t: "info", title: "Don't confuse SD with SE", text: "Standard deviation describes the spread of individual observations. Standard error describes the uncertainty of the mean. The larger the sample, the smaller the SE, but the SD does not change." }
        ],
        keys: [
          "The 68–95–99.7 rule applies to the normal distribution, not to every dataset.",
          "A z-score says how many standard deviations separate a value from the mean.",
          "A confidence interval shows the uncertainty of an estimate.",
          "SD describes observations, SE describes the mean.",
          "Check the shape of the distribution before you use a normal model."
        ]
      },
      {
        id: "korelacja",
        title: "Correlation and regression",
        minutes: 15,
        lead: "Correlation says that two things move together. Regression tries to describe how one depends on the other. Neither of them proves cause.",
        blocks: [
          { t: "p", text: "The Pearson correlation coefficient takes values from -1 to 1. The sign shows the direction, the absolute value shows the strength of the linear relationship. Zero means no linear relationship — but not no relationship at all." },
          { t: "table",
            head: ["Value of r", "Interpretation", "Careful"],
            rows: [
              ["0.0–0.2", "very weak or none", "a non-linear relationship may exist"],
              ["0.2–0.4", "weak", "context matters"],
              ["0.4–0.6", "moderate", "check the scatter plot"],
              ["0.6–0.8", "strong", "watch out for outliers"],
              ["0.8–1.0", "very strong", "it may be artificial or tautological"]
            ]
          },
          { t: "h", text: "Scatter plot first" },
          { t: "p", text: "A single outlier can create a correlation where there is none. That is why you always start with a scatter plot. Only then compute r. The chart will also show whether the relationship is linear or curved." },
          { t: "formula", code: "=CORREL(B2:B60, C2:C60)", caption: "The correlation between two columns. A result of 0.78 means a strong positive linear relationship." },
          { t: "h", text: "Regression: the line that minimises errors" },
          { t: "p", text: "Linear regression looks for the line y = a·x + b that passes through the points best. The slope a says how much y changes when x grows by one unit. R² says what share of the variation in y the model explains." },
          { t: "formula", code: "=SLOPE(C2:C60, B2:B60)", caption: "Slope: the increase in sales per unit of advertising budget." },
          { t: "formula", code: "=INDEX(LINEST(C2:C60, B2:B60,,TRUE), 3, 1)", caption: "The R² coefficient. 0.61 means the model explains 61% of the variation — the rest comes from other factors." },
          { t: "warn", title: "Correlation is not causation", text: "Ice cream sales and drownings rise at the same time because both depend on the weather. If two variables are correlated, there are at least four explanations: A causes B, B causes A, a third variable causes both, or it is a coincidence." },
          { t: "tip", title: "Residuals tell a story", text: "After fitting the line, check whether the residuals (the differences between the data and the model) form a pattern. If they do, the relationship is probably not linear." },
          { t: "info", title: "Don't extrapolate far", text: "A line fitted to budgets of 0–10 thousand PLN need not work at 100 thousand PLN. A model is only valid within the range of the data it was built on." }
        ],
        keys: [
          "Correlation measures a linear relationship, not causation.",
          "Always look at the scatter plot before you interpret r.",
          "The slope says how fast y changes as x changes.",
          "R² shows the share of explained variation, not the quality of a decision.",
          "Don't extrapolate a model beyond the range of the data."
        ]
      },
      {
        id: "wnioskowanie",
        title: "Inference and pitfalls",
        minutes: 14,
        lead: "Statistical inference is the art of talking about the whole based on a part — with an honest account of uncertainty.",
        blocks: [
          { t: "p", text: "You have a sample and want to draw a conclusion about the population. A statistical test helps you judge whether the observed effect is bigger than random noise. It is not proof, only an argument with a probability attached." },
          { t: "h", text: "Hypothesis and p-value" },
          { t: "p", text: "The null hypothesis usually says “there is no difference”. The test computes a p-value: the probability of getting such a result (or a more extreme one) if the null hypothesis were true. A small p-value is a signal that the data are unlikely under the assumption of “no effect”." },
          { t: "p", text: "You set the alpha threshold (often 0.05) before the study. If p < alpha, you reject the null hypothesis. That is all. A p-value is not the probability that the hypothesis is true, nor a measure of effect size." },
          { t: "table",
            head: ["Question", "Test", "When"],
            rows: [
              ["Do two means differ?", "t-test", "two groups, continuous variable"],
              ["Do three or more means differ?", "ANOVA", "more groups"],
              ["Are two variables dependent?", "chi-square", "categorical data"],
              ["What is the strength and direction of the relationship?", "correlation / regression", "continuous variables"],
              ["What is the interval for the mean?", "confidence interval", "estimation"]
            ]
          },
          { t: "formula", code: "=T.TEST(B2:B31, C2:C31, 2, 3)", caption: "A t-test for two samples. The last argument sets the type of test. The result is a p-value — interpret it together with the effect size." },
          { t: "formula", code: "=CONFIDENCE.NORM(0.05, STDEV.S(B2:B101), COUNT(B2:B101))", caption: "Half the width of the confidence interval. An interval says more than a bare “significant / not significant”." },
          { t: "h", text: "The pitfalls that cost the most" },
          { t: "list", items: [
            "p-hacking: testing many hypotheses and reporting only the significant one.",
            "No correction for multiple comparisons — with 20 tests, one “significant” result may be chance.",
            "Confusing statistical significance with practical significance — a small effect in a large sample can be significant but irrelevant to the business.",
            "Sample selection: studying only those who responded can give a false picture.",
            "Simpson's paradox: a relationship in the whole can reverse once you split it into groups.",
            "Causality from observation: without an experiment or a good quasi-experimental design, conclusions are limited."
          ] },
          { t: "warn", title: "The p-value is not what you think", text: "p = 0.03 does not mean “a 3% chance that the hypothesis is true”. It means: “if there were no effect, a result like this would happen in 3% of cases”. A subtle but crucial difference." },
          { t: "tip", title: "Report the effect and the uncertainty", text: "Instead of “significant”, write: “mean higher by 4.2 points (95% CI: 1.1–7.3)”. The reader can then judge whether that is a lot. In Excel use means, SD, n and a confidence interval." },
          { t: "info", title: "Analysis ToolPak", text: "The built-in add-in gives quick access to t-tests, ANOVA, correlation and regression. Turn it on in File → Options → Add-ins → Analysis ToolPak. You still have to understand what you are computing." }
        ],
        keys: [
          "A p-value measures how inconsistent the data are with the null hypothesis, not whether the hypothesis is true.",
          "Statistical significance ≠ business significance.",
          "Report the effect size and the confidence interval.",
          "Many tests require a correction or extra caution.",
          "Observation does not prove causation without a suitable design."
        ]
      }
    ]
  },
  {
    id: "aplikacje",
    num: "06",
    title: "Excel applications",
    subtitle: "Designing the interface, controls and protection",
    accent: "rust",
    level: "Intermediate",
    minutes: 52,
    summary: "How to turn a sheet into a tool that someone else can use without instructions: layout, validation, conditional formatting and security.",
    chapters: [
      {
        id: "interfejs",
        title: "Interface design",
        minutes: 13,
        lead: "A good Excel application looks like a tool, not like a spreadsheet. The user sees fields to fill in and a result, not a thousand formulas in the background.",
        blocks: [
          { t: "p", text: "The most important design decision is the separation of layers. Input data, calculation logic and presentation should be split — ideally onto separate sheets. That way a change to a formula does not break the view, and the user does not overwrite data by mistake." },
          { t: "table",
            head: ["Layer", "What it contains", "Who sees it"],
            rows: [
              ["Input", "form, lists, parameters", "the user"],
              ["Logic", "formulas, helper tables, mappings", "the author only"],
              ["Output", "report, dashboard, summary", "the recipient"],
              ["Data", "raw table, history", "author / administrator"]
            ]
          },
          { t: "h", text: "A layout that guides the eye" },
          { t: "list", items: [
            "Top left corner: the title and a short instruction.",
            "Input fields grouped into logical sections.",
            "The result next to or below the form, without scrolling.",
            "Colour only as meaning: green = fine, red = attention.",
            "One navigation path: buttons or hyperlinks to the sheets."
          ] },
          { t: "p", text: "The user should not have to wonder what to type. Labels, examples and validation messages do more than an instruction at the end of the file. If a field needs a date, show the format. If the list is limited, use a drop-down." },
          { t: "steps", items: [
            "Sketch on paper what the user has to do in three steps.",
            "Decide which cells are input and which are calculated.",
            "Build a simple form on a separate “Start” sheet.",
            "Add validation and error messages.",
            "Hide the technical sheets and lock the calculated cells.",
            "Test it on someone who does not know the file: can they manage without asking?"
          ] },
          { t: "warn", title: "Merged cells and hidden columns", text: "Merging breaks navigation and copying. Hidden columns with logic are hard to maintain — it is better to move the logic to a separate sheet and protect it. Aesthetics must not cost functionality." },
          { t: "tip", title: "The one-screen rule", text: "The form and the result should fit on one screen or one A4 page. If you have to scroll back and forth, the interface is too big." },
          { t: "info", title: "Navigation", text: "Hyperlinks to sheets and a “Back” button work without VBA. Just use Insert → Hyperlink → Place in This Document. It is simpler and safer than macros." }
        ],
        keys: [
          "Split input, logic and output into separate layers.",
          "The form should fit on one screen.",
          "Labels and validation replace the instruction.",
          "Colour is for meaning, not decoration.",
          "Test the interface on someone outside the project."
        ]
      },
      {
        id: "formanty",
        title: "Controls and validation",
        minutes: 13,
        lead: "Data validation is the invisible guard of a form. Instead of fixing errors after the fact, you stop them from appearing at all.",
        blocks: [
          { t: "p", text: "Data validation (Data → Data Validation) limits what can be entered into a cell. It can enforce a list, a numeric range, a date, a text length or a custom formula. On top of that come input messages and error alerts." },
          { t: "table",
            head: ["Control", "What for", "Note"],
            rows: [
              ["Drop-down list", "choosing from a closed set", "source in one range or name"],
              ["Numeric range", "amounts, age, scores", "remember the boundary values"],
              ["Date", "deadlines, periods", "Excel may accept text if you don't block it"],
              ["Custom formula", "logic that depends on other cells", "the formula must return TRUE/FALSE"],
              ["Check box", "yes/no, on/off", "an ActiveX control or a TRUE/FALSE cell"],
              ["Option button", "one of several variants", "requires grouping"],
              ["Slicer", "dashboard filter", "works with pivot tables"],
              ["Spin button", "adjusting a parameter", "convenient, but needs a control"]
            ]
          },
          { t: "h", text: "A drop-down list step by step" },
          { t: "steps", items: [
            "Prepare the list of values in one column, with no blank rows.",
            "Select the form cell and go to Data → Data Validation.",
            "Choose “List” and point to the source range or type the values separated by commas.",
            "Turn on the input message: “Choose a region from the list”.",
            "Turn on the error alert and describe what is wrong.",
            "Check that the list grows when you add values (a table or a dynamic name)."
          ] },
          { t: "formula", code: "=FILTER($A$2:$A$200, $B$2:$B$200=$F$2)", caption: "A dynamic dependent list: first you pick a region in F2, and the list shows only the matching values. In new Excel you can point to that result as the validation source." },
          { t: "formula", code: "=INDIRECT(\"List_\"&$F$2)", caption: "The classic dependent list built on range names. It also works in older versions, but it is volatile and less robust." },
          { t: "warn", title: "Validation does not stop pasting", text: "If the user pastes data from another file, validation may be skipped. For critical fields add an extra formula check and a visible status. Validation is a hint, not a fortress." },
          { t: "tip", title: "Don't shout", text: "An error alert should say what to do, not just “invalid value”. “Choose a region from the list N/E/S/W” is better than “Validation error”." },
          { t: "info", title: "Controls and new Excel", text: "ActiveX controls can be problematic when distributing files and on the Mac. If a drop-down list and TRUE/FALSE in a cell are enough, choose the simpler solution. Slicers are safer than ActiveX buttons." }
        ],
        keys: [
          "Validation prevents errors instead of fixing them.",
          "Drop-down lists are best connected to a table or a name.",
          "Dynamic dependent lists are built with FILTER or with names + INDIRECT.",
          "Validation does not stop pasted data.",
          "Messages should say how to fix the value."
        ]
      },
      {
        id: "formatowanie-warunkowe",
        title: "Conditional formatting",
        minutes: 13,
        lead: "Conditional formatting turns data into signals. Good rules highlight what needs attention — bad ones paint the sheet in rainbow colours.",
        blocks: [
          { t: "p", text: "Conditional formatting is a rule: if the condition is true, change how the cell looks. A rule can check a value, text, a date, duplicates, the average or any formula. The key point is that it does not change the data — only how it is presented." },
          { t: "table",
            head: ["Rule", "When", "Example"],
            rows: [
              ["Greater/less than", "numeric thresholds", "sales below target"],
              ["Text contains", "statuses, categories", "status = “cancelled”"],
              ["Date", "deadlines", "a date before today"],
              ["Duplicates", "quality control", "a repeated identifier"],
              ["Data bars", "quick comparison", "bar length = value"],
              ["Colour scales", "heat map", "sales by region"],
              ["Icon sets", "statuses", "up/down arrows"],
              ["Formula", "any logic", "even row, deadline, multiple conditions"]
            ]
          },
          { t: "h", text: "A formula in conditional formatting" },
          { t: "p", text: "The real power lies in formula-based rules. You write the condition the way you would in IF, but without IF — the rule evaluates TRUE/FALSE on its own. Relative references behave differently than in an ordinary cell: the rule is evaluated for the top left corner of the range and then shifted." },
          { t: "formula", code: "=MOD(ROW(), 2)=0", caption: "Zebra stripes: highlights the even rows of the selected range. ROW() with no argument refers to the current row." },
          { t: "formula", code: "=AND($D2<>\"\", $D2<TODAY())", caption: "Highlights overdue rows, but only those that have a date. The $D2 lock is crucial — the column must stay fixed, the row must change." },
          { t: "formula", code: "=$D2=MAX($D$2:$D$200)", caption: "Highlights the best result in the column. A range with locks, a relative cell being compared." },
          { t: "h", text: "Order and performance" },
          { t: "p", text: "Rules are checked one after another. You can turn on “Stop If True” so that later rules do not overwrite the result. That matters when one rule should take precedence over another." },
          { t: "warn", title: "Don't encode meaning in colour alone", text: "People with colour vision deficiency may not tell red from green. Add an icon, a status text or bold. Colour should support information, not replace it." },
          { t: "tip", title: "Limit the range", text: "Conditional formatting on entire columns (A:A) can slow a sheet down. Apply it to the data range or the table. If the rule is complicated, use a helper column with TRUE/FALSE." },
          { t: "info", title: "Formatting is not validation", text: "Colour does not block an entry. If you want to enforce correctness, use data validation. Formatting is meant to draw attention, not to protect." }
        ],
        keys: [
          "Conditional formatting changes the look, not the value.",
          "Formula-based rules are the most flexible.",
          "In rule formulas, lock the column and leave the row relative.",
          "Rule order and “Stop If True” matter.",
          "Don't rely on colour alone — add a second signal."
        ]
      },
      {
        id: "ochrona",
        title: "Protection and distribution",
        minutes: 13,
        lead: "An Excel application lives longer than a single report. Protection, documentation and versioning decide whether it survives contact with users.",
        blocks: [
          { t: "p", text: "Sheet protection is not cryptographic security — it is a barrier against accidental editing. A sheet password can be bypassed, so don't treat it like a safe. For confidential data, use file encryption." },
          { t: "table",
            head: ["Mechanism", "What it does", "When"],
            rows: [
              ["Sheet protection", "blocks editing of the selected cells", "forms, reports"],
              ["Workbook protection", "blocks adding/removing sheets", "templates"],
              ["Cell locking", "defines what can be edited", "before turning on protection"],
              ["Hiding formulas", "the formula is invisible in the bar", "technical logic"],
              ["File encryption", "requires a password to open", "sensitive data"],
              ["Mark as Final", "read-only", "a version for publishing"]
            ]
          },
          { t: "h", text: "Order matters" },
          { t: "steps", items: [
            "Unlock the cells the user is meant to fill in (Ctrl+1 → Protection → clear “Locked”).",
            "Lock the calculated and technical cells.",
            "Turn on sheet protection and set the allowed operations (e.g. selecting, sorting).",
            "Check that the form still works — protection can block pivot tables and filters.",
            "Set the print area and check the preview.",
            "Save the “for distribution” version as a copy and keep the working file for yourself."
          ] },
          { t: "warn", title: "A password is not encryption", text: "Sheet protection with a password does not protect the data from someone who really wants to see it. If the file holds personal or financial data, use encryption (File → Info → Protect Workbook → Encrypt with Password) and limit access to the file." },
          { t: "tip", title: "Documentation inside the file", text: "Add an “Info” sheet: version, author, date, data source, a description of the logic, a change log. It is boring, but it saves you when you hand the file over or come back to it six months later." },
          { t: "info", title: "Distribution", text: "Send the file with a name that contains the version and the date, e.g. sales_report_2026-12-14_v3.xlsx. Keep a copy in the cloud with version history. Excel has version history, but only for files saved in OneDrive/SharePoint." }
        ],
        keys: [
          "Sheet protection protects against mistakes, not against an attack.",
          "Unlock the input fields first, then turn on protection.",
          "Sensitive data needs file encryption, not just a sheet password.",
          "Document the version, the source and the logic on an “Info” sheet.",
          "Distribute a copy with a date and a version number."
        ]
      }
    ]
  },
  {
    id: "warsztat",
    num: "07",
    title: "Workshop and aesthetics",
    subtitle: "Typography, colour and keyboard",
    accent: "olive",
    level: "For everyone",
    minutes: 26,
    summary: "Two chapters about what makes a sheet look professional and what makes working in it faster: typography, colour, the grid and shortcuts.",
    chapters: [
      {
        id: "typografia",
        title: "Typography and colour",
        minutes: 13,
        lead: "A professional sheet does not need many colours or decorative fonts. It needs hierarchy, contrast and consistency.",
        blocks: [
          { t: "p", text: "The most common aesthetic mistake is trying to fit everything in: five colours, three fonts, borders around every cell and bold everywhere. The eye does not know where to look. Good typography starts with a decision about what matters most." },
          { t: "table",
            head: ["Level", "Size", "Use"],
            rows: [
              ["Report title", "18–24 pt", "the sheet header, one per page"],
              ["Section", "12–14 pt", "splitting into blocks"],
              ["Body", "10–11 pt", "data and descriptions"],
              ["Footnote", "8–9 pt", "source, date, caveats"]
            ]
          },
          { t: "h", text: "Font" },
          { t: "p", text: "Pick one family and stick to it. Fonts with tabular figures work well for numbers, e.g. Arial, Calibri, Segoe UI. You may use a second one for titles, but no more. Consistency looks better than experimentation." },
          { t: "h", text: "Numbers have a format" },
          { t: "list", items: [
            "Currency: 1,234.50 PLN — with a thousands separator and two decimal places.",
            "Percentage: 12.5% — one decimal place, if you don't need more.",
            "Date: 12/14/2026 or 2026-12-14 — consistently throughout the report.",
            "Negative numbers: a minus or parentheses, but not both at once.",
            "Empty values: “—” instead of zero if zero means “no data”."
          ] },
          { t: "formula", code: "=TEXT(D2, \"#,##0.00 PLN\")", caption: "Formatting inside a formula is useful in messages and labels. In an ordinary cell it is better to use Ctrl+1." },
          { t: "h", text: "A palette that doesn't shout" },
          { t: "p", text: "Three groups are enough: neutrals (background, text, grid), one accent (e.g. green) and semantic colours (red = attention, yellow = warning). The rest is shades of grey. Colour should lead the eye to the most important element, not fill every cell." },
          { t: "warn", title: "Too much formatting", text: "Bold, colour, border and fill all at once in every cell gives a Christmas tree effect. Choose one way to mark a header and one way to mark a result. The rest should be quiet." },
          { t: "tip", title: "Contrast", text: "Text on a coloured background needs enough contrast. Light grey text on white looks elegant on a slide, but in a sheet it can be unreadable. Check it on a printout and on a phone." },
          { t: "info", title: "The grid", text: "If you want a clean look, turn off gridlines (View → Gridlines) and add borders only where they really organise things: under a header, around a section. Fewer lines = more calm." }
        ],
        keys: [
          "One font, one palette, a clear hierarchy.",
          "A bigger title, 10–11 pt body, smaller footnotes.",
          "Format numbers consistently: currency, percentage, date.",
          "Accent colour only for the most important element.",
          "Turn off the grid and use borders sparingly."
        ]
      },
      {
        id: "skroty",
        title: "Keyboard and workshop",
        minutes: 13,
        lead: "Speed in Excel does not come from talent, only from the keyboard. A few shortcuts can cut your work in half.",
        blocks: [
          { t: "p", text: "The mouse is great for selecting, but the keyboard is for repetitive operations. If you do something more than twice, there is probably a shortcut for it. Don't learn them all at once — pick five and use them for a week." },
          { t: "table",
            head: ["Shortcut", "Action", "When"],
            rows: [
              ["Ctrl+Arrow", "jump to the edge of the data", "navigating a large table"],
              ["Ctrl+Shift+Arrow", "select up to the edge", "ranges without the mouse"],
              ["Ctrl+Space", "select the whole column", "operations on a column"],
              ["Shift+Space", "select the whole row", "operations on a row"],
              ["Ctrl+T", "create a table", "turning a range into a table"],
              ["Ctrl+1", "format cells", "any format change"],
              ["Alt+=", "AutoSum", "a quick total"],
              ["F4", "repeat / toggle $", "copying and locks"],
              ["F2", "edit a cell", "fixing a formula"],
              ["Ctrl+Enter", "fill the whole selection", "filling many cells"],
              ["Ctrl+;", "insert today's date", "a fixed date"],
              ["Ctrl+Shift+;", "insert the current time", "a timestamp"],
              ["Ctrl+Shift+L", "toggle the filter", "quick filtering"],
              ["Ctrl+PageUp/PageDown", "switch sheets", "navigating a workbook"],
              ["Ctrl+F3", "Name Manager", "names and LAMBDA"],
              ["Ctrl+`", "show formulas", "auditing a sheet"]
            ]
          },
          { t: "h", text: "Navigation without the mouse" },
          { t: "p", text: "Ctrl+Arrow moves to the last non-empty cell in that direction. Ctrl+Shift+Arrow selects everything along the way. That is the fastest way to work with tables that have thousands of rows. If the jump stops halfway, you have an empty cell or a gap in the data." },
          { t: "h", text: "A workshop, not just shortcuts" },
          { t: "list", items: [
            "Add the most frequent commands to the Quick Access Toolbar (Alt+1, Alt+2…).",
            "Turn on AutoSave and version history if you work in the cloud.",
            "Keep templates in one folder and start from a copy, not from scratch.",
            "Save files with a date and a version, e.g. model_2026-12-14_v2.xlsx.",
            "Once a week, delete unused sheets and names — tidiness is performance too."
          ] },
          { t: "warn", title: "Don't learn everything at once", text: "A list of shortcuts looks impressive, but memory works through repetition. Pick five that match your daily work and only add more once you have mastered them." },
          { t: "tip", title: "Alt leads to the ribbon", text: "Press Alt and look at the letters on the ribbon. You can reach almost any command without the mouse, e.g. Alt → H → V → S for Paste Special. It is a rescue when the mouse refuses to cooperate." },
          { t: "info", title: "Your own rhythm", text: "The best set of shortcuts is the one you actually use. There is no point learning macros if you don't need automation. Remove friction first, automate later." }
        ],
        keys: [
          "Ctrl+Arrow and Ctrl+Shift+Arrow are the basis of navigation.",
          "F4 toggles locks and repeats the last action.",
          "Ctrl+1 is the most important formatting shortcut.",
          "Learn five shortcuts at a time, not fifty.",
          "Tidiness in files and names is part of performance."
        ]
      }
    ]
  }
]);
