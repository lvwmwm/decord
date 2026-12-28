// Module ID: 21219
// Function ID: 21220
// Name: createCompounder
// Dependencies: [5690, 21220, 21224]

// Module 21219 (createCompounder)
import arrayReduce from "arrayReduce" /* 5690 */;
import words from "words" /* 21220 */;
import deburr from "deburr" /* 21224 */;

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
