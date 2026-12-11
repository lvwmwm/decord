// Module ID: 20789
// Function ID: 20790
// Name: createCompounder
// Dependencies: [20790, 20797]

// Module 20789 (createCompounder)
import createCompounder from "createCompounder" /* 20790 */;
import capitalize from "capitalize" /* 20797 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
