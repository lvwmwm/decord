// Module ID: 8912
// Function ID: 8913
// Name: get ColorPropType
// Dependencies: [8913, 8915, 8916, 8926, 8927, 8928, 8917]

// Module 8912 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8915"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8916"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8926"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8927"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8928"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8917"), set: undefined });

export default obj;
