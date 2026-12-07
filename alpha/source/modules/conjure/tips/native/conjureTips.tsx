// Module ID: 19117
// Function ID: 19118
// Name: conjureTips
// Dependencies: [19118, 19123, 19124, 2]

// Module 19117 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19118 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19123 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19124 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
