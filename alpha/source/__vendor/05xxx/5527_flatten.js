// Module ID: 5527
// Function ID: 5528
// Name: flatten
// Dependencies: [5528]

// Module 5527 (flatten)
import baseFlatten from "baseFlatten" /* 5528 */;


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
