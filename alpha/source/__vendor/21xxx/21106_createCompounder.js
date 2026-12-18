// Module ID: 21106
// Function ID: 21107
// Name: createCompounder
// Dependencies: [5619, 21107, 21111]

// Module 21106 (createCompounder)
import arrayReduce from "arrayReduce" /* 5619 */;
import words from "words" /* 21107 */;
import deburr from "deburr" /* 21111 */;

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
