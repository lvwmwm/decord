// Module ID: 10842
// Function ID: 10843
// Name: keepLocalCopy
// Dependencies: [10843, 10845, 10846, 10847, 10848, 10849, 10851, 10852]

// Module 10842 (keepLocalCopy)
import react_native from "react-native" /* 10843 */;
import react_native2 from "react-native" /* 10845 */;
import react_native3 from "react-native" /* 10846 */;
import errorCodes from "errorCodes" /* 10847 */;
import pickDirectory from "pickDirectory" /* 10848 */;
import pick from "pick" /* 10849 */;
import _mod10851 from "module_10851" /* 10851 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10852 */;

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
export const saveDocuments = _mod10851.saveDocuments;
export { releaseLongTermAccess_export as releaseLongTermAccess };
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
