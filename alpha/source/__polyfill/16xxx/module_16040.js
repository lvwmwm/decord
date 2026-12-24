// Module ID: 16040
// Function ID: 16041
// Dependencies: [16041, 16042, 16050, 16054]

// Module 16040
import _mod16054 from "module_16054" /* 16054 */;
import assign_mod from "assign" /* 16041 */;
import Deflate from "Deflate" /* 16042 */;
import Inflate from "Inflate" /* 16050 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16054);

export default obj;
