// Module ID: 8549
// Function ID: 8550
// Name: Syntax
// Dependencies: [8550, 8551, 8552]
// Exports: parse, parseLossless

// Module 8549 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8550 */;
import react_nativeDefault from "react-native" /* 8551 */;
import _mod8552 from "module_8552" /* 8552 */;


export const Syntax = _mod8552.Syntax;
export function parse(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseToAstString = react_nativeDefault.parseToAstString;
  react_nativeDefault;
  return decodeAstJson(parseToAstString(arg0, arg1, arg2));
}
export function parseLossless(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseLosslessToAstString = react_nativeDefault.parseLosslessToAstString;
  react_nativeDefault;
  return decodeAstJson(parseLosslessToAstString(arg0, arg1, arg2));
}
