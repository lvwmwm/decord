// Module ID: 8581
// Function ID: 8582
// Name: Syntax
// Dependencies: [8582, 8583, 8584]
// Exports: parse, parseLossless

// Module 8581 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8582 */;
import react_nativeDefault from "react-native" /* 8583 */;
import _mod8584 from "module_8584" /* 8584 */;


export const Syntax = _mod8584.Syntax;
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
