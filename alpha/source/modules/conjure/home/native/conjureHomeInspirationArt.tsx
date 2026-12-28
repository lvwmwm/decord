// Module ID: 19847
// Function ID: 19848
// Name: conjureHomeInspirationArt
// Dependencies: [19848, 19849, 19850, 19851, 19852, 19853, 19854, 19855, 2, 19856]
// Exports: conjureHomeCarouselEntries

// Module 19847 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19848 */;
import AssetRegistry2 from "AssetRegistry" /* 19849 */;
import AssetRegistry3 from "AssetRegistry" /* 19850 */;
import AssetRegistry4 from "AssetRegistry" /* 19851 */;
import AssetRegistry5 from "AssetRegistry" /* 19852 */;
import AssetRegistry6 from "AssetRegistry" /* 19853 */;
import AssetRegistry7 from "AssetRegistry" /* 19854 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19855 */;
import AssetRegistry8 from "AssetRegistry" /* 19856 */;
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
