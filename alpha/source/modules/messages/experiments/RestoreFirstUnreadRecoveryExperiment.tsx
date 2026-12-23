// Module ID: 9273
// Function ID: 9274
// Name: RestoreFirstUnreadRecoveryExperiment
// Dependencies: [1456, 2]
// Exports: isRestoreFirstUnreadRecoveryEnabled

// Module 9273 (RestoreFirstUnreadRecoveryExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-10-restore-first-unread-recovery", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx");

export function isRestoreFirstUnreadRecoveryEnabled() {
  return config.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled;
}
