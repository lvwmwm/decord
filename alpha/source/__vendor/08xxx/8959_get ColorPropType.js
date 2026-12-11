// Module ID: 8959
// Function ID: 8960
// Name: get ColorPropType
// Dependencies: [8960, 8962, 8963, 8973, 8974, 8975, 8964]

// Module 8959 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8962"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8963"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8973"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8974"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8975"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8964"), set: undefined });

export default obj;
