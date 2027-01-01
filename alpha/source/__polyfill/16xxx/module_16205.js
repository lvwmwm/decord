// Module ID: 16205
// Function ID: 16206
// Dependencies: [16206, 16207, 16215, 16219]

// Module 16205
import _mod16219 from "module_16219" /* 16219 */;
import assign_mod from "assign" /* 16206 */;
import Deflate from "Deflate" /* 16207 */;
import Inflate from "Inflate" /* 16215 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16219);

export default obj;
