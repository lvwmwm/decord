// Module ID: 16105
// Function ID: 16106
// Name: defaultMessageProxy
// Dependencies: [1153, 1116, 16106, 16108, 2]

// Module 16105 (defaultMessageProxy)
import _modDef16108 from "module_16108" /* 16108 */;
import module_1153_mod from "module_1153" /* 1153 */;
import "module_1116";
import messagesProxy from "module_16106" /* 16106 */;
import size from "module_2" /* 2 */;

let module_1153 = module_1153_mod;
const chainMessagesObjects = module_1153.chainMessagesObjects;
module_1153 = module_1153_mod;
const chainMessagesObjects2 = module_1153.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16108));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
