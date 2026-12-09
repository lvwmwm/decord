// Module ID: 19684
// Function ID: 19685
// Name: createAggregator
// Dependencies: [8027]

// Module 19684 (createAggregator)
import createAggregator from "createAggregator" /* 8027 */;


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
