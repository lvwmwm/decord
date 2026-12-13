// Module ID: 20843
// Function ID: 20844
// Name: createCompounder
// Dependencies: [5539, 20844, 20848]

// Module 20843 (createCompounder)
import arrayReduce from "arrayReduce" /* 5539 */;
import words from "words" /* 20844 */;
import deburr from "deburr" /* 20848 */;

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
