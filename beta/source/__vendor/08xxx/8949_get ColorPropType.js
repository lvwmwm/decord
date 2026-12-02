// Module ID: 8949
// Function ID: 8950
// Name: get ColorPropType
// Dependencies: [8950, 8952, 8953, 8963, 8964, 8965, 8954]

// Module 8949 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8952"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8953"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8963"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8964"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8965"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8954"), set: undefined });

export default obj;
