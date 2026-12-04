// Module ID: 19804
// Function ID: 19805
// Name: createAggregator
// Dependencies: [8038]

// Module 19804 (createAggregator)
import createAggregator from "createAggregator" /* 8038 */;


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
