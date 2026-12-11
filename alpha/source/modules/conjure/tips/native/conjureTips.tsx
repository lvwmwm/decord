// Module ID: 19227
// Function ID: 19228
// Name: conjureTips
// Dependencies: [19228, 19235, 19236, 2]

// Module 19227 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19228 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19235 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19236 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
