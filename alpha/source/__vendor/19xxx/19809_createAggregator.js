// Module ID: 19809
// Function ID: 19810
// Name: createAggregator
// Dependencies: [8073]

// Module 19809 (createAggregator)
import createAggregator from "createAggregator" /* 8073 */;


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
