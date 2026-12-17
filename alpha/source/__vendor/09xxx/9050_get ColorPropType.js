// Module ID: 9050
// Function ID: 9051
// Name: get ColorPropType
// Dependencies: [9051, 9053, 9054, 9064, 9065, 9066, 9055]

// Module 9050 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_9053"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_9054"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_9064"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_9065"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_9066"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_9055"), set: undefined });

export default obj;
