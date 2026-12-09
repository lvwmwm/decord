// Module ID: 20634
// Function ID: 20635
// Name: createCompounder
// Dependencies: [5488, 20635, 20639]

// Module 20634 (createCompounder)
import arrayReduce from "arrayReduce" /* 5488 */;
import words from "words" /* 20635 */;
import deburr from "deburr" /* 20639 */;

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  let closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    const str = deburr(arg0);
    return tmp(tmp2(str.replace(closure_2, "")), closure_0, "");
  };
};
