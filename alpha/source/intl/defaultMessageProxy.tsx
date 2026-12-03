// Module ID: 15827
// Function ID: 15828
// Name: defaultMessageProxy
// Dependencies: [1152, 1115, 15828, 15830, 2]

// Module 15827 (defaultMessageProxy)
import _modDef15830 from "module_15830" /* 15830 */;
import module_1152_mod from "module_1152" /* 1152 */;
import "module_1115";
import messagesProxy from "module_15828" /* 15828 */;
import size from "module_2" /* 2 */;

let module_1152 = module_1152_mod;
const chainMessagesObjects = module_1152.chainMessagesObjects;
module_1152 = module_1152_mod;
const chainMessagesObjects2 = module_1152.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef15830));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
