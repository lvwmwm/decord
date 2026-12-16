// Module ID: 16247
// Function ID: 16248
// Name: defaultMessageProxy
// Dependencies: [1154, 1117, 16248, 16250, 2]

// Module 16247 (defaultMessageProxy)
import _modDef16250 from "module_16250" /* 16250 */;
import module_1154_mod from "module_1154" /* 1154 */;
import "module_1117";
import messagesProxy from "module_16248" /* 16248 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const chainMessagesObjects = module_1154.chainMessagesObjects;
module_1154 = module_1154_mod;
const chainMessagesObjects2 = module_1154.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16250));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
