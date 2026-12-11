// Module ID: 16153
// Function ID: 16154
// Name: GetOptionsObject
// Dependencies: []
// Exports: GetOptionsObject

// Module 16153 (GetOptionsObject)

export function GetOptionsObject(obj) {
  if (undefined === obj) {
    const _Object = Object;
    return Object.create(null);
  } else if (typeof obj === "object") {
    return obj;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Options must be an object");
    throw typeError;
  }
}
