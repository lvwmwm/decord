// Module ID: 16100
// Function ID: 16101
// Dependencies: [16101, 16102, 16110, 16114]

// Module 16100
import _mod16114 from "module_16114" /* 16114 */;
import assign_mod from "assign" /* 16101 */;
import Deflate from "Deflate" /* 16102 */;
import Inflate from "Inflate" /* 16110 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16114);

export default obj;
