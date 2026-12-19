// Module ID: 9037
// Function ID: 9038
// Name: get ColorPropType
// Dependencies: [9038, 9040, 9041, 9051, 9052, 9053, 9042]

// Module 9037 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_9040"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_9041"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_9051"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_9052"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_9053"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_9042"), set: undefined });

export default obj;
