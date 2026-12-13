// Module ID: 20842
// Function ID: 20843
// Name: createCompounder
// Dependencies: [20843, 20850]

// Module 20842 (createCompounder)
import createCompounder from "createCompounder" /* 20843 */;
import capitalize from "capitalize" /* 20850 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
