// Module ID: 20855
// Function ID: 20856
// Name: createCompounder
// Dependencies: [5539, 20856, 20860]

// Module 20855 (createCompounder)
import arrayReduce from "arrayReduce" /* 5539 */;
import words from "words" /* 20856 */;
import deburr from "deburr" /* 20860 */;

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
