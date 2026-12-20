/* ARKUSZ — English translation: functions-stats.js */
window.ARKUSZ = window.ARKUSZ || {};
ARKUSZ.enFunctions = (ARKUSZ.enFunctions || []).concat([
  {
    name: "MEDIANA",
    en: "MEDIAN",
    cat: "stats",
    level: 1,
    since: "All versions",
    tagline: "The middle value — resistant to outliers.",
    about: [
      "MEDIAN sorts all numbers from smallest to largest and points at the one in the middle. Half of the observations lie below it, half above. With an even count of values it takes the average of the two middle ones.",
      "Unlike the mean, it does not care about extremes. If one salary out of ten is ten times larger, the mean will shoot up while the median barely moves. That is why the median describes a “typical” salary, flat price or commute time much better."
    ],
    syntax: "MEDIAN(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The middle value of the set. When there are no numbers — #NUM!.",
    examples: [
      { t: "Median salary", f: "=MEDIAN(B2:B120)", r: "PLN 6,840.00", n: "Half the people earn less, half more. The mean in the same set may be considerably higher." },
      { t: "Median handling time", f: "=MEDIAN(D2:D500)", r: "00:14:20", n: "Set the time format with Ctrl+1. The median is resistant to one very long ticket." },
      { t: "Comparison with the mean", f: "=MEDIAN(B2:B120)-AVERAGE(B2:B120)", r: "-PLN 2,340.00", n: "A large difference means skew: the tail of high values pulls the mean up." }
    ],
    tips: [
      "Always put the median next to the mean — together they tell you more about the distribution than either one alone.",
      "To split data into quartiles use QUARTILE.INC, not the median of range halves.",
      "MEDIAN ignores text and blanks, so you do not have to clean the header row out of the column."
    ],
    watch: [
      "MEDIAN does not work on numbers stored as text.",
      "With an even number of observations the result may not exist in the data — that is normal.",
      "The median does not tell you how widely the values are spread."
    ],
    related: ["ŚREDNIA", "KWARTYL", "MODALNA"],
    tags: ["middle", "robustness", "distribution"]
  },
  {
    name: "MODALNA",
    en: "MODE.SNGL",
    cat: "stats",
    level: 1,
    since: "Excel 2010+",
    tagline: "The most frequently occurring value in a set.",
    about: [
      "MODE.SNGL points at the value that appears most often. In qualitative data this is often the most interesting piece of information: the most popular size, the most common complaint, the dominant sales channel.",
      "If every value occurs the same number of times, the function returns #N/A. In newer versions MODE.MULT returns all modes at once."
    ],
    syntax: "MODE.SNGL(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The most frequent value. When there are no repeats — #N/A.",
    examples: [
      { t: "Most popular size", f: "=MODE.SNGL(C2:C300)", r: "M", n: "Returns the most frequently ordered size, as long as it is stored as a number or as repeating text." },
      { t: "Most common number of tickets", f: "=MODE.SNGL(E2:E500)", r: "3", n: "Most customers report 3 issues — that may be a hint to change the process." },
      { t: "All modes", f: "=MODE.MULT(A2:A100)", r: "several values", n: "The newer function returns an array. Useful when there is a tie." }
    ],
    tips: [
      "MODE.SNGL also works on text data if the values are exactly the same (no stray spaces, no different casing).",
      "The mode can be fragile: changing a single record may change the result. Put it next to a frequency distribution.",
      "In a pivot table you can count occurrences instead — that is more robust than MODE.SNGL."
    ],
    watch: [
      "No repeats means a #N/A error, not zero.",
      "MODE.SNGL does not treat “coffee” and “Coffee” as the same value in older versions — normalise your text.",
      "The mode does not have to sit near the mean; in bimodal distributions it can be misleading."
    ],
    related: ["MEDIANA", "ŚREDNIA", "ILE.JEŻELI"],
    tags: ["mode", "frequency", "quality"]
  },
  {
    name: "ODCHYLENIE.STANDARDOWE.PRÓBKI",
    en: "STDEV.S",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "How strongly values deviate from the mean (sample).",
    about: [
      "Standard deviation is the “average distance” of values from the mean. Small means the data are tightly packed; large means they are spread out. It is expressed in the same units as the data, which makes it easier to interpret than variance.",
      "The .S version divides by n-1 and is used when the data are a sample of a larger population. In business practice we almost always use exactly this one. If you have every observation, reach for .P instead."
    ],
    syntax: "STDEV.S(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The sample standard deviation (the square root of the variance).",
    examples: [
      { t: "Spread of sales", f: "=STDEV.S(D2:D200)", r: "PLN 412.60", n: "The average deviation from the mean is about PLN 413. With a mean of PLN 1,284 that is a wide spread." },
      { t: "Variability of delivery time", f: "=STDEV.S(E2:E200)", r: "0.84 days", n: "Less than a day of deviation means a fairly predictable process." },
      { t: "Coefficient of variation", f: "=STDEV.S(D2:D200)/AVERAGE(D2:D200)", r: "32%", n: "Dividing the deviation by the mean lets you compare the variability of sets on different scales." }
    ],
    tips: [
      "Put the deviation next to the mean — PLN 412 alone says nothing without a reference point.",
      "The coefficient of variation (SD/mean) lets you compare, for example, sales in PLN against units sold.",
      "For a quick look use the sample deviation even when you are not sure about the population — with large n the difference is tiny."
    ],
    watch: [
      "Dividing by n instead of n-1 understates the result on small samples.",
      "The deviation is sensitive to outliers — check the chart and the median.",
      "Do not compare deviations across different units without normalising."
    ],
    related: ["WARIANCJA.PRÓBKI", "ŚREDNIA", "ROZKŁAD.NORMALNY"],
    tags: ["spread", "variability", "sample"]
  },
  {
    name: "WARIANCJA.PRÓBKI",
    en: "VAR.S",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "The average squared deviation from the mean.",
    about: [
      "Variance is the standard deviation squared. Formally: the average of the squared differences between observations and the mean. Thanks to the squaring, positive and negative deviations do not cancel out.",
      "Its unit is “squared” (PLN², days²), so it is rarely shown on a slide. It is, however, the mathematical foundation of ANOVA, regression and significance tests."
    ],
    syntax: "VAR.S(number1, [number2], …)",
    args: [
      { n: "number1", d: "A range or a value.", req: true },
      { n: "number2…", d: "Further ranges or values.", req: false }
    ],
    returns: "The sample variance (sum of squared deviations / (n-1)).",
    examples: [
      { t: "Variance of sales", f: "=VAR.S(D2:D200)", r: "170,237.16", n: "The unit is PLN squared. The square root of this number gives a standard deviation of about PLN 412.60." },
      { t: "Checking the maths", f: "=VAR.S(D2:D200)=STDEV.S(D2:D200)^2", r: "TRUE", n: "A good sanity check of your understanding: it really is the same information on a different scale." }
    ],
    tips: [
      "Use the standard deviation for communication; leave the variance for calculations.",
      "The sample variance is an unbiased estimator of the population variance — hence n-1.",
      "When comparing groups, the variance is handy in tests (for example ANOVA)."
    ],
    watch: [
      "Do not interpret variance in currency — it is currency squared.",
      "Outliers have a huge influence because they are squared.",
      "The population variance (.P) divides by n, not n-1."
    ],
    related: ["ODCHYLENIE.STANDARDOWE.PRÓBKI", "WSP.KORELACJI", "REGRESJA.LINIOWA"],
    tags: ["variance", "spread", "mathematics"]
  },
  {
    name: "KWARTYL",
    en: "QUARTILE.INC",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Splits the data into four equal parts.",
    about: [
      "Quartiles are the points that divide sorted data into four parts of 25% of the observations each. Q1 is the lower quartile, Q2 is the median, Q3 is the upper quartile.",
      "The Q3–Q1 difference, the interquartile range (IQR), shows where the “middle half” of the data lies. It is a robust measure of spread, used to detect outliers."
    ],
    syntax: "QUARTILE.INC(array, quart)",
    args: [
      { n: "array", d: "A range with numeric data.", req: true },
      { n: "quart", d: "0, 1, 2, 3 or 4. 0 = minimum, 2 = median, 4 = maximum.", req: true }
    ],
    returns: "The value of the given quartile (inclusive method).",
    examples: [
      { t: "Lower quartile", f: "=QUARTILE.INC(B2:B200, 1)", r: "PLN 4,200.00", n: "25% of the observations are below PLN 4,200." },
      { t: "Upper quartile", f: "=QUARTILE.INC(B2:B200, 3)", r: "PLN 8,900.00", n: "75% of the observations are below PLN 8,900." },
      { t: "Interquartile range", f: "=QUARTILE.INC(B2:B200, 3)-QUARTILE.INC(B2:B200, 1)", r: "PLN 4,700.00", n: "The width of the middle half of the data. Resistant to extremes." },
      { t: "Outlier fence", f: "=QUARTILE.INC(B2:B200, 3)+1.5*(QUARTILE.INC(B2:B200, 3)-QUARTILE.INC(B2:B200, 1))", r: "PLN 15,950.00", n: "Values above this threshold are commonly treated as outliers (the 1.5 IQR rule)." }
    ],
    tips: [
      "For a box plot Excel calculates the quartiles itself — you do not have to spell them out.",
      "QUARTILE.INC and QUARTILE.EXC differ in their interpolation method. For business data .INC is usually enough.",
      "The IQR is resistant to outliers, unlike the standard deviation."
    ],
    watch: [
      "A quartile is not the mean of the quarters — it is an interpolated point on a sorted list.",
      "On small samples quartiles are unstable.",
      "Do not confuse a quartile with a percentile: Q1 = 25th percentile, Q3 = 75th percentile."
    ],
    related: ["MEDIANA", "PROCENT.POZYCJI", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["quartiles", "IQR", "spread"]
  },
  {
    name: "PROCENT.POZYCJI",
    en: "PERCENTRANK.INC",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Tells you what percentage of the set lies below a given value.",
    about: [
      "PERCENTRANK.INC turns a value into a position within the distribution. A result of 0.75 means that 75% of the observations are lower than or equal to it. This is a great tool for judging results without knowing the scale.",
      "Instead of saying “the customer waited 14 minutes”, you can say “that is worse than 82% of the rest”. Context changes the interpretation."
    ],
    syntax: "PERCENTRANK.INC(array, x, [significance])",
    args: [
      { n: "array", d: "A range with data.", req: true },
      { n: "x", d: "The value whose position you want to know.", req: true },
      { n: "significance", d: "Number of significant digits in the result (3 by default).", req: false }
    ],
    returns: "The share (0–1) of observations smaller than or equal to x.",
    examples: [
      { t: "Position of a result", f: "=PERCENTRANK.INC(B2:B200, 8400)", r: "0.82", n: "A result of PLN 8,400 is higher than about 82% of the observations." },
      { t: "Position of a handling time", f: "=PERCENTRANK.INC(D2:D500, 0.25)", r: "0.91", n: "A time of 6 hours is worse than 91% of tickets — a good signal to review the process." },
      { t: "Percentage instead of a fraction", f: "=PERCENTRANK.INC(B2:B200, 8400)*100", r: "82", n: "Multiply by 100 if you want to show the result as a number rather than a percentage." }
    ],
    tips: [
      "To find the threshold for a given percentile (for example the 90th), use PERCENTILE.INC — PERCENTRANK.INC works the other way round.",
      "PERCENTRANK.INC is scale-independent — you can compare different KPIs.",
      "With ties the result can be ambiguous; check whether values repeat."
    ],
    watch: [
      "A value outside the range gives a #NUM! error.",
      "A percentile position does not say how large the difference between values is.",
      "Do not confuse “percent rank” with “percent of the result” — they are different concepts."
    ],
    related: ["KWARTYL", "RANGA", "ROZKŁAD.NORMALNY"],
    tags: ["percentiles", "position", "benchmark"]
  },
  {
    name: "RANGA",
    en: "RANK.EQ",
    cat: "stats",
    level: 1,
    since: "Excel 2010+",
    tagline: "The value's place in a ranking — highest or lowest first.",
    about: [
      "RANK.EQ answers the question “which place is this?”. By default the largest value gets 1. You can reverse the direction by setting the third argument to 1 (or any non-zero value).",
      "With ties RANK.EQ gives both competitors the same place and skips the next one. RANK.AVG averages the places, which is sometimes fairer in sales rankings."
    ],
    syntax: "RANK.EQ(number, ref, [order])",
    args: [
      { n: "number", d: "The value whose place you are looking for.", req: true },
      { n: "ref", d: "The range being ranked (preferably locked with $).", req: true },
      { n: "order", d: "0 or omitted = descending; 1 = ascending.", req: false }
    ],
    returns: "The position of the number within the range.",
    examples: [
      { t: "Place in sales", f: "=RANK.EQ(D2, $D$2:$D$200)", r: "7", n: "D2 has the seventh highest result in the whole team. The $ lock lets you copy the formula down." },
      { t: "Ascending ranking", f: "=RANK.EQ(D2, $D$2:$D$200, 1)", r: "194", n: "With order 1 the smallest value gets first place — handy for things like time." },
      { t: "Ties without gaps", f: "=RANK.EQ(D2, $D$2:$D$200) + COUNTIF($D$2:D2, D2) - 1", r: "7", n: "A trick for unique places: the first tied row gets 7, the second 8, instead of both getting 7." }
    ],
    tips: [
      "Lock the range with $ signs, otherwise the ranking will shift when you copy the formula.",
      "For a “top N” ranking combine RANK.EQ with FILTER: =FILTER(data, RANK.EQ(...)<=10).",
      "In pivot tables you often get a ranking from a measure or a sort — RANK.EQ may be unnecessary."
    ],
    watch: [
      "Ties create gaps in the numbering (1, 2, 2, 4).",
      "RANK.EQ does not sort the data — it only returns a number.",
      "With many identical values a ranking is meaningless without an extra tiebreaker."
    ],
    related: ["PROCENT.POZYCJI", "MAX", "FILTRUJ"],
    tags: ["ranking", "position", "sales"]
  },
  {
    name: "WSP.KORELACJI",
    en: "CORREL",
    cat: "stats",
    level: 2,
    since: "All versions",
    tagline: "The strength and direction of a linear relationship between two variables.",
    about: [
      "The Pearson correlation coefficient ranges from -1 to 1. 1 means a perfect increasing relationship, -1 a perfect decreasing one, 0 no linear relationship at all.",
      "It is not proof of causation. Ice cream sales and drownings rise at the same time because both depend on the weather. Correlation suggests where to look for a relationship — it does not explain why it exists."
    ],
    syntax: "CORREL(array1, array2)",
    args: [
      { n: "array1", d: "The first range of numbers (for example ad spend).", req: true },
      { n: "array2", d: "The second range of the same length (for example sales).", req: true }
    ],
    returns: "A correlation coefficient from -1 to 1.",
    examples: [
      { t: "Advertising vs sales", f: "=CORREL(B2:B60, C2:C60)", r: "0.78", n: "A strong positive correlation. It is worth checking a scatter chart to see whether the relationship is linear." },
      { t: "Price vs demand", f: "=CORREL(B2:B200, D2:D200)", r: "-0.64", n: "A moderate negative relationship: a higher price goes with lower demand." },
      { t: "No relationship", f: "=CORREL(B2:B100, E2:E100)", r: "0.04", n: "Practically no linear correlation. That does not rule out a non-linear relationship." }
    ],
    tips: [
      "Always look at the scatter chart — a single outlier can create an apparent correlation.",
      "A value of 0.7 is often called strong, 0.3–0.5 moderate — but context matters.",
      "For non-linear relationships use a chart and a regression other than linear."
    ],
    watch: [
      "Correlation ≠ causation.",
      "The Pearson coefficient measures linear relationships only.",
      "The ranges must be the same length and must not contain errors."
    ],
    related: ["REGRESJA.LINIOWA", "NACHYLENIE", "WARIANCJA.PRÓBKI"],
    tags: ["correlation", "relationship", "distribution"]
  },
  {
    name: "REGRESJA.LINIOWA",
    en: "LINEST",
    cat: "stats",
    level: 3,
    since: "All versions",
    tagline: "Fits a straight line to the data and returns its parameters.",
    about: [
      "LINEST looks for the line y = a·x + b that describes the data best. It returns an array: the slope, the intercept and statistics on the quality of the fit.",
      "It is the engine behind the trendline on a chart. In new Excel the result spills dynamically; in older versions you must select a range and confirm with Ctrl+Shift+Enter. To pull out a single value, use INDEX."
    ],
    syntax: "LINEST(known_y's, known_x's, [const], [stats])",
    args: [
      { n: "known_y's", d: "The range of the dependent variable (for example sales).", req: true },
      { n: "known_x's", d: "The range of the explanatory variable (for example budget).", req: true },
      { n: "const", d: "TRUE/1 = calculate the intercept normally; FALSE/0 = force b=0.", req: false },
      { n: "stats", d: "TRUE = additional statistics (R², standard errors, F).", req: false }
    ],
    returns: "An array {slope, intercept} or the full block of statistics.",
    examples: [
      { t: "Slope and intercept", f: "=LINEST(C2:C60, B2:B60)", r: "a = 4.21; b = 120.50", n: "Each extra PLN 1 of budget is associated with about PLN 4.21 more in sales." },
      { t: "The R² coefficient alone", f: "=INDEX(LINEST(C2:C60, B2:B60,,TRUE), 3, 1)", r: "0.61", n: "The model explains 61% of the variation in sales. The rest is other factors and noise." },
      { t: "Prediction", f: "=SLOPE(C2:C60, B2:B60)*1000 + INTERCEPT(C2:C60, B2:B60)", r: "PLN 4,330.50", n: "Predicted sales for a budget of PLN 1,000. Keep the sensible limits in mind." }
    ],
    tips: [
      "Start with a scatter chart and a trendline — you will see whether a straight line makes sense.",
      "An R² close to 1 does not mean a good model if the data are not representative.",
      "For multiple explanatory variables use multiple regression or the Analysis ToolPak."
    ],
    watch: [
      "Linear regression will not catch a curved relationship.",
      "Extrapolating beyond the data range can be very risky.",
      "Outliers can completely change the slope of the line."
    ],
    related: ["NACHYLENIE", "ODCIĘTA", "WSP.KORELACJI"],
    tags: ["regression", "trend", "prediction"]
  },
  {
    name: "NACHYLENIE",
    en: "SLOPE",
    cat: "stats",
    level: 3,
    since: "All versions",
    tagline: "Returns the slope of the regression line — just the coefficient.",
    about: [
      "SLOPE is a shortcut to the most important number in a regression: how much y changes when x increases by 1. If the slope is 4.21, each extra unit of x gives on average +4.21 units of y.",
      "Unlike LINEST it returns a single value, which makes it easier to drop into a report or further calculations."
    ],
    syntax: "SLOPE(known_y's, known_x's)",
    args: [
      { n: "known_y's", d: "The y range (the result).", req: true },
      { n: "known_x's", d: "The x range (the cause / input).", req: true }
    ],
    returns: "The slope of the linear regression line.",
    examples: [
      { t: "Sales growth per PLN 1 of budget", f: "=SLOPE(C2:C60, B2:B60)", r: "4.21", n: "Reading: +PLN 1 of advertising ≈ +PLN 4.21 of sales (correlation, not proof of causation)." },
      { t: "Time trend", f: "=SLOPE(C2:C25, A2:A25)", r: "128.40", n: "The average monthly increase, if x holds successive months." },
      { t: "Comparing two channels", f: "=SLOPE(C2:C60, B2:B60)/AVERAGE(C2:C60)", r: "0.18", n: "A normalised slope lets you compare channels on different scales." }
    ],
    tips: [
      "Mind the units: the slope has the unit y/x.",
      "If you swap x and y, the slope changes — the order matters.",
      "SLOPE does not tell you how good the model is. For that you need R²."
    ],
    watch: [
      "No variation in x (all values identical) gives #DIV/0!.",
      "A slope on its own says nothing about statistical significance.",
      "Do not interpret the slope outside the range of observed x."
    ],
    related: ["ODCIĘTA", "REGRESJA.LINIOWA", "WSP.KORELACJI"],
    tags: ["regression", "trend", "slope"]
  },
  {
    name: "ODCIĘTA",
    en: "INTERCEPT",
    cat: "stats",
    level: 3,
    since: "All versions",
    tagline: "The point where the regression line crosses the Y axis.",
    about: [
      "INTERCEPT returns the value of y for x = 0. It is the starting point of the line. Sometimes it has a business meaning (a fixed cost independent of production), sometimes it is just a mathematical anchor with no interpretation.",
      "If x = 0 lies far outside the data range, the intercept can be very large or negative and should not be treated as a realistic forecast."
    ],
    syntax: "INTERCEPT(known_y's, known_x's)",
    args: [
      { n: "known_y's", d: "The y range.", req: true },
      { n: "known_x's", d: "The x range.", req: true }
    ],
    returns: "The intercept of the regression line.",
    examples: [
      { t: "Fixed cost", f: "=INTERCEPT(C2:C60, B2:B60)", r: "120.50", n: "With a zero budget the model predicts PLN 120.50 of sales — check whether that makes sense." },
      { t: "The whole line", f: "=SLOPE(C2:C60,B2:B60)*B2+INTERCEPT(C2:C60,B2:B60)", r: "prediction", n: "Recreating the fitted value for the first row by hand." },
      { t: "Compared with zero", f: "=INTERCEPT(C2:C60, B2:B60)>0", r: "TRUE", n: "A positive intercept suggests a baseline level of y even at x = 0." }
    ],
    tips: [
      "Always ask whether x = 0 actually occurs in reality.",
      "For forecasts use the whole line (slope × x + intercept), not the intercept alone.",
      "Report the uncertainty — the intercept often carries a large error."
    ],
    watch: [
      "The intercept can be negative, which often makes no business sense.",
      "Extrapolating to x = 0 when the data start at x = 500 is risky.",
      "Moving a single outlier can shift the intercept considerably."
    ],
    related: ["NACHYLENIE", "REGRESJA.LINIOWA"],
    tags: ["regression", "intercept", "forecast"]
  },
  {
    name: "ROZKŁAD.NORMALNY",
    en: "NORM.DIST",
    cat: "stats",
    level: 3,
    since: "Excel 2010+",
    tagline: "The density or the cumulative distribution of the normal distribution.",
    about: [
      "The normal distribution is a bell: most observations cluster around the mean, and the further from it you go, the fewer results there are. Many natural and measurement phenomena resemble this shape.",
      "The function has two modes. When the last argument is FALSE it returns the density (the height of the curve at a point). When TRUE it returns the cumulative distribution, that is the probability that a value is less than or equal to x. In practice the latter is used more often."
    ],
    syntax: "NORM.DIST(x, mean, standard_dev, cumulative)",
    args: [
      { n: "x", d: "The value for which you calculate the distribution.", req: true },
      { n: "mean", d: "The mean of the distribution.", req: true },
      { n: "standard_dev", d: "The standard deviation (positive).", req: true },
      { n: "cumulative", d: "TRUE = cumulative distribution, FALSE = density.", req: true }
    ],
    returns: "A probability (0–1) or a density.",
    examples: [
      { t: "Probability below a threshold", f: "=NORM.DIST(120, 100, 15, TRUE)", r: "0.9088", n: "About 90.9% of observations lie below 120 with a mean of 100 and an SD of 15." },
      { t: "Above the threshold", f: "=1-NORM.DIST(120, 100, 15, TRUE)", r: "0.0912", n: "About 9.1% of results exceed 120. The cumulative distribution always adds up to 1." },
      { t: "Density", f: "=NORM.DIST(100, 100, 15, FALSE)", r: "0.0266", n: "The height of the curve at the mean. This is not a probability — which is why it rarely appears in reports." }
    ],
    tips: [
      "For reverse thresholds use NORM.INV.",
      "Check normality on a histogram before using the normal distribution.",
      "The 68–95–99.7 rule: about 68% of the data falls within ±1 SD, 95% within ±2 SD, 99.7% within ±3 SD."
    ],
    watch: [
      "The standard deviation must be greater than zero.",
      "The normal distribution does not fit skewed data (such as incomes) without a transformation.",
      "The density can be greater than 1 — that is normal."
    ],
    related: ["UFAJ.NORMALNY", "ODCHYLENIE.STANDARDOWE.PRÓBKI", "MEDIANA"],
    tags: ["distribution", "probability", "normal"]
  },
  {
    name: "UFAJ.NORMALNY",
    en: "CONFIDENCE.NORM",
    cat: "stats",
    level: 3,
    since: "Excel 2010+",
    tagline: "Half the width of the confidence interval for the mean.",
    about: [
      "CONFIDENCE.NORM tells you how precisely the mean was estimated. It returns the value you add to and subtract from the mean to get the confidence interval.",
      "Example: mean 100, result 3.92 → interval 96.08–103.92. At a 95% confidence level this means that if we repeated the study many times, about 95% of such intervals would contain the true population mean."
    ],
    syntax: "CONFIDENCE.NORM(alpha, standard_dev, size)",
    args: [
      { n: "alpha", d: "1 - confidence level. For 95% you pass 0.05.", req: true },
      { n: "standard_dev", d: "The population standard deviation (or the sample one with a large n).", req: true },
      { n: "size", d: "The number of observations.", req: true }
    ],
    returns: "Half the width of the confidence interval.",
    examples: [
      { t: "95% interval", f: "=CONFIDENCE.NORM(0.05, 15, 100)", r: "2.94", n: "With a mean of 100 the interval is 97.06–102.94." },
      { t: "99% interval", f: "=CONFIDENCE.NORM(0.01, 15, 100)", r: "3.86", n: "A higher confidence level means a wider interval. Nothing is free." },
      { t: "The finished interval", f: "=AVERAGE(B2:B101)-CONFIDENCE.NORM(0.05,STDEV.S(B2:B101),COUNT(B2:B101))", r: "lower bound", n: "The lower bound of the interval. The upper one is the same formula with a plus." }
    ],
    tips: [
      "On small samples (n < 30) prefer an interval based on the t distribution.",
      "Always report the interval, not just the mean — it shows the uncertainty.",
      "A wide interval does not mean bad data, only a less precise estimate."
    ],
    watch: [
      "CONFIDENCE.NORM assumes a normal distribution and a known population standard deviation.",
      "Do not confuse the confidence level with the probability that the mean lies inside the interval.",
      "Increasing n narrows the interval but does not remove sample bias."
    ],
    related: ["ROZKŁAD.NORMALNY", "ŚREDNIA", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["interval", "confidence", "estimation"]
  }
]);
