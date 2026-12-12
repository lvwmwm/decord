// Module ID: 8597
// Function ID: 8598
// Name: Syntax
// Dependencies: [8598, 8599, 8600]
// Exports: parse, parseLossless

// Module 8597 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8598 */;
import react_nativeDefault from "react-native" /* 8599 */;
import _mod8600 from "module_8600" /* 8600 */;


export const Syntax = _mod8600.Syntax;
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
