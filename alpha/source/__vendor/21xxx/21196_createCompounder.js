// Module ID: 21196
// Function ID: 21197
// Name: createCompounder
// Dependencies: [21197, 21204]

// Module 21196 (createCompounder)
import createCompounder from "createCompounder" /* 21197 */;
import capitalize from "capitalize" /* 21204 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
