// Module ID: 8530
// Function ID: 8531
// Name: Syntax
// Dependencies: [8531, 8532, 8533]
// Exports: parse, parseLossless

// Module 8530 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8531 */;
import react_nativeDefault from "react-native" /* 8532 */;
import _mod8533 from "module_8533" /* 8533 */;


export const Syntax = _mod8533.Syntax;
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
