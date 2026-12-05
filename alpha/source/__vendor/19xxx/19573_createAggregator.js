// Module ID: 19573
// Function ID: 19574
// Name: createAggregator
// Dependencies: [8008]

// Module 19573 (createAggregator)
import createAggregator from "createAggregator" /* 8008 */;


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
