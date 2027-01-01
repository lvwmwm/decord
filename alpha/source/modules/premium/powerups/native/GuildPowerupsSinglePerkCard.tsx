// Module ID: 14205
// Function ID: 14206
// Name: GuildPowerupsSinglePerkCard
// Dependencies: [19, 21, 14154, 14151, 14152, 14153, 14202, 14206, 2]
// Exports: default

// Module 14205 (GuildPowerupsSinglePerkCard)
import Fragment from "Fragment" /* 21 */;
import usePowerupActiveStatusDefault from "usePowerupActiveStatus" /* 14151 */;
import useGuildPowerupRollbackEnabledDefault from "useGuildPowerupRollbackEnabled" /* 14152 */;
import useCalculatePowerupCardStatus from "useCalculatePowerupCardStatus" /* 14153 */;
import useGetGuildPowerupBannerImageDefault from "useGetGuildPowerupBannerImage" /* 14154 */;
import useGuildPowerupOnShowMoreDefault from "useGuildPowerupOnShowMore" /* 14202 */;
import GuildPowerupsPerkCardDefault from "GuildPowerupsPerkCard" /* 14206 */;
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
