// Module ID: 16022
// Function ID: 16023
// Name: defaultMessageProxy
// Dependencies: [1153, 1116, 16023, 16025, 2]

// Module 16022 (defaultMessageProxy)
import _modDef16025 from "module_16025" /* 16025 */;
import module_1153_mod from "module_1153" /* 1153 */;
import "module_1116";
import messagesProxy from "module_16023" /* 16023 */;
import size from "module_2" /* 2 */;

let module_1153 = module_1153_mod;
const chainMessagesObjects = module_1153.chainMessagesObjects;
module_1153 = module_1153_mod;
const chainMessagesObjects2 = module_1153.chainMessagesObjects;
const chainMessagesObjectsResult = chainMessagesObjects(messagesProxy, chainMessagesObjects2(messagesProxy, _modDef16025));
const result = size.fileFinishedImporting("intl/defaultMessageProxy.tsx");

export const _defaultMessages = chainMessagesObjectsResult;
