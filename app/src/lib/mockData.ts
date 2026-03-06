import type { Objective, ProgressUpdate, Team, TeamMemberOKRs, User } from "@/types";
import { calculateObjectiveProgress, calculateProgress, getStatus } from "./utils";

export const MOCK_USERS: User[] = [
  {
    id: "user-mgr-001",
    email: "sarah.kim@company.com",
    full_name: "Sarah Kim",
    role: "manager",
    team_id: "team-001",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "user-emp-001",
    email: "harrison.smith@company.com",
    full_name: "Harrison Smith",
    role: "employee",
    team_id: "team-001",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "user-emp-002",
    email: "jamie.lee@company.com",
    full_name: "Jamie Lee",
    role: "employee",
    team_id: "team-001",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
];

export const MOCK_TEAMS: Team[] = [
  {
    id: "team-001",
    name: "Customer Success — West",
    manager_id: "user-mgr-001",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
];

export const MOCK_OBJECTIVES: Objective[] = [
  {
    id: "obj-001",
    owner_id: "user-emp-001",
    title: "Increase Customer Retention to 95%",
    description: "Focus on at-risk accounts in Q1 to reduce churn and improve NPS.",
    quarter: "Q1 2026",
    status: "on_track",
    created_at: "2026-01-02T10:00:00Z",
    updated_at: "2026-03-03T14:22:00Z",
    key_results: [
      {
        id: "kr-001",
        objective_id: "obj-001",
        title: "Reduce churn rate from 8% to 5%",
        start_value: 8,
        target_value: 5,
        current_value: 6.1,
        unit: "%",
        created_at: "2026-01-02T10:00:00Z",
        updated_at: "2026-03-03T14:22:00Z",
      },
      {
        id: "kr-002",
        objective_id: "obj-001",
        title: "Achieve NPS score of 50",
        start_value: 35,
        target_value: 50,
        current_value: 42,
        unit: "NPS",
        created_at: "2026-01-02T10:00:00Z",
        updated_at: "2026-02-28T09:15:00Z",
      },
    ],
  },
  {
    id: "obj-002",
    owner_id: "user-emp-001",
    title: "Complete 20 Expansion Calls",
    description: "Identify upsell and cross-sell opportunities across the book of business.",
    quarter: "Q1 2026",
    status: "at_risk",
    created_at: "2026-01-02T10:00:00Z",
    updated_at: "2026-03-01T11:00:00Z",
    key_results: [
      {
        id: "kr-003",
        objective_id: "obj-002",
        title: "Expansion calls completed",
        start_value: 0,
        target_value: 20,
        current_value: 9,
        unit: "calls",
        created_at: "2026-01-02T10:00:00Z",
        updated_at: "2026-03-01T11:00:00Z",
      },
    ],
  },
  {
    id: "obj-003",
    owner_id: "user-emp-002",
    title: "Onboard 10 New Accounts",
    description: "Ensure a smooth onboarding experience for all new logos in Q1.",
    quarter: "Q1 2026",
    status: "on_track",
    created_at: "2026-01-03T09:00:00Z",
    updated_at: "2026-03-04T16:00:00Z",
    key_results: [
      {
        id: "kr-004",
        objective_id: "obj-003",
        title: "Accounts fully onboarded",
        start_value: 0,
        target_value: 10,
        current_value: 8,
        unit: "accounts",
        created_at: "2026-01-03T09:00:00Z",
        updated_at: "2026-03-04T16:00:00Z",
      },
    ],
  },
];

export const MOCK_PROGRESS_UPDATES: ProgressUpdate[] = [
  {
    id: "pu-001",
    key_result_id: "kr-001",
    submitted_by: "user-emp-001",
    new_value: 6.1,
    note: "Closed 2 at-risk accounts this week.",
    created_at: "2026-03-03T14:22:00Z",
  },
  {
    id: "pu-002",
    key_result_id: "kr-001",
    submitted_by: "user-emp-001",
    new_value: 6.5,
    note: "Q1 retention program launched.",
    created_at: "2026-02-24T10:00:00Z",
  },
  {
    id: "pu-003",
    key_result_id: "kr-001",
    submitted_by: "user-emp-001",
    new_value: 7.2,
    note: "Baseline check-in.",
    created_at: "2026-02-10T09:00:00Z",
  },
];

/**
 * Returns enriched mock objectives for a given user with progress computed.
 */
export function getMockObjectivesForUser(userId: string): Objective[] {
  return MOCK_OBJECTIVES.filter((obj) => obj.owner_id === userId).map((obj) => {
    const keyResults = (obj.key_results ?? []).map((kr) => ({
      ...kr,
      progress: calculateProgress(kr),
    }));
    const progress = calculateObjectiveProgress(keyResults);
    return {
      ...obj,
      key_results: keyResults,
      progress,
      status: obj.status === "complete" ? "complete" : keyResults.length === 0 ? "not_started" : getStatus(progress),
    };
  });
}

/**
 * Returns enriched mock team data for the manager view.
 */
export function getMockTeamData(): TeamMemberOKRs[] {
  const employees = MOCK_USERS.filter((u) => u.role === "employee");
  return employees.map((user) => ({
    user: { id: user.id, full_name: user.full_name, email: user.email },
    objectives: getMockObjectivesForUser(user.id),
  }));
}
