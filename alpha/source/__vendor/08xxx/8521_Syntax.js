// Module ID: 8521
// Function ID: 8522
// Name: Syntax
// Dependencies: [8522, 8523, 8524]
// Exports: parse, parseLossless

// Module 8521 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8522 */;
import react_nativeDefault from "react-native" /* 8523 */;
import _mod8524 from "module_8524" /* 8524 */;


export const Syntax = _mod8524.Syntax;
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
