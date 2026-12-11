// Module ID: 20790
// Function ID: 20791
// Name: createCompounder
// Dependencies: [5541, 20791, 20795]

// Module 20790 (createCompounder)
import arrayReduce from "arrayReduce" /* 5541 */;
import words from "words" /* 20791 */;
import deburr from "deburr" /* 20795 */;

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
