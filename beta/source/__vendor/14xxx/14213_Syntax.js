// Module ID: 14213
// Function ID: 14214
// Name: Syntax
// Dependencies: [14214, 14215, 14216]
// Exports: parse, parseLossless

// Module 14213 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 14214 */;
import react_nativeDefault from "react-native" /* 14215 */;
import _mod14216 from "module_14216" /* 14216 */;


export const Syntax = _mod14216.Syntax;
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
