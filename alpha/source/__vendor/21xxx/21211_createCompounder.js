// Module ID: 21211
// Function ID: 21212
// Name: createCompounder
// Dependencies: [21212, 21219]

// Module 21211 (createCompounder)
import createCompounder from "createCompounder" /* 21212 */;
import capitalize from "capitalize" /* 21219 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
