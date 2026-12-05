// Module ID: 15896
// Function ID: 15897
// Name: defaultMessageProxy
// Dependencies: [1153, 1116, 15897, 15899, 2]

// Module 15896 (defaultMessageProxy)
import _modDef15899 from "module_15899" /* 15899 */;
import module_1153_mod from "module_1153" /* 1153 */;
import "module_1116";
import messagesProxy from "module_15897" /* 15897 */;
import size from "module_2" /* 2 */;

let module_1153 = module_1153_mod;
const chainMessagesObjects = module_1153.chainMessagesObjects;
module_1153 = module_1153_mod;
const chainMessagesObjects2 = module_1153.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef15899));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
