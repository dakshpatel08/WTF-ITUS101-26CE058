PRACTICAL 5 — HTML FORMS AND CLIENT-SIDE VALIDATION
ITUS102: Web Technology Framework | CityCare Hospital

WHAT IS INCLUDED
- practical5_wtf/index.html : complete patient registration HTML form (CSS included)
- practical5_wtf/practical5.js : all JavaScript form validation and interactive logic
- practical5_wtf/index.html : page layout and CSS styling are included in this HTML file
- Practical5_Interactive_Demo.html : single-file teaching demo; code and interactivity on one page
- practical5_wtf/README.txt : these instructions

HOW TO RUN THE PRACTICAL
1. Extract the ZIP file.
2. Open practical5_wtf/index.html directly in Chrome/Firefox.
3. Keep practical5.js in the SAME folder as index.html.
4. Fill the form; try invalid values and press Submit.
5. For the teaching demo, open Practical5_Interactive_Demo.html.
6. The gender radio group receives accessible invalid-state information, and password confirmation is not flagged before the user starts confirming it.
7. No internet or server is needed.

TOPICS COVERED
1. HTML5 controls: text, email, tel, radio, checkbox, select, date, password, textarea and file.
2. HTML5 attributes: required, placeholder, minlength, maxlength, min, max, pattern, type.
3. Required fields and JavaScript submit event.
4. Regular expressions (RegEx) for name, email, mobile and password.
5. Field-level error messages and prevention of invalid form acceptance.
6. Password-strength meter and confirmation checks.
7. Input trimming; validation against unexpected characters; safe textContent output.
8. Valid, invalid, boundary and empty input testing.

SUGGESTED PRACTICAL ACTIVITY (~3 HOURS)
A. Read basic HTML form fields and attributes.
B. Try required validation and regular expressions.
C. Test password strength, confirmation and file rules.
D. Run all four sample cases in the interactive demo.
E. Explain the differences between HTML5 and JavaScript validation.

IMPORTANT NOTES
- This is an OFFLINE, CLIENT-SIDE teaching example only.
- Successful demo validation does not submit or save user information.
- The file input is validated but no file is uploaded.
- Never enter real patient details in this demonstration.
- A real hospital portal MUST validate all inputs again on the server, protect accounts,
  and use secure password hashing and proper data handling.
- The simplified ASCII name RegEx is an example, not a production international-name validator.
- Date range: birth 1900 through today; appointment today to 90 days ahead.

CODE STYLE
Simple statements stay on one line; multiline blocks appear when conditions or
multiple operations need them for readability.
