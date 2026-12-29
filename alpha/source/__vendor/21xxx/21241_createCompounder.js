// Module ID: 21241
// Function ID: 21242
// Name: createCompounder
// Dependencies: [5691, 21242, 21246]

// Module 21241 (createCompounder)
import arrayReduce from "arrayReduce" /* 5691 */;
import words from "words" /* 21242 */;
import deburr from "deburr" /* 21246 */;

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
