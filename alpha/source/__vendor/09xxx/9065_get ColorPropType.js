// Module ID: 9065
// Function ID: 9066
// Name: get ColorPropType
// Dependencies: [9066, 9068, 9069, 9079, 9080, 9081, 9070]

// Module 9065 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_9068"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_9069"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_9079"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_9080"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_9081"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_9070"), set: undefined });

export default obj;
