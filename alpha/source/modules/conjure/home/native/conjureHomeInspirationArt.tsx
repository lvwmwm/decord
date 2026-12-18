// Module ID: 19745
// Function ID: 19746
// Name: conjureHomeInspirationArt
// Dependencies: [19746, 19747, 19748, 19749, 19750, 19751, 19752, 19753, 2, 19754]
// Exports: conjureHomeCarouselEntries

// Module 19745 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19746 */;
import AssetRegistry2 from "AssetRegistry" /* 19747 */;
import AssetRegistry3 from "AssetRegistry" /* 19748 */;
import AssetRegistry4 from "AssetRegistry" /* 19749 */;
import AssetRegistry5 from "AssetRegistry" /* 19750 */;
import AssetRegistry6 from "AssetRegistry" /* 19751 */;
import AssetRegistry7 from "AssetRegistry" /* 19752 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19753 */;
import AssetRegistry8 from "AssetRegistry" /* 19754 */;
import size from "module_2" /* 2 */;

let obj = { "server-calendar": AssetRegistry, "cowboy-chat-bot": AssetRegistry2, "library-voice-channel": AssetRegistry3, "flappy-discord": AssetRegistry4, "no-yelling": AssetRegistry5, "what-should-we-play": AssetRegistry6, "kd-tracker": AssetRegistry7 };
let result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeInspirationArt.tsx");

export default obj;
export const CONJURE_HOME_INSPIRATION_BACKDROP = AssetRegistry8;
export function conjureHomeCarouselEntries() {
  obj = conjureHomeInspirationEntries;
  const result = obj.conjureHomeInspirationEntries();
  return result.filter((item) => null != obj[item.id]);
}
