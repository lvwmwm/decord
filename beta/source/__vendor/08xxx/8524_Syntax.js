// Module ID: 8524
// Function ID: 8525
// Name: Syntax
// Dependencies: [8525, 8526, 8527]
// Exports: parse, parseLossless

// Module 8524 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8525 */;
import react_nativeDefault from "react-native" /* 8526 */;
import _mod8527 from "module_8527" /* 8527 */;


export const Syntax = _mod8527.Syntax;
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
