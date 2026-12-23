// Module ID: 20156
// Function ID: 20157
// Name: createAggregator
// Dependencies: [8239]

// Module 20156 (createAggregator)
import createAggregator from "createAggregator" /* 8239 */;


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
