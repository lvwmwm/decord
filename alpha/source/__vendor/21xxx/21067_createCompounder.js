// Module ID: 21067
// Function ID: 21068
// Name: createCompounder
// Dependencies: [5591, 21068, 21072]

// Module 21067 (createCompounder)
import arrayReduce from "arrayReduce" /* 5591 */;
import words from "words" /* 21068 */;
import deburr from "deburr" /* 21072 */;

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
