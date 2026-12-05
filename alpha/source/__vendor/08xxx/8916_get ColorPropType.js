// Module ID: 8916
// Function ID: 8917
// Name: get ColorPropType
// Dependencies: [8917, 8919, 8920, 8930, 8931, 8932, 8921]

// Module 8916 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8919"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8920"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8930"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8931"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8932"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8921"), set: undefined });

export default obj;
