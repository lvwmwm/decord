// Module ID: 15905
// Function ID: 15906
// Dependencies: [15906, 15907, 15915, 15919]

// Module 15905
import _mod15919 from "module_15919" /* 15919 */;
import assign_mod from "assign" /* 15906 */;
import Deflate from "Deflate" /* 15907 */;
import Inflate from "Inflate" /* 15915 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod15919);

export default obj;
