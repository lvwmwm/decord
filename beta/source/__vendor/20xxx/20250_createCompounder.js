// Module ID: 20250
// Function ID: 20251
// Name: createCompounder
// Dependencies: [20251, 20258]

// Module 20250 (createCompounder)
import createCompounder from "createCompounder" /* 20251 */;
import capitalize from "capitalize" /* 20258 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
