// Module ID: 20229
// Function ID: 20230
// Name: createAggregator
// Dependencies: [8241]

// Module 20229 (createAggregator)
import createAggregator from "createAggregator" /* 8241 */;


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
