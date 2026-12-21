// Module ID: 15910
// Function ID: 15911
// Dependencies: [15911, 15912, 15920, 15924]

// Module 15910
import _mod15924 from "module_15924" /* 15924 */;
import assign_mod from "assign" /* 15911 */;
import Deflate from "Deflate" /* 15912 */;
import Inflate from "Inflate" /* 15920 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15924);

export default obj;
