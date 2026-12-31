// Module ID: 16463
// Function ID: 16464
// Name: ConjureBotProfileOriginalCreator
// Dependencies: [19, 21, 5835, 16359, 16361, 11355, 2]
// Exports: default

// Module 16463 (ConjureBotProfileOriginalCreator)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ConjureAppProfileCreator from "ConjureAppProfileCreator" /* 11355 */;
import useConjureBotApplicationDefault from "useConjureBotApplication" /* 16359 */;
import useConjureBotProfileFooterDefault from "useConjureBotProfileFooter" /* 16361 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function closeProfile() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
}
function BotOriginalCreator(guildId) {
  guildId = guildId.guildId;
  const tmp2 = useConjureBotProfileFooterDefault(guildId.application, guildId);
  let originalCreator;
  if (tmp2 != null) {
    originalCreator = tmp2.originalCreator;
  }
  let tmp4 = null;
  if (null != originalCreator) {
    tmp4 = jsx(ConjureAppProfileCreator.ConjureAppOriginalCreator, { originalCreator: tmp2.originalCreator, guildId, onClose: closeProfile });
  }
  return tmp4;
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileOriginalCreator.tsx");

export default function ConjureBotProfileOriginalCreator(guildId) {
  guildId = guildId.guildId;
  const tmp2 = useConjureBotApplicationDefault(guildId.user, "ConjureBotProfileOriginalCreator");
  let tmp4Result = null;
  if (null != tmp2) {
    const obj = { application: tmp2, guildId };
    const tmp4 = jsx;
    const tmp5 = BotOriginalCreator;
    if (guildId == null) {
      guildId = null;
    }
    tmp4Result = tmp4(tmp5, obj);
  }
  return tmp4Result;
};
