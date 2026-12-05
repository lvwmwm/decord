// Module ID: 8887
// Function ID: 8888
// Name: get ColorPropType
// Dependencies: [8888, 8890, 8891, 8901, 8902, 8903, 8892]

// Module 8887 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8890"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8891"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8901"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8902"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8903"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8892"), set: undefined });

export default obj;
