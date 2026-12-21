// Module ID: 21072
// Function ID: 21073
// Name: createCompounder
// Dependencies: [21073, 21080]

// Module 21072 (createCompounder)
import createCompounder from "createCompounder" /* 21073 */;
import capitalize from "capitalize" /* 21080 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
