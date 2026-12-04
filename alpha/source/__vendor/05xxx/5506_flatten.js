// Module ID: 5506
// Function ID: 5507
// Name: flatten
// Dependencies: [5507]

// Module 5506 (flatten)
import baseFlatten from "baseFlatten" /* 5507 */;


export default function flatten(arg0) {
  let items;
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  if (num) {
    items = baseFlatten(arg0, 1);
  } else {
    items = [];
  }
  return items;
};
