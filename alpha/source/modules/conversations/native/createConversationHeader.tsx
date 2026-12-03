// Module ID: 12700
// Function ID: 12701
// Name: createConversationHeader
// Dependencies: [8309, 8341, 12701, 1112, 4228, 11326, 2]
// Exports: default, findConversationHeaderRowIndex

// Module 12700 (createConversationHeader)
import intl2 from "intl" /* 1112 */;
import _modDef4228 from "module_4228" /* 4228 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8341 */;
import computeScrollData from "computeScrollData" /* 11326 */;
import AssetRegistryDefault from "AssetRegistry" /* 12701 */;
import RowGeneratorConstants from "RowGeneratorConstants" /* 8309 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ RowType: c3, SeparatorType: closure_4 } = RowGeneratorConstants);
const result = size.fileFinishedImporting("modules/conversations/native/createConversationHeader.tsx");

export default function createConversationHeader(conversationId) {
  let intl;
  let obj2;
  const obj = { conversationId: conversationId.id, channelId: conversationId.channelId, startMessageId: conversationId.startMessageId, title: conversationId.title, expandIconUrl: obj2.getAssetUriForEmbed(AssetRegistryDefault), expandAccessibilityLabel: intl.string(_modDef4228.pU5Dut) };
  obj2 = renderer_EmbedUtils;
  intl = intl2.intl;
  return obj;
};
export function findConversationHeaderRowIndex(previousRows, startMessageId) {
  const obj = computeScrollData;
  const findMessageRowIndexResult = obj.findMessageRowIndex(previousRows, startMessageId.startMessageId);
  if (null != findMessageRowIndexResult) {
    let type;
    if (previousRows[findMessageRowIndexResult + 1] != null) {
      type = tmp2.type;
    }
    let sum;
    if (type === constants.SEPARATOR) {
      if (previousRows[findMessageRowIndexResult + 1].id === constants2.CONVERSATION) {
        sum = findMessageRowIndexResult + 1;
      }
    }
    return sum;
  }
}
