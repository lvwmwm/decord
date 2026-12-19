// Module ID: 21065
// Function ID: 21066
// Name: createCompounder
// Dependencies: [5591, 21066, 21070]

// Module 21065 (createCompounder)
import arrayReduce from "arrayReduce" /* 5591 */;
import words from "words" /* 21066 */;
import deburr from "deburr" /* 21070 */;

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
