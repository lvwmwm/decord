// Module ID: 8598
// Function ID: 8599
// Name: Syntax
// Dependencies: [8599, 8600, 8601]
// Exports: parse, parseLossless

// Module 8598 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8599 */;
import react_nativeDefault from "react-native" /* 8600 */;
import _mod8601 from "module_8601" /* 8601 */;


export const Syntax = _mod8601.Syntax;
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
