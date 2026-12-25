// Module ID: 20173
// Function ID: 20174
// Name: createAggregator
// Dependencies: [8243]

// Module 20173 (createAggregator)
import createAggregator from "createAggregator" /* 8243 */;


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
