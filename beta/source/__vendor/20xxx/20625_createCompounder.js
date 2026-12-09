// Module ID: 20625
// Function ID: 20626
// Name: createCompounder
// Dependencies: [5486, 20626, 20630]

// Module 20625 (createCompounder)
import arrayReduce from "arrayReduce" /* 5486 */;
import words from "words" /* 20626 */;
import deburr from "deburr" /* 20630 */;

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
