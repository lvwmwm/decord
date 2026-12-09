// Module ID: 19253
// Function ID: 19254
// Name: createAggregator
// Dependencies: [7972]

// Module 19253 (createAggregator)
import createAggregator from "createAggregator" /* 7972 */;


export default createAggregator((arg0, arg1, arg2) => {
  let num = 1;
  const tmp = arg2;
  if (tmp) {
    num = 0;
  }
  const arr = arg0[num];
  arr.push(arg1);
}, () => {
  const items = [[], []];
  return items;
});
