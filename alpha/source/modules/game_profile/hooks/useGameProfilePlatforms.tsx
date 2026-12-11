// Module ID: 9581
// Function ID: 9582
// Name: useGameProfilePlatforms
// Dependencies: [19, 8799, 1113, 2]
// Exports: default, getGameProfilePlatformText

// Module 9581 (useGameProfilePlatforms)
import intl7 from "intl" /* 1113 */;
import PlatformType from "PlatformType" /* 8799 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set;

let items = [PlatformType.PlatformType.DESKTOP, "mobile", PlatformType.PlatformType.XBOX, PlatformType.PlatformType.PLAYSTATION, PlatformType.PlatformType.NINTENDO, PlatformType.PlatformType.ROBLOX];
const result = size.fileFinishedImporting("modules/game_profile/hooks/useGameProfilePlatforms.tsx");

export default function useGameProfilePlatforms(platforms) {
  items = [platforms.platforms];
  return react.useMemo(() => {
    set = new Set(platforms.platforms);
    let hasItem = set.has(PlatformType.PlatformType.MACOS) || set.has(tmp(8799).PlatformType.LINUX);
    if (hasItem) {
      set.add(PlatformType.PlatformType.DESKTOP);
    }
    const hasItem1 = set.has(tmp(8799).PlatformType.IOS) || set.has(tmp(8799).PlatformType.ANDROID);
    return items.filter((item) => {
      let hasItem;
      if ("mobile" === item) {
        hasItem = hasItem1;
      } else {
        hasItem = set.has(item);
      }
      return hasItem;
    });
  }, items);
};
export function getGameProfilePlatformText(item) {
  if (PlatformType.PlatformType.DESKTOP === item) {
    const intl6 = tmp(1113).intl;
    return intl6.string(intl7.t.KT6uCJ);
  } else if ("mobile" === item) {
    const intl5 = tmp(1113).intl;
    return intl5.string(intl7.t["0DvssQ"]);
  } else if (PlatformType.PlatformType.XBOX === item) {
    const intl4 = tmp(1113).intl;
    return intl4.string(intl7.t.DDWUJp);
  } else if (PlatformType.PlatformType.PLAYSTATION === item) {
    const intl3 = tmp(1113).intl;
    return intl3.string(intl7.t.fzMz2s);
  } else if (PlatformType.PlatformType.NINTENDO === item) {
    const intl2 = tmp(1113).intl;
    return intl2.string(intl7.t.AMW8je);
  } else if (PlatformType.PlatformType.ROBLOX === item) {
    const intl = tmp(1113).intl;
    return intl.string(intl7.t.MPURhG);
  }
}
