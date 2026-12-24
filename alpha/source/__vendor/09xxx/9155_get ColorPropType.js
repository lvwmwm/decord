// Module ID: 9155
// Function ID: 9156
// Name: get ColorPropType
// Dependencies: [9156, 9158, 9159, 9169, 9170, 9171, 9160]

// Module 9155 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_9158"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_9159"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_9169"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_9170"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_9171"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_9160"), set: undefined });

export default obj;
