// Module ID: 21194
// Function ID: 21195
// Name: createCompounder
// Dependencies: [5688, 21195, 21199]

// Module 21194 (createCompounder)
import arrayReduce from "arrayReduce" /* 5688 */;
import words from "words" /* 21195 */;
import deburr from "deburr" /* 21199 */;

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
