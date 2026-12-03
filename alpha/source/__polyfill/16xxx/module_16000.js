// Module ID: 16000
// Function ID: 16001
// Dependencies: [16001, 15949, 15945, 15946, 15965, 16002, 16003, 15968]

// Module 16000
import _mod15945 from "module_15945" /* 15945 */;
import _mod15946 from "module_15946" /* 15946 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15965 from "module_15965" /* 15965 */;
import _mod15968 from "module_15968" /* 15968 */;
import _mod16002 from "module_16002" /* 16002 */;
import _mod16003 from "module_16003" /* 16003 */;
import prop from "module_16001" /* 16001 */;

let closure_5 = _mod15949("".slice);
let closure_6 = _mod15949("".replace);
let closure_7 = _mod15949([].join);
let tmp = _mod15945 && !_mod15946(() => 8 !== defineProperty(() => {

}, "length", { value: 8 }).length);
let closure_8 = tmp;
const str = String(String);
let closure_9 = str.split("String");
const fn = (toString, toString2, arg2) => {
  let text = toString2;
  const tmp = String;
  if ("Symbol(" === closure_5(String(toString2), 0, 7)) {
    text = `${"[" + closure_6(tmp(toString2), /^Symbol\(([^)]*)\).*$/, "$1")}]`;
  }
  let text1 = text;
  const tmp4 = arg2 && arg2.getter;
  if (tmp4) {
    text1 = `get ${tmp2}`;
  }
  let text2 = text1;
  const tmp6 = arg2 && arg2.setter;
  if (tmp6) {
    text2 = `set ${tmp5}`;
  }
  const tmp10 = _mod15965(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16002.CONFIGURABLE && toString.name !== text2;
    _mod16002.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod15945) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(15965)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod15965(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod15945) {
            defineProperty(toString, "prototype", { writable: false });
          }
        }
      }
    }
    if (toString.prototype) {
      toString.prototype = undefined;
    }
  } catch (err) {
  }
  const tmp8Result = _mod16003;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod15965(enforceResult, "source")) {
    let str10 = "";
    const tmp21 = closure_7;
    const tmp22 = closure_9;
    if (typeof text2 === "string") {
      str10 = text2;
    }
    enforceResult.source = tmp21(tmp22, str10);
  }
  return toString;
};
function toString() {
  const self = this;
  let source = _mod15968(this);
  if (source) {
    const tmpResult = _mod16003;
    source = tmpResult.get(self).source;
  }
  if (!source) {
    source = prop(self);
  }
  return source;
}
fn(toString, "toString");
prototype.toString = toString;

export default fn;
