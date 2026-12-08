// Module ID: 8896
// Function ID: 8897
// Name: get ColorPropType
// Dependencies: [8897, 8899, 8900, 8910, 8911, 8912, 8901]

// Module 8896 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8899"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8900"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8910"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8911"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8912"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8901"), set: undefined });

export default obj;
