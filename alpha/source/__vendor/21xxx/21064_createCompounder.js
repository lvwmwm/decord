// Module ID: 21064
// Function ID: 21065
// Name: createCompounder
// Dependencies: [21065, 21072]

// Module 21064 (createCompounder)
import createCompounder from "createCompounder" /* 21065 */;
import capitalize from "capitalize" /* 21072 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
