// Module ID: 16753
// Function ID: 16754
// Name: defaultMessageProxy
// Dependencies: [1154, 1117, 16754, 16756, 2]

// Module 16753 (defaultMessageProxy)
import _modDef16756 from "module_16756" /* 16756 */;
import module_1154_mod from "module_1154" /* 1154 */;
import "module_1117";
import messagesProxy from "module_16754" /* 16754 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const chainMessagesObjects = module_1154.chainMessagesObjects;
module_1154 = module_1154_mod;
const chainMessagesObjects2 = module_1154.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16756));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
