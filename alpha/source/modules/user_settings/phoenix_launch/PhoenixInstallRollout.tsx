// Module ID: 17851
// Function ID: 17852
// Name: PhoenixInstallRollout
// Dependencies: [2]
// Exports: isRolloutForced, reevaluatedRollout, shouldStoreRollout

// Module 17851 (PhoenixInstallRollout)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixInstallRollout.tsx");

export function isRolloutForced(rollout) {
  return null != rollout.ownerId && null != rollout.client;
}
export function reevaluatedRollout(version, version2) {
  let tmp = null;
  if (null != version2) {
    tmp = null;
    if (version2 > version.version) {
      tmp = { ownerId: null, client: null, version: version2 };
      const obj = { ownerId: null, client: null, version: version2 };
    }
  }
  return tmp;
}
export function shouldStoreRollout(ownerId, c0, c1, hasRolloutOwnerLeft) {
  let tmp2;
  if (ownerId.ownerId === c0) {
    tmp2 = ownerId.client !== c1;
  } else {
    tmp2 = null == ownerId.ownerId || hasRolloutOwnerLeft(ownerId.ownerId, c0);
  }
  return tmp2;
}
