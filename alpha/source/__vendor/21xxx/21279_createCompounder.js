// Module ID: 21279
// Function ID: 21280
// Name: createCompounder
// Dependencies: [21280, 21287]

// Module 21279 (createCompounder)
import createCompounder from "createCompounder" /* 21280 */;
import capitalize from "capitalize" /* 21287 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
