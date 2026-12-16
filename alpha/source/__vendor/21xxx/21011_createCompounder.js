// Module ID: 21011
// Function ID: 21012
// Name: createCompounder
// Dependencies: [5608, 21012, 21016]

// Module 21011 (createCompounder)
import arrayReduce from "arrayReduce" /* 5608 */;
import words from "words" /* 21012 */;
import deburr from "deburr" /* 21016 */;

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
