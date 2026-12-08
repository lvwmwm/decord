// Module ID: 10939
// Function ID: 10940
// Name: keepLocalCopy
// Dependencies: [10940, 10942, 10943, 10944, 10945, 10946, 10948, 10949]

// Module 10939 (keepLocalCopy)
import react_native from "react-native" /* 10940 */;
import react_native2 from "react-native" /* 10942 */;
import react_native3 from "react-native" /* 10943 */;
import errorCodes from "errorCodes" /* 10944 */;
import pickDirectory from "pickDirectory" /* 10945 */;
import pick from "pick" /* 10946 */;
import _mod10948 from "module_10948" /* 10948 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10949 */;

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
export const saveDocuments = _mod10948.saveDocuments;
export { releaseLongTermAccess_export as releaseLongTermAccess };
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
