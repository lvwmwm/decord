// Module ID: 19830
// Function ID: 19831
// Name: createAggregator
// Dependencies: [8074]

// Module 19830 (createAggregator)
import createAggregator from "createAggregator" /* 8074 */;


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
