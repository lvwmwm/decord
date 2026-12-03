// Module ID: 8852
// Function ID: 8853
// Name: get ColorPropType
// Dependencies: [8853, 8855, 8856, 8866, 8867, 8868, 8857]

// Module 8852 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8855"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8856"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8866"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8867"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8868"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8857"), set: undefined });

export default obj;
