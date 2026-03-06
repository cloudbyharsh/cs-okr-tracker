export type UserRole = "employee" | "manager" | "admin";

export type ObjectiveStatus =
  | "not_started"
  | "on_track"
  | "at_risk"
  | "off_track"
  | "complete";

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  team_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Team {
  id: string;
  name: string;
  manager_id: string;
  created_at: string;
  updated_at: string;
}

export interface Objective {
  id: string;
  owner_id: string;
  title: string;
  description: string | null;
  quarter: string;
  status: ObjectiveStatus;
  created_at: string;
  updated_at: string;
  key_results?: KeyResult[];
  progress?: number;
}

export interface KeyResult {
  id: string;
  objective_id: string;
  title: string;
  start_value: number;
  target_value: number;
  current_value: number;
  unit: string;
  created_at: string;
  updated_at: string;
  progress?: number;
}

export interface ProgressUpdate {
  id: string;
  key_result_id: string;
  submitted_by: string;
  new_value: number;
  note: string | null;
  created_at: string;
}

// Form input types

export interface CreateObjectiveInput {
  title: string;
  description?: string;
  quarter: string;
}

export interface CreateKeyResultInput {
  objective_id: string;
  title: string;
  start_value: number;
  target_value: number;
  unit: string;
}

export interface CreateProgressUpdateInput {
  key_result_id: string;
  new_value: number;
  note?: string;
}

// Manager dashboard types

export interface TeamMemberOKRs {
  user: Pick<User, "id" | "full_name" | "email">;
  objectives: Objective[];
}

export interface TeamSummary {
  on_track: number;
  at_risk: number;
  off_track: number;
  not_started: number;
  complete: number;
}
