// Module ID: 20179
// Function ID: 20180
// Name: createAggregator
// Dependencies: [8244]

// Module 20179 (createAggregator)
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
