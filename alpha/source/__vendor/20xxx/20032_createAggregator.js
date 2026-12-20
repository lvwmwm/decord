// Module ID: 20032
// Function ID: 20033
// Name: createAggregator
// Dependencies: [8141]

// Module 20032 (createAggregator)
import createAggregator from "createAggregator" /* 8141 */;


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
