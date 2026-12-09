// Module ID: 8888
// Function ID: 8889
// Name: get ColorPropType
// Dependencies: [8889, 8891, 8892, 8902, 8903, 8904, 8893]

// Module 8888 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8891"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8892"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8902"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8903"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8904"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8893"), set: undefined });

export default obj;
