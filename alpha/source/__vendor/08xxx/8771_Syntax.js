// Module ID: 8771
// Function ID: 8772
// Name: Syntax
// Dependencies: [8772, 8773, 8774]
// Exports: parse, parseLossless

// Module 8771 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8772 */;
import react_nativeDefault from "react-native" /* 8773 */;
import _mod8774 from "module_8774" /* 8774 */;


export const Syntax = _mod8774.Syntax;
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
