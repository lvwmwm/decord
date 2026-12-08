// Module ID: 20649
// Function ID: 20650
// Name: createCompounder
// Dependencies: [5489, 20650, 20654]

// Module 20649 (createCompounder)
import arrayReduce from "arrayReduce" /* 5489 */;
import words from "words" /* 20650 */;
import deburr from "deburr" /* 20654 */;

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
