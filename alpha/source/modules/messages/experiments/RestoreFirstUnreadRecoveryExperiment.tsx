// Module ID: 9187
// Function ID: 9188
// Name: RestoreFirstUnreadRecoveryExperiment
// Dependencies: [1455, 2]
// Exports: isRestoreFirstUnreadRecoveryEnabled

// Module 9187 (RestoreFirstUnreadRecoveryExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-10-restore-first-unread-recovery", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx");

export function isRestoreFirstUnreadRecoveryEnabled() {
  return config.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled;
}
