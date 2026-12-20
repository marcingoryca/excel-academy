/* ARKUSZ — English translation: theory-craft.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enTracks = (ARKUSZ.enTracks || []).concat([
  ...(function () {
    const p = (text) => ({ t: "p", text });
    const h = (text) => ({ t: "h", text });
    const list = (...items) => ({ t: "list", items });
    const steps = (...items) => ({ t: "steps", items });
    const tip = (title, text) => ({ t: "tip", title, text });
    const warn = (title, text) => ({ t: "warn", title, text });
    const info = (title, text) => ({ t: "info", title, text });
    const formula = (code, caption) => ({ t: "formula", code, caption });
    const table = (head, rows) => ({ t: "table", head, rows });
    const compare = (left, right) => ({ t: "compare", left, right });
    const cards = (...items) => ({ t: "cards", items });

    const track3 = {
      id: "formuly",
      num: "03",
      title: "Advanced formulas",
      subtitle: "Thinking in formulas, arrays, LET and performance",
      accent: "amber",
      level: "Intermediate",
      minutes: 52,
      summary: "How to break problems down, use dynamic arrays, name steps in LET and write formulas that don't slow your workbook to a crawl.",
      chapters: [
        {
          id: "myslenie",
          title: "Thinking in formulas",
          minutes: 12,
          lead: "A good formula does not start with an = sign. It starts with a question: what exactly should appear in the cell, and what does that depend on?",
          blocks: [
            p("Most hard formulas are born from trying to write everything at once. Yet every problem can be broken into three parts: input, transformation and result. A programmer does the same before writing a function."),
            steps(
              "Write in plain English what the cell should return. E.g. \"status: priority if the amount is ≥ 1000 and the region is North, otherwise standard\".",
              "List the inputs: amount, region, threshold.",
              "Build the smallest piece that works: first the condition, then the result.",
              "Check edge cases: an empty cell, zero, text, no match.",
              "Only at the end polish the formula and add error handling."
            ),
            h("Small steps beat one big formula"),
            p("One long formula looks impressive, but it is hard to fix. A helper column or LET lets you name the stages and see where things go off track. In reports, readability wins over elegance more often than not."),
            compare(
              {
                title: "Mega formula",
                items: [
                  "Everything on one line",
                  "Hard to tell which condition is failing",
                  "Every change requires analysing the whole thing",
                  "Copying and testing is risky"
                ]
              },
              {
                title: "Named steps",
                items: [
                  "LET or helper columns",
                  "Each stage can be checked on its own",
                  "Change the threshold in one place",
                  "The formula reads like a description of a process"
                ]
              }
            ),
            h("Example: order status"),
            p("Suppose we want to mark an order as \"priority\" when the amount exceeds PLN 1,000 and the region is North. Otherwise, \"standard\". First the condition, then the decision."),
            formula("=IF(AND(D2>=1000, B2=\"North\"), \"priority\", \"standard\")", "Two conditions joined with AND, one decision. Readable and easy to change."),
            p("Now the LET version, where the thresholds have names. Even if the formula is longer, it makes sense."),
            formula("=LET(amount, D2, region, B2, threshold, 1000, IF(AND(amount>=threshold, region=\"North\"), \"priority\", \"standard\"))", "The same calculation, but with named steps. Changing the threshold takes one place."),
            tip("Read it aloud", "Try reading the formula as a sentence: \"if the amount is greater than or equal to the threshold and the region is North, then priority, otherwise standard\". If it sounds chaotic, the formula will be chaotic too."),
            warn("Don't catch everything at once", "IFERROR wrapped around the whole formula will also hide typos and bad references. Handle only the errors you expect — everything else should stay visible."),
            cards(
              { title: "Input", desc: "What do you have? Amount, date, region, status." },
              { title: "Rule", desc: "How should it be processed? Threshold, sum, lookup." },
              { title: "Output", desc: "What should the reader see? A number, text, a date." }
            )
          ],
          keys: [
            "Start with the question and the expected result, not the function.",
            "Break the problem into input, rule and output.",
            "Check edge cases: blank, zero, text, no match.",
            "LET and helper columns improve readability.",
            "Don't hide errors you don't understand."
          ]
        },
        {
          id: "tablice",
          title: "Dynamic arrays",
          minutes: 14,
          lead: "One formula, many results. Dynamic arrays changed the way reports are built in Excel — instead of copying a formula down, you let it spill to the right and down.",
          blocks: [
            p("In modern Excel a function can return a whole array: a list of unique values, filtered rows, a sorted table. The result \"spills\" into neighbouring cells. That area is the spill range."),
            list(
              "FILTER — returns rows that meet a condition.",
              "SORT — returns a sorted copy.",
              "UNIQUE — removes duplicates.",
              "SEQUENCE — generates a series of numbers.",
              "XLOOKUP — can return a whole row or column."
            ),
            h("One result, many cells"),
            p("In new Excel you don't need to select the whole range or press Ctrl+Shift+Enter. Just confirm with Enter and Excel works out the spill range on its own. If you click any cell in the result, you'll see the same formula."),
            formula("=SORT(UNIQUE(B2:B200))", "A list of regions with no duplicates, sorted alphabetically. One formula, zero copying."),
            formula("=FILTER(A2:D200, (B2:B200=\"North\")*(D2:D200>1000), \"no data\")", "A filter with two conditions. Multiplication acts like AND; addition would give OR."),
            formula("=SEQUENCE(31, 1, DATE(2026,12,1))", "Thirty-one consecutive dates — a ready-made December calendar in one formula."),
            h("Referring to the spill range"),
            p("You can refer to the whole result with the # sign. If the formula in F2 returns eight rows, =SUM(F2#) adds up the entire range, even if tomorrow it has ten rows."),
            formula("=SUM(F2#)", "Sums the whole dynamic result starting in F2, whatever its size."),
            table(
              ["Situation", "Old Excel", "New Excel"],
              [
                ["Multiple results", "Ctrl+Shift+Enter", "Enter, the result spills"],
                ["Reference to the whole range", "manual range", "F2#"],
                ["Filter", "table filter", "FILTER"],
                ["Unique values", "pivot table", "UNIQUE"],
                ["Sorting", "manual", "SORT"]
              ]
            ),
            warn("#SPILL!", "Appears when something blocks the space for the result: data to the right, a merged cell, another array. Remove the obstacle or move the formula. Don't overwrite the spill range — part of the result will disappear."),
            tip("Leave a margin", "When building a report with dynamic arrays, leave free space to the right and below. That's not waste — it's room for future data."),
            info("Arrays and performance", "Dynamic arrays are usually faster than thousands of copied formulas, but a very large FILTER over whole columns can be expensive. Limit the range to your table.")
          ],
          keys: [
            "A single dynamic formula can return many cells.",
            "The result spills automatically — don't copy it down.",
            "F2# refers to the whole spill range.",
            "FILTER + SORT + UNIQUE is the basic reporting toolkit.",
            "Leave free space around an array formula."
          ]
        },
        {
          id: "let-lambda",
          title: "LET and LAMBDA",
          minutes: 12,
          lead: "LET gives names to parts of a formula. LAMBDA lets you save an entire formula as your own function. Together they turn a worksheet into something like a small programming language — without VBA.",
          blocks: [
            p("Imagine you calculate the gross price in several places. Instead of repeating B2*(1+0.23), you can name the price and the rate, then use them in the calculation. LET does exactly that, inside a single formula."),
            formula("=LET(price, B2, vat, 0.23, price*(1+vat))", "Two variables and a result. Clearer than B2*(1+0.23), and with a longer formula it saves a lot of space."),
            p("The biggest benefit of LET appears when the same value is used several times. Instead of calculating the filter three times, you calculate it once and assign it to a name."),
            formula("=LET(data, FILTER(A2:D200, B2:B200=\"North\"), total, SUM(INDEX(data, 0, 4)), IF(total>0, total, \"none\"))", "The filter is calculated once, then used for the sum and the decision. Shorter and faster."),
            h("Your own function with LAMBDA"),
            p("LAMBDA takes parameters and returns a result. On its own it is anonymous — to use it across the whole workbook, save it in the Name Manager (Ctrl+F3)."),
            steps(
              "Write the function: =LAMBDA(price, vat, price*(1+vat)).",
              "Check that it works by calling it right away: =LAMBDA(price, vat, price*(1+vat))(100, 0.23).",
              "Open the Name Manager (Ctrl+F3) and add a new name, e.g. GROSS_PRICE.",
              "In the \"Refers to\" box, paste the LAMBDA formula.",
              "Use it like a normal function: =GROSS_PRICE(A2, 0.23)."
            ),
            formula("=GROSS_PRICE(A2, 0.23)", "Once the LAMBDA is saved under a name, it looks and works like a built-in function."),
            p("LAMBDA can also clean text, calculate tax, format numbers and build small libraries of company functions. That's especially valuable when many people in an organisation repeat the same long formulas."),
            warn("Recursion needs a stop", "A LAMBDA can call itself, but without a termination condition Excel falls into an endless loop. If you don't understand recursion, start with simple functions that don't use it."),
            tip("Prefixed names", "Save your own functions as my_... or company_..., e.g. my_tax. They are easier to find and to tell apart from built-in functions."),
            info("Document your function", "LAMBDA doesn't show argument hints. Keep short documentation on a \"Library\" sheet — name, parameters, examples. Otherwise a month from now nobody will know what it does.")
          ],
          keys: [
            "LET names parts of a formula and removes repetition.",
            "LAMBDA creates your own function without VBA.",
            "To use a LAMBDA across the whole file, save it in the Name Manager.",
            "Names should describe meaning, not order (price, not x1).",
            "Recursion and custom functions need documentation."
          ]
        },
        {
          id: "wydajnosc",
          title: "Worksheet performance",
          minutes: 14,
          lead: "Excel is not a database, but it can calculate millions of cells. Trouble starts when formulas do more than they need to. Performance is mostly hygiene, not magic.",
          blocks: [
            p("The most common causes of a slow file are whole-column references, volatile functions, thousands of array formulas, formatting entire sheets and large pivot tables refreshed on every change. Usually one or two culprits account for most of the lag."),
            table(
              ["Expensive", "Why", "Cheaper"],
              [
                ["B:B, A:A", "calculates a million rows", "a table or a specific range"],
                ["TODAY(), NOW()", "recalculates on every change", "a fixed date where possible"],
                ["INDIRECT, OFFSET", "volatile functions", "INDEX, XLOOKUP, tables"],
                ["Thousands of XLOOKUPs", "each one searches from scratch", "a pivot table or a lookup dictionary"],
                ["Formatting whole columns", "a huge range of rules", "the data range only"],
                ["Refresh on every change", "full recalculation", "manual refresh"]
              ]
            ),
            h("Diagnosis step by step"),
            steps(
              "Switch calculation to manual (Formulas → Calculation Options → Manual) and check whether the file is still slow.",
              "Find volatile functions: TODAY, NOW, INDIRECT, OFFSET, RAND, INFO. Are there a lot of them? Those are your suspects.",
              "Check for whole-column references and huge ranges.",
              "Limit conditional formatting to data ranges, not entire sheets.",
              "Replace repetitive formulas with a helper column, LET or a pivot table.",
              "Only then think about VBA and code-level optimisation."
            ),
            tip("Measure, don't guess", "Before optimising, record how long the file takes to open or recalculate. After the change, compare. Without measurement it's easy to \"optimise\" a place that was never the problem."),
            warn("Volatile functions", "TODAY, NOW, INDIRECT, OFFSET and RAND recalculate every time the workbook recalculates, even if nothing has changed. In large models they can kill performance."),
            p("It's also worth remembering that a worksheet doesn't have to be the only tool. If the data runs to hundreds of thousands of rows, Power Query and the data model will be far better than thousands of formulas. Excel is flexible, but it is not a database."),
            info("The 80/20 rule", "Usually 20% of formulas account for 80% of calculation time. Find them instead of rewriting the whole file. Optimising without measuring is guessing.")
          ],
          keys: [
            "Avoid whole columns and huge ranges in formulas.",
            "Volatile functions recalculate on every change.",
            "Limit conditional formatting to data, not entire sheets.",
            "Pivot tables and Power Query are better for large data sets.",
            "Measure time before and after optimising."
          ]
        }
      ]
    };

    const track4 = {
      id: "wykresy",
      num: "04",
      title: "Charts and visualisation",
      subtitle: "How to turn data into an argument",
      accent: "blue",
      level: "Basics",
      minutes: 39,
      summary: "Choosing the right chart, the anatomy of formatting and designing a dashboard. Three chapters on how to show data so that someone makes a decision.",
      chapters: [
        {
          id: "dobor",
          title: "Choosing the right chart",
          minutes: 12,
          lead: "A chart is not decoration on a report. It is an argument. Before you choose a type, answer the question: what comparison should the reader see?",
          blocks: [
            p("Most bad charts come from the question \"which chart looks nice?\" rather than \"what question should it answer?\". Columns, lines, dots and histograms answer different types of questions."),
            table(
              ["Question", "Best type", "Watch out"],
              [
                ["Which is the largest?", "column or bar chart", "sort by value"],
                ["How does it change over time?", "line chart", "time on the X axis, even spacing"],
                ["What is the structure of the whole?", "stacked or pie (few categories)", "pie only for 2–5 parts"],
                ["How are the values distributed?", "histogram or box plot", "the average alone is not enough"],
                ["Are two variables related?", "scatter plot", "add a trendline, but don't infer cause"],
                ["Where is the gap from the target?", "waterfall or variance chart", "shows each change's contribution well"]
              ]
            ),
            h("Rules that almost always work"),
            list(
              "Sort categories by value when the order doesn't matter.",
              "Start the Y axis at zero for columns and bars — otherwise the comparison lies.",
              "Don't use a pie chart when there are more than five categories.",
              "Keep even spacing on a time axis; don't mix days, weeks and months.",
              "Highlight one series with colour and leave the rest neutral.",
              "Don't add 3D, shadows and gradients unless they carry information."
            ),
            p("A line chart is good for a trend, but only when the X axis is truly continuous. If you have categories (regions, products), columns will be clearer. If you have a distribution (order values), a histogram will say more than the average."),
            tip("Question first, type second", "Write the question on paper: \"which region sells the most?\", \"is sales growing?\", \"is advertising linked to sales?\". The answer will point to the chart by itself."),
            warn("Dual axis", "Two Y axes on one chart let you show almost any relationship. It's easy to accidentally suggest a link that isn't there. Use it only when the units really differ, and label it clearly."),
            compare(
              {
                title: "A chart that speaks",
                items: [
                  "One question, one message",
                  "Sorted categories",
                  "One highlighted series",
                  "No unnecessary elements",
                  "A headline title: \"North is growing fastest\""
                ]
              },
              {
                title: "A chart that decorates",
                items: [
                  "Every colour of the rainbow",
                  "Random order",
                  "A legend instead of labels",
                  "Gridlines, shadow and 3D",
                  "A title like \"Chart 1\""
                ]
              }
            ),
            info("The title is a claim", "A good chart title doesn't say \"Sales by region\", it says \"North accounts for 42% of sales\". The variable name belongs on the axis, not in the title.")
          ],
          keys: [
            "Question first, chart type second.",
            "Start columns and bars at zero.",
            "Pie only for a few categories.",
            "Line for trend, scatter for relationship, histogram for distribution.",
            "One chart = one message."
          ]
        },
        {
          id: "anatomia",
          title: "Anatomy and formatting",
          minutes: 13,
          lead: "A good chart is boring in its details and clear in its message. Most of the work is removing, not adding.",
          blocks: [
            p("A chart consists of a plot area, axes, gridlines, labels, a legend and a title. Every element should have a job. If you can't justify something, it can probably be removed."),
            table(
              ["Element", "Role", "When to remove"],
              [
                ["Title", "message or context", "when the chart sits in a dashboard with its own heading"],
                ["Y axis", "scale", "with direct value labels"],
                ["Gridlines", "help reading values", "when labels sit next to the points"],
                ["Legend", "mapping series", "when labels sit directly next to the lines"],
                ["Data labels", "specific values", "when there are too many of them"],
                ["Border", "separation", "almost always"]
              ]
            ),
            h("Less ink, more data"),
            p("Edward Tufte called it the \"data-ink ratio\": the more of the chart that shows data, the better. In practice that means a light background, thin lines, no 3D and a restrained palette. Colour should highlight, not decorate."),
            steps(
              "Delete the default title and write the takeaway.",
              "Remove the legend if you can label the series directly.",
              "Turn off gridlines or make them much lighter.",
              "Set one series in the accent colour and the rest in grey.",
              "Add labels only for key points.",
              "Check that the Y axis starts at zero (columns) and that the units are clear.",
              "Test it on someone who doesn't know the data: can they get the message in 5 seconds?"
            ),
            p("Colour is a tool, not an ornament. One accent (e.g. green) is enough to point out an important series. The rest can be grey. If everything is colourful, nothing is important."),
            warn("Truncated axis", "A Y axis from 90 to 100 on a bar chart can turn a 2% difference into a chasm. For columns, start at zero. For lines a broken axis is sometimes acceptable, but it must be clearly marked."),
            tip("Direct labels", "Instead of a legend and jumping between colours, put the series name at the end of the line. The reader doesn't have to map colours in their head."),
            info("Accessibility", "About 8% of men have some form of colour vision deficiency. Don't encode meaning with colour alone — add a label, pattern or shape. Check contrast on both light and dark backgrounds.")
          ],
          keys: [
            "Every chart element must have a job.",
            "Remove the legend, gridlines and borders when they don't help.",
            "One accent colour is enough to point out an important series.",
            "Start columns at zero; a broken axis needs to be marked.",
            "The title should be a claim, not the name of the data."
          ]
        },
        {
          id: "dashboard",
          title: "Dashboard and story",
          minutes: 14,
          lead: "A dashboard is not a collection of charts. It is an answer to the question \"what should I do?\". A good design leads the eye from the most important number to the detail.",
          blocks: [
            p("Before you insert the first chart, decide which decision the dashboard is meant to support. \"Monitoring sales\" is not enough. \"Does any region need intervention?\" is a question you can answer."),
            h("A layout that works"),
            list(
              "Top: title, refresh date and the most important KPIs.",
              "Middle: one main chart or trend that carries the main message.",
              "Bottom: details, ranking, a table of exceptions.",
              "Side: filters (region, period, category), ideally as slicers.",
              "Top right corner: context — target, change, variance."
            ),
            p("A KPI without context is useless. The number \"PLN 1.2 million\" says nothing until you know the target is PLN 1.5 million and last month brought in PLN 1.1 million. Always show the value alongside the target or the change."),
            steps(
              "Define 3–5 questions the dashboard should answer.",
              "Prepare the data in tables or a model — don't connect raw ranges straight to charts.",
              "Build KPIs with context: value, target, change, trend.",
              "Add one main chart and 2–3 supporting ones.",
              "Add filters and check that everything recalculates.",
              "Tidy up the grid: align edges, make spacing and font sizes consistent.",
              "Test it with a stakeholder: can they point out in 5 seconds what needs attention?"
            ),
            table(
              ["Principle", "Why", "Example"],
              [
                ["5 seconds", "the dashboard should guide the eye", "the most important number in the top left corner"],
                ["One message per chart", "less cognitive effort", "don't combine sales and weather in one chart"],
                ["Consistent palette", "colour carries meaning", "green = good, red = attention"],
                ["White space", "organises the reading experience", "spacing between sections"],
                ["No scrolling", "everything on one screen", "1080p or A4 format"]
              ]
            ),
            warn("Junk metrics", "Page views, row counts, clicks — if a metric doesn't lead to a decision, it doesn't belong on the dashboard. Fewer KPIs, each with context, is better than twenty meaningless numbers."),
            tip("Filters as slicers", "Slicers are clearer than a drop-down list and work on several pivot tables at once. Connect them to a pivot table or the data model."),
            info("Print version", "Set the print area, margins and scale. A dashboard that looks good on screen but falls apart on A4 isn't finished. Check print preview before sending it out.")
          ],
          keys: [
            "A dashboard answers decisions, not \"let's show the data\".",
            "Always give KPIs context: target, change, trend.",
            "One main chart, the rest supports it.",
            "Filters and slicers should be visible and simple.",
            "Test readability in 5 seconds and on paper."
          ]
        }
      ]
    };

    return [track3, track4];
  })()
]);
