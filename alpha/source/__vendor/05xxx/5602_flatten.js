// Module ID: 5602
// Function ID: 5603
// Name: flatten
// Dependencies: [5603]

// Module 5602 (flatten)
import baseFlatten from "baseFlatten" /* 5603 */;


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
