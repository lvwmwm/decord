// Module ID: 15600
// Function ID: 15601
// Dependencies: [15601, 15602, 15610, 15614]

// Module 15600
import _mod15614 from "module_15614" /* 15614 */;
import assign_mod from "assign" /* 15601 */;
import Deflate from "Deflate" /* 15602 */;
import Inflate from "Inflate" /* 15610 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15614);

export default obj;
