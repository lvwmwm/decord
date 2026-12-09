// Module ID: 8545
// Function ID: 8546
// Name: Syntax
// Dependencies: [8546, 8547, 8548]
// Exports: parse, parseLossless

// Module 8545 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8546 */;
import react_nativeDefault from "react-native" /* 8547 */;
import _mod8548 from "module_8548" /* 8548 */;


export const Syntax = _mod8548.Syntax;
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
