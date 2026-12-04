// Module ID: 14271
// Function ID: 14272
// Name: Syntax
// Dependencies: [14272, 14273, 14274]
// Exports: parse, parseLossless

// Module 14271 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 14272 */;
import react_nativeDefault from "react-native" /* 14273 */;
import _mod14274 from "module_14274" /* 14274 */;


export const Syntax = _mod14274.Syntax;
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
