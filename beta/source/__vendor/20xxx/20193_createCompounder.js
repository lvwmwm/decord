// Module ID: 20193
// Function ID: 20194
// Name: createCompounder
// Dependencies: [5937, 20194, 20198]

// Module 20193 (createCompounder)
import arrayReduce from "arrayReduce" /* 5937 */;
import words from "words" /* 20194 */;
import deburr from "deburr" /* 20198 */;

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
