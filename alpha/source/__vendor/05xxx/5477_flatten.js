// Module ID: 5477
// Function ID: 5478
// Name: flatten
// Dependencies: [5478]

// Module 5477 (flatten)
import baseFlatten from "baseFlatten" /* 5478 */;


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
