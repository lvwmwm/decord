// Module ID: 19805
// Function ID: 19806
// Name: createAggregator
// Dependencies: [8039]

// Module 19805 (createAggregator)
import createAggregator from "createAggregator" /* 8039 */;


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
