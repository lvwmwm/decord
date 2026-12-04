// Module ID: 8915
// Function ID: 8916
// Name: get ColorPropType
// Dependencies: [8916, 8918, 8919, 8929, 8930, 8931, 8920]

// Module 8915 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8918"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8919"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8929"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8930"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8931"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8920"), set: undefined });

export default obj;
