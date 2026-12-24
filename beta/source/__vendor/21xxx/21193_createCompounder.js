// Module ID: 21193
// Function ID: 21194
// Name: createCompounder
// Dependencies: [21194, 21201]

// Module 21193 (createCompounder)
import createCompounder from "createCompounder" /* 21194 */;
import capitalize from "capitalize" /* 21201 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
