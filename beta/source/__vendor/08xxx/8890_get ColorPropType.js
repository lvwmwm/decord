// Module ID: 8890
// Function ID: 8891
// Name: get ColorPropType
// Dependencies: [8891, 8893, 8894, 8904, 8905, 8906, 8895]

// Module 8890 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8893"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8894"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8904"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8905"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8906"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8895"), set: undefined });

export default obj;
