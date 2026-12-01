// Module ID: 12961
// Function ID: 12962
// Name: createConversationHeader
// Dependencies: [8226, 8822, 12962, 1112, 4148, 12024, 2]
// Exports: default, findConversationHeaderRowIndex

// Module 12961 (createConversationHeader)
import intl2 from "intl" /* 1112 */;
import _modDef4148 from "module_4148" /* 4148 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8822 */;
import computeScrollData from "computeScrollData" /* 12024 */;
import AssetRegistryDefault from "AssetRegistry" /* 12962 */;
import RowGeneratorConstants from "RowGeneratorConstants" /* 8226 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ RowType: c3, SeparatorType: closure_4 } = RowGeneratorConstants);
const result = size.fileFinishedImporting("modules/conversations/native/createConversationHeader.tsx");

export default function createConversationHeader(conversationId) {
  let intl;
  let obj2;
  const obj = { conversationId: conversationId.id, channelId: conversationId.channelId, startMessageId: conversationId.startMessageId, title: conversationId.title, expandIconUrl: obj2.getAssetUriForEmbed(AssetRegistryDefault), expandAccessibilityLabel: intl.string(_modDef4148.pU5Dut) };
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
