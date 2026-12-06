// Module ID: 20586
// Function ID: 20587
// Name: createCompounder
// Dependencies: [5486, 20587, 20591]

// Module 20586 (createCompounder)
import arrayReduce from "arrayReduce" /* 5486 */;
import words from "words" /* 20587 */;
import deburr from "deburr" /* 20591 */;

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
