// Module ID: 16048
// Function ID: 16049
// Dependencies: [16049, 16050, 16058, 16062]

// Module 16048
import _mod16062 from "module_16062" /* 16062 */;
import assign_mod from "assign" /* 16049 */;
import Deflate from "Deflate" /* 16050 */;
import Inflate from "Inflate" /* 16058 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16062);

export default obj;
