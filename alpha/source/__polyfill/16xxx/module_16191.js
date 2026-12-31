// Module ID: 16191
// Function ID: 16192
// Dependencies: [16192, 16193, 16201, 16205]

// Module 16191
import _mod16205 from "module_16205" /* 16205 */;
import assign_mod from "assign" /* 16192 */;
import Deflate from "Deflate" /* 16193 */;
import Inflate from "Inflate" /* 16201 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16205);

export default obj;
