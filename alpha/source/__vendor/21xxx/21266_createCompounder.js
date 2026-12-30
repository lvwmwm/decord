// Module ID: 21266
// Function ID: 21267
// Name: createCompounder
// Dependencies: [21267, 21274]

// Module 21266 (createCompounder)
import createCompounder from "createCompounder" /* 21267 */;
import capitalize from "capitalize" /* 21274 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
