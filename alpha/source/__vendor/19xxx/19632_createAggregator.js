// Module ID: 19632
// Function ID: 19633
// Name: createAggregator
// Dependencies: [8013]

// Module 19632 (createAggregator)
import createAggregator from "createAggregator" /* 8013 */;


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
