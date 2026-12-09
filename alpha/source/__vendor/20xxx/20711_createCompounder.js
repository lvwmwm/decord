// Module ID: 20711
// Function ID: 20712
// Name: createCompounder
// Dependencies: [5503, 20712, 20716]

// Module 20711 (createCompounder)
import arrayReduce from "arrayReduce" /* 5503 */;
import words from "words" /* 20712 */;
import deburr from "deburr" /* 20716 */;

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
