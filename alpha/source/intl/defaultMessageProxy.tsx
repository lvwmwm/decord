// Module ID: 16063
// Function ID: 16064
// Name: defaultMessageProxy
// Dependencies: [1153, 1116, 16064, 16066, 2]

// Module 16063 (defaultMessageProxy)
import _modDef16066 from "module_16066" /* 16066 */;
import module_1153_mod from "module_1153" /* 1153 */;
import "module_1116";
import messagesProxy from "module_16064" /* 16064 */;
import size from "module_2" /* 2 */;

let module_1153 = module_1153_mod;
const chainMessagesObjects = module_1153.chainMessagesObjects;
module_1153 = module_1153_mod;
const chainMessagesObjects2 = module_1153.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16066));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
