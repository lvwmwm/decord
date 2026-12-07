// Module ID: 8522
// Function ID: 8523
// Name: Syntax
// Dependencies: [8523, 8524, 8525]
// Exports: parse, parseLossless

// Module 8522 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8523 */;
import react_nativeDefault from "react-native" /* 8524 */;
import _mod8525 from "module_8525" /* 8525 */;


export const Syntax = _mod8525.Syntax;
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
