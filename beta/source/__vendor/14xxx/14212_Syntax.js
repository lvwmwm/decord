// Module ID: 14212
// Function ID: 14213
// Name: Syntax
// Dependencies: [14213, 14214, 14215]
// Exports: parse, parseLossless

// Module 14212 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 14213 */;
import react_nativeDefault from "react-native" /* 14214 */;
import _mod14215 from "module_14215" /* 14215 */;


export const Syntax = _mod14215.Syntax;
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
