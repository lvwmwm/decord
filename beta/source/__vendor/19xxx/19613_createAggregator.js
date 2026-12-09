// Module ID: 19613
// Function ID: 19614
// Name: createAggregator
// Dependencies: [8009]

// Module 19613 (createAggregator)
import createAggregator from "createAggregator" /* 8009 */;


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
