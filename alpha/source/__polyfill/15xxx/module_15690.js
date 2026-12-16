// Module ID: 15690
// Function ID: 15691
// Dependencies: [15691, 15692, 15700, 15704]

// Module 15690
import _mod15704 from "module_15704" /* 15704 */;
import assign_mod from "assign" /* 15691 */;
import Deflate from "Deflate" /* 15692 */;
import Inflate from "Inflate" /* 15700 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15704);

export default obj;
