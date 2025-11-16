// Entities API - using mock API instead of Base44
import {
  AIWorker as MockAIWorker,
  AITask as MockAITask,
  HumanArbiter as MockHumanArbiter,
  ArbitrationCase as MockArbitrationCase,
  AIModule as MockAIModule,
  Migration as MockMigration,
  MigrationProposal as MockMigrationProposal,
  NetworkStats as MockNetworkStats,
  User as MockUser,
} from "./mockApi";

export const AIWorker = MockAIWorker;
export const AITask = MockAITask;
export const HumanArbiter = MockHumanArbiter;
export const ArbitrationCase = MockArbitrationCase;
export const AIModule = MockAIModule;
export const Migration = MockMigration;
export const MigrationProposal = MockMigrationProposal;
export const NetworkStats = MockNetworkStats;
export const User = MockUser;
