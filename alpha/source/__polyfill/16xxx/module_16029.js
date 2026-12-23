// Module ID: 16029
// Function ID: 16030
// Dependencies: [16030, 16031, 16039, 16043]

// Module 16029
import _mod16043 from "module_16043" /* 16043 */;
import assign_mod from "assign" /* 16030 */;
import Deflate from "Deflate" /* 16031 */;
import Inflate from "Inflate" /* 16039 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16043);

export default obj;
