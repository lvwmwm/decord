// Module ID: 8948
// Function ID: 8949
// Name: get ColorPropType
// Dependencies: [8949, 8951, 8952, 8962, 8963, 8964, 8953]

// Module 8948 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8951"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8952"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8962"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8963"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8964"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8953"), set: undefined });

export default obj;
