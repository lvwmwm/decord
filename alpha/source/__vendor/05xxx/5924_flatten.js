// Module ID: 5924
// Function ID: 5925
// Name: flatten
// Dependencies: [5925]

// Module 5924 (flatten)
import baseFlatten from "baseFlatten" /* 5925 */;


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
