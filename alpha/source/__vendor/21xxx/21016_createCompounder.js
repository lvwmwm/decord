// Module ID: 21016
// Function ID: 21017
// Name: createCompounder
// Dependencies: [5608, 21017, 21021]

// Module 21016 (createCompounder)
import arrayReduce from "arrayReduce" /* 5608 */;
import words from "words" /* 21017 */;
import deburr from "deburr" /* 21021 */;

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
