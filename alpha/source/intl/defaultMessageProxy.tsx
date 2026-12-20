// Module ID: 16469
// Function ID: 16470
// Name: defaultMessageProxy
// Dependencies: [1154, 1117, 16470, 16472, 2]

// Module 16469 (defaultMessageProxy)
import _modDef16472 from "module_16472" /* 16472 */;
import module_1154_mod from "module_1154" /* 1154 */;
import "module_1117";
import messagesProxy from "module_16470" /* 16470 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const chainMessagesObjects = module_1154.chainMessagesObjects;
module_1154 = module_1154_mod;
const chainMessagesObjects2 = module_1154.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16472));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
