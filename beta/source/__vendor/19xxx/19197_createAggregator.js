// Module ID: 19197
// Function ID: 19198
// Name: createAggregator
// Dependencies: [7915]

// Module 19197 (createAggregator)
import createAggregator from "createAggregator" /* 7915 */;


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
