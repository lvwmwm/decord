// Module ID: 5678
// Function ID: 5679
// Name: flatten
// Dependencies: [5679]

// Module 5678 (flatten)
import baseFlatten from "baseFlatten" /* 5679 */;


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
