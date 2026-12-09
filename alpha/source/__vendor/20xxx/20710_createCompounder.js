// Module ID: 20710
// Function ID: 20711
// Name: createCompounder
// Dependencies: [20711, 20718]

// Module 20710 (createCompounder)
import createCompounder from "createCompounder" /* 20711 */;
import capitalize from "capitalize" /* 20718 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
