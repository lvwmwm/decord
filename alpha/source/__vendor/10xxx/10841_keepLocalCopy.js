// Module ID: 10841
// Function ID: 10842
// Name: keepLocalCopy
// Dependencies: [10842, 10844, 10845, 10846, 10847, 10848, 10850, 10851]

// Module 10841 (keepLocalCopy)
import react_native from "react-native" /* 10842 */;
import react_native2 from "react-native" /* 10844 */;
import react_native3 from "react-native" /* 10845 */;
import errorCodes from "errorCodes" /* 10846 */;
import pickDirectory from "pickDirectory" /* 10847 */;
import pick from "pick" /* 10848 */;
import _mod10850 from "module_10850" /* 10850 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10851 */;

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
export const saveDocuments = _mod10850.saveDocuments;
export { releaseLongTermAccess_export as releaseLongTermAccess };
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
