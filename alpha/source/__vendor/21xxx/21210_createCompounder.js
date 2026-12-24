// Module ID: 21210
// Function ID: 21211
// Name: createCompounder
// Dependencies: [21211, 21218]

// Module 21210 (createCompounder)
import createCompounder from "createCompounder" /* 21211 */;
import capitalize from "capitalize" /* 21218 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
