// Module ID: 19988
// Function ID: 19989
// Name: createAggregator
// Dependencies: [8154]

// Module 19988 (createAggregator)
import createAggregator from "createAggregator" /* 8154 */;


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
