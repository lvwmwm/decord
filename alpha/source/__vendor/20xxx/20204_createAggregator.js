// Module ID: 20204
// Function ID: 20205
// Name: createAggregator
// Dependencies: [8244]

// Module 20204 (createAggregator)
import createAggregator from "createAggregator" /* 8244 */;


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
