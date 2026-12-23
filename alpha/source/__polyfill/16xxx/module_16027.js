// Module ID: 16027
// Function ID: 16028
// Dependencies: [16028, 16029, 16037, 16041]

// Module 16027
import _mod16041 from "module_16041" /* 16041 */;
import assign_mod from "assign" /* 16028 */;
import Deflate from "Deflate" /* 16029 */;
import Inflate from "Inflate" /* 16037 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16041);

export default obj;
