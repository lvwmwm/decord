// Module ID: 19735
// Function ID: 19736
// Name: createAggregator
// Dependencies: [7973]

// Module 19735 (createAggregator)
import createAggregator from "createAggregator" /* 7973 */;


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
