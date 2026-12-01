// Module ID: 15131
// Function ID: 15132
// Dependencies: [15132, 15133, 15141, 15145]

// Module 15131
import _mod15145 from "module_15145" /* 15145 */;
import assign_mod from "assign" /* 15132 */;
import Deflate from "Deflate" /* 15133 */;
import Inflate from "Inflate" /* 15141 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15145);

export default obj;
