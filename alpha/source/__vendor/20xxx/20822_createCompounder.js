// Module ID: 20822
// Function ID: 20823
// Name: createCompounder
// Dependencies: [5518, 20823, 20827]

// Module 20822 (createCompounder)
import arrayReduce from "arrayReduce" /* 5518 */;
import words from "words" /* 20823 */;
import deburr from "deburr" /* 20827 */;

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
