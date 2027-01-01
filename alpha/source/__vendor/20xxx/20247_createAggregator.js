// Module ID: 20247
// Function ID: 20248
// Name: createAggregator
// Dependencies: [8242]

// Module 20247 (createAggregator)
import createAggregator from "createAggregator" /* 8242 */;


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
