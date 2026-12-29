// Module ID: 5679
// Function ID: 5680
// Name: flatten
// Dependencies: [5680]

// Module 5679 (flatten)
import baseFlatten from "baseFlatten" /* 5680 */;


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
