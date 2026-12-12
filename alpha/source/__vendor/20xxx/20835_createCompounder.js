// Module ID: 20835
// Function ID: 20836
// Name: createCompounder
// Dependencies: [5539, 20836, 20840]

// Module 20835 (createCompounder)
import arrayReduce from "arrayReduce" /* 5539 */;
import words from "words" /* 20836 */;
import deburr from "deburr" /* 20840 */;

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
