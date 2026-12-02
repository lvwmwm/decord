// Module ID: 14270
// Function ID: 14271
// Name: Syntax
// Dependencies: [14271, 14272, 14273]
// Exports: parse, parseLossless

// Module 14270 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 14271 */;
import react_nativeDefault from "react-native" /* 14272 */;
import _mod14273 from "module_14273" /* 14273 */;


export const Syntax = _mod14273.Syntax;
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
