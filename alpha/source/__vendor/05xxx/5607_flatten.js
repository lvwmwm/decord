// Module ID: 5607
// Function ID: 5608
// Name: flatten
// Dependencies: [5608]

// Module 5607 (flatten)
import baseFlatten from "baseFlatten" /* 5608 */;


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
