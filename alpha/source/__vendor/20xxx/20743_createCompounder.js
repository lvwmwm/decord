// Module ID: 20743
// Function ID: 20744
// Name: createCompounder
// Dependencies: [5454, 20744, 20748]

// Module 20743 (createCompounder)
import arrayReduce from "arrayReduce" /* 5454 */;
import words from "words" /* 20744 */;
import deburr from "deburr" /* 20748 */;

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
