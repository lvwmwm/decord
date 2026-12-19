// Module ID: 8616
// Function ID: 8617
// Name: getRoleIcon
// Dependencies: [7766, 1114, 2]
// Exports: getRoleIcon

// Module 8616 (getRoleIcon)
import intl2 from "intl" /* 1114 */;
import useRoleIconProps from "useRoleIconProps" /* 7766 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
const result = size.fileFinishedImporting("modules/messages/native/renderer/getRoleIcon.tsx");

export function getRoleIcon(size) {
  let guildId;
  let intl;
  let roleId;
  let surrogates;
  size = size.size;
  ({ guildId, roleId } = size);
  const getRoleIconProps = useRoleIconProps.getRoleIconProps;
  useRoleIconProps;
  const obj = useRoleIconProps;
  const roleIconProps = getRoleIconProps(obj.computeRoleIconRole({ guildId, roleId }), size);
  if (null != roleIconProps) {
    ({ src: obj2.source, name: obj2.name } = roleIconProps);
    const unicodeEmoji = roleIconProps.unicodeEmoji;
    const obj3 = { source: null, name: null, size, unicodeEmoji: surrogates, alt: intl.formatToPlainString(intl2.t["9+YWrE"], obj5) };
    surrogates = undefined;
    if (unicodeEmoji != null) {
      surrogates = unicodeEmoji.surrogates;
    }
    intl = tmp(1114).intl;
    return obj3;
  }
}
