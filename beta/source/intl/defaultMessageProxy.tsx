// Module ID: 15625
// Function ID: 15626
// Name: defaultMessageProxy
// Dependencies: [1152, 1115, 15626, 15628, 2]

// Module 15625 (defaultMessageProxy)
import _modDef15628 from "module_15628" /* 15628 */;
import module_1152_mod from "module_1152" /* 1152 */;
import "module_1115";
import messagesProxy from "module_15626" /* 15626 */;
import size from "module_2" /* 2 */;

let module_1152 = module_1152_mod;
const chainMessagesObjects = module_1152.chainMessagesObjects;
module_1152 = module_1152_mod;
const chainMessagesObjects2 = module_1152.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef15628));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
