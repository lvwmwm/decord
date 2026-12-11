// Module ID: 11005
// Function ID: 11006
// Name: keepLocalCopy
// Dependencies: [11006, 11008, 11009, 11010, 11011, 11012, 11014, 11015]

// Module 11005 (keepLocalCopy)
import react_native from "react-native" /* 11006 */;
import react_native2 from "react-native" /* 11008 */;
import react_native3 from "react-native" /* 11009 */;
import errorCodes from "errorCodes" /* 11010 */;
import pickDirectory from "pickDirectory" /* 11011 */;
import pick from "pick" /* 11012 */;
import _mod11014 from "module_11014" /* 11014 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11015 */;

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
export const saveDocuments = _mod11014.saveDocuments;
export { releaseLongTermAccess_export as releaseLongTermAccess };
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
