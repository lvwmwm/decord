// Module ID: 10931
// Function ID: 10932
// Name: keepLocalCopy
// Dependencies: [10932, 10934, 10935, 10936, 10937, 10938, 10940, 10941]

// Module 10931 (keepLocalCopy)
import react_native from "react-native" /* 10932 */;
import react_native2 from "react-native" /* 10934 */;
import react_native3 from "react-native" /* 10935 */;
import errorCodes from "errorCodes" /* 10936 */;
import pickDirectory from "pickDirectory" /* 10937 */;
import pick from "pick" /* 10938 */;
import _mod10940 from "module_10940" /* 10940 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10941 */;

const errorCodes_export = errorCodes.errorCodes;
const pickDirectory_export = pickDirectory.pickDirectory;
const pick_export = pick.pick;
const releaseLongTermAccess_export = releaseLongTermAccess.releaseLongTermAccess;

export const isKnownType = react_native.isKnownType;
export const keepLocalCopy = react_native2.keepLocalCopy;
export const types = react_native3.types;
export { errorCodes_export as errorCodes };
export const isErrorWithCode = errorCodes.isErrorWithCode;
export { pickDirectory_export as pickDirectory };
export { pick_export as pick };
export const saveDocuments = _mod10940.saveDocuments;
export { releaseLongTermAccess_export as releaseLongTermAccess };
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
