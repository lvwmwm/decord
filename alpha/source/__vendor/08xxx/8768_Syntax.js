// Module ID: 8768
// Function ID: 8769
// Name: Syntax
// Dependencies: [8769, 8770, 8771]
// Exports: parse, parseLossless

// Module 8768 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8769 */;
import react_nativeDefault from "react-native" /* 8770 */;
import _mod8771 from "module_8771" /* 8771 */;


export const Syntax = _mod8771.Syntax;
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
