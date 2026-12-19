// Module ID: 15902
// Function ID: 15903
// Dependencies: [15903, 15904, 15912, 15916]

// Module 15902
import _mod15916 from "module_15916" /* 15916 */;
import assign_mod from "assign" /* 15903 */;
import Deflate from "Deflate" /* 15904 */;
import Inflate from "Inflate" /* 15912 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15916);

export default obj;
