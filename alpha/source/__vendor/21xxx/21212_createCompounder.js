// Module ID: 21212
// Function ID: 21213
// Name: createCompounder
// Dependencies: [21213, 21220]

// Module 21212 (createCompounder)
import createCompounder from "createCompounder" /* 21213 */;
import capitalize from "capitalize" /* 21220 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
