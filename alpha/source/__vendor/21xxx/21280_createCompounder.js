// Module ID: 21280
// Function ID: 21281
// Name: createCompounder
// Dependencies: [5691, 21281, 21285]

// Module 21280 (createCompounder)
import arrayReduce from "arrayReduce" /* 5691 */;
import words from "words" /* 21281 */;
import deburr from "deburr" /* 21285 */;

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
