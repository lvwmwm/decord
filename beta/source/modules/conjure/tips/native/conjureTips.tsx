// Module ID: 19120
// Function ID: 19121
// Name: conjureTips
// Dependencies: [19121, 19126, 19127, 2]

// Module 19120 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19121 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19126 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19127 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
