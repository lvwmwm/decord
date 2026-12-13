// Module ID: 19624
// Function ID: 19625
// Name: createAggregator
// Dependencies: [8011]

// Module 19624 (createAggregator)
import createAggregator from "createAggregator" /* 8011 */;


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
