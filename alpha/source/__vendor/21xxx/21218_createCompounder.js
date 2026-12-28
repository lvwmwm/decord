// Module ID: 21218
// Function ID: 21219
// Name: createCompounder
// Dependencies: [21219, 21226]

// Module 21218 (createCompounder)
import createCompounder from "createCompounder" /* 21219 */;
import capitalize from "capitalize" /* 21226 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
