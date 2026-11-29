// Module ID: 15130
// Function ID: 15131
// Dependencies: [15131, 15132, 15140, 15144]

// Module 15130
import _mod15144 from "module_15144" /* 15144 */;
import assign_mod from "assign" /* 15131 */;
import Deflate from "Deflate" /* 15132 */;
import Inflate from "Inflate" /* 15140 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15144);

export default obj;
