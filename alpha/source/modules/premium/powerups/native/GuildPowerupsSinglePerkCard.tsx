// Module ID: 13845
// Function ID: 13846
// Name: GuildPowerupsSinglePerkCard
// Dependencies: [19, 21, 13792, 13789, 13790, 13791, 13842, 13846, 2]
// Exports: default

// Module 13845 (GuildPowerupsSinglePerkCard)
import Fragment from "Fragment" /* 21 */;
import usePowerupActiveStatusDefault from "usePowerupActiveStatus" /* 13789 */;
import useGuildPowerupRollbackEnabledDefault from "useGuildPowerupRollbackEnabled" /* 13790 */;
import useCalculatePowerupCardStatus from "useCalculatePowerupCardStatus" /* 13791 */;
import useGetGuildPowerupBannerImageDefault from "useGetGuildPowerupBannerImage" /* 13792 */;
import useGuildPowerupOnShowMoreDefault from "useGuildPowerupOnShowMore" /* 13842 */;
import GuildPowerupsPerkCardDefault from "GuildPowerupsPerkCard" /* 13846 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/premium/powerups/native/GuildPowerupsSinglePerkCard.tsx");

export default function GuildPowerupsSinglePerkCard(badge) {
  let guildId;
  let powerup;
  let tmp4;
  ({ guildId, powerup } = badge);
  badge = badge.badge;
  let str = useGetGuildPowerupBannerImageDefault(powerup, true);
  const tmp = usePowerupActiveStatusDefault(guildId, powerup);
  const tmp2 = useGuildPowerupRollbackEnabledDefault(guildId, powerup, "GuildPowerupsSinglePerkCard");
  const obj = useCalculatePowerupCardStatus;
  const calculatePowerupCardStatus = obj.useCalculatePowerupCardStatus(powerup, tmp, tmp2);
  const obj2 = { title: powerup.title, description: powerup.description, cost: powerup.cost, imageUrl: str, status: calculatePowerupCardStatus, onPress: tmp4, badge };
  tmp4 = useGuildPowerupOnShowMoreDefault(guildId, powerup);
  const tmp5 = jsx;
  const tmp6 = GuildPowerupsPerkCardDefault;
  if (str == null) {
    str = "";
  }
  return tmp5(tmp6, obj2);
};
