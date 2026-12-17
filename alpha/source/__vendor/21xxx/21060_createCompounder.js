// Module ID: 21060
// Function ID: 21061
// Name: createCompounder
// Dependencies: [5614, 21061, 21065]

// Module 21060 (createCompounder)
import arrayReduce from "arrayReduce" /* 5614 */;
import words from "words" /* 21061 */;
import deburr from "deburr" /* 21065 */;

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
