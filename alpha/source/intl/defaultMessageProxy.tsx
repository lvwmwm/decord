// Module ID: 16609
// Function ID: 16610
// Name: defaultMessageProxy
// Dependencies: [1154, 1117, 16610, 16612, 2]

// Module 16609 (defaultMessageProxy)
import _modDef16612 from "module_16612" /* 16612 */;
import module_1154_mod from "module_1154" /* 1154 */;
import "module_1117";
import messagesProxy from "module_16610" /* 16610 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const chainMessagesObjects = module_1154.chainMessagesObjects;
module_1154 = module_1154_mod;
const chainMessagesObjects2 = module_1154.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16612));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
