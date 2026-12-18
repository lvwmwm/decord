// Module ID: 20073
// Function ID: 20074
// Name: createAggregator
// Dependencies: [8169]

// Module 20073 (createAggregator)
import createAggregator from "createAggregator" /* 8169 */;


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
