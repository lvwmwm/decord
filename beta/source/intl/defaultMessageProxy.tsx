// Module ID: 15626
// Function ID: 15627
// Name: defaultMessageProxy
// Dependencies: [1152, 1115, 15627, 15629, 2]

// Module 15626 (defaultMessageProxy)
import _modDef15629 from "module_15629" /* 15629 */;
import module_1152_mod from "module_1152" /* 1152 */;
import "module_1115";
import messagesProxy from "module_15627" /* 15627 */;
import size from "module_2" /* 2 */;

let module_1152 = module_1152_mod;
const chainMessagesObjects = module_1152.chainMessagesObjects;
module_1152 = module_1152_mod;
const chainMessagesObjects2 = module_1152.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef15629));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
