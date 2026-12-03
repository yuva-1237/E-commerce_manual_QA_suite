export type ExecutionStatus = 'PASS' | 'FAIL' | 'BLOCKED' | 'NOT RUN' | 'NOT APPLICABLE';
export type PriorityLevel = 'High' | 'Medium' | 'Low';
export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';
export type BugPriority = 'P0' | 'P1' | 'P2' | 'P3';
export type BugLifecycleStatus =
  | 'New'
  | 'Assigned'
  | 'In Progress'
  | 'Fixed'
  | 'Retest'
  | 'Closed'
  | 'Reopened';

export type TabId =
  | 'dashboard'
  | 'testcases'
  | 'execution'
  | 'defects'
  | 'requirements'
  | 'regression'
  | 'reports';

export interface ProjectInfo {
  name: string;
  autName: string;
  autUrl: string;
  browser: string;
  os: string;
  testingType: string;
  testingLevel: string;
  executionDate: string;
  environmentNotes: string;
}

export interface Requirement {
  id: string;
  module: string;
  businessPriority: PriorityLevel;
  description: string;
}

export interface Scenario {
  id: string;
  reqId: string;
  module: string;
  feature: string;
  scenario: string;
  testType: string;
  priority: PriorityLevel;
  preconditions: string;
  coverageStatus: string;
}

export interface TestCase {
  id: string;
  reqId: string;
  scId: string;
  module: string;
  feature: string;
  title: string;
  desc: string;
  pre: string;
  steps: string;
  data: string;
  expected: string;
  actual: string;
  status: ExecutionStatus;
  priority: PriorityLevel;
  severity: SeverityLevel;
  testType: string;
  technique: string;
  tester: string;
  executionDate: string;
  defectId: string;
  evidenceRef: string;
  comments: string;
}

export interface BugReport {
  id: string;
  title: string;
  module: string;
  relatedTestCase: string;
  description: string;
  preconditions: string;
  steps: string;
  expected: string;
  actual: string;
  severity: SeverityLevel;
  priority: BugPriority;
  environment: string;
  browser: string;
  status: BugLifecycleStatus;
  assignedTo: string;
  reportedDate: string;
  resolutionDate: string;
  evidence: string;
  comments: string;
}

export interface RegressionCase {
  regId: string;
  origTc: string;
  bugId: string;
  feature: string;
  steps: string;
  expected: string;
  actual: string;
  prevResult: string;
  currResult: string;
  status: ExecutionStatus;
  execDate: string;
}

export interface ExecutionHistoryEntry {
  historyId: string;
  tcId: string;
  status: ExecutionStatus;
  tester: string;
  date: string;
  defectId: string;
  evidenceRef: string;
  notes: string;
}

export interface DefectHistoryEntry {
  eventId: string;
  defectId: string;
  fromStatus: string;
  toStatus: string;
  actor: string;
  date: string;
  note: string;
}

export interface QASuiteState {
  project: ProjectInfo;
  requirements: Requirement[];
  scenarios: Scenario[];
  testCases: TestCase[];
  bugs: BugReport[];
  trainingSampleBugs?: BugReport[];
  regressionCases: RegressionCase[];
  executionHistory: ExecutionHistoryEntry[];
  defectHistory: DefectHistoryEntry[];
}
