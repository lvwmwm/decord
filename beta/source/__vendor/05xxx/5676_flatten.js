// Module ID: 5676
// Function ID: 5677
// Name: flatten
// Dependencies: [5677]

// Module 5676 (flatten)
import baseFlatten from "baseFlatten" /* 5677 */;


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
