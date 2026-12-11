// Module ID: 19762
// Function ID: 19763
// Name: createAggregator
// Dependencies: [8068]

// Module 19762 (createAggregator)
import createAggregator from "createAggregator" /* 8068 */;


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
