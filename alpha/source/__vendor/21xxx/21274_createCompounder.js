// Module ID: 21274
// Function ID: 21275
// Name: createCompounder
// Dependencies: [5691, 21275, 21279]

// Module 21274 (createCompounder)
import arrayReduce from "arrayReduce" /* 5691 */;
import words from "words" /* 21275 */;
import deburr from "deburr" /* 21279 */;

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
