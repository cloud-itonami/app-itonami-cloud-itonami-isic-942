import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-942 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objUnionMember = defineObject({
  apiName: "UnionMember",
  displayName: "Union Member",
  pluralDisplayName: "Union Members",
  description: "An individual enrolled in the trade union with verified membership status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    enrollmentDate: ts(),
    duesStatus: bool(),
    duesAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnionEvent = defineObject({
  apiName: "UnionEvent",
  displayName: "Union Event",
  pluralDisplayName: "Union Events",
  description: "A scheduled administrative or social event organized by the union.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    scheduledDate: ts(),
    expectedAttendance: int(),
    isRecurring: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDuesAccount = defineObject({
  apiName: "DuesAccount",
  displayName: "Dues Account",
  pluralDisplayName: "Dues Accounts",
  description: "Financial account tracking member dues contributions and ledger entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountBalance: dbl(),
    lastPaymentDate: ts(),
    paymentMethod: str(),
    ledgerEntryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyRequest = defineObject({
  apiName: "SupplyRequest",
  displayName: "Supply Request",
  pluralDisplayName: "Supply Requests",
  description: "An administrative request for office or event supplies from the union.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDescription: str(),
    requestedDate: ts(),
    isFulfilled: bool(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShift = defineObject({
  apiName: "StaffShift",
  displayName: "Staff Shift",
  pluralDisplayName: "Staff Shifts",
  description: "A scheduled work shift for union administrative staff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    startTime: str(),
    endTime: str(),
    assignedStaffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberDuesAccount = defineLink({
  apiName: "memberDuesAccount",
  one: {
    object: objUnionMember,
    metadata: {
      apiName: "duesAccounts",
      displayName: "duesAccounts",
      pluralDisplayName: "duesAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDuesAccount,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventSupplyRequest = defineLink({
  apiName: "eventSupplyRequest",
  one: {
    object: objUnionEvent,
    metadata: {
      apiName: "supplyRequests",
      displayName: "supplyRequests",
      pluralDisplayName: "supplyRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyRequest,
    metadata: {
      apiName: "relatedEvent",
      displayName: "relatedEvent",
      pluralDisplayName: "relatedEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftAssignedMember = defineLink({
  apiName: "shiftAssignedMember",
  one: {
    object: objStaffShift,
    metadata: {
      apiName: "shifts",
      displayName: "shifts",
      pluralDisplayName: "shifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnionMember,
    metadata: {
      apiName: "assignedMember",
      displayName: "assignedMember",
      pluralDisplayName: "assignedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventAttendanceMember = defineLink({
  apiName: "eventAttendanceMember",
  one: {
    object: objUnionEvent,
    metadata: {
      apiName: "attendees",
      displayName: "attendees",
      pluralDisplayName: "attendees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnionMember,
    metadata: {
      apiName: "attendedEvent",
      displayName: "attendedEvent",
      pluralDisplayName: "attendedEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEnrollNewMember = defineCreateObjectAction({
  objectType: objUnionMember,
  apiName: "enroll-new-member",
  displayName: "Enroll New Member",
  description: "Registers a new individual as a union member with verified identity and initial dues setup.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    enrollmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleUnionEvent = defineCreateObjectAction({
  objectType: objUnionEvent,
  apiName: "schedule-union-event",
  displayName: "Schedule Union Event",
  description: "Creates a new scheduled event with attendance tracking and optional recurrence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    scheduledDate: reqTs(),
    expectedAttendance: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDuesPayment = defineCreateObjectAction({
  objectType: objDuesAccount,
  apiName: "record-dues-payment",
  displayName: "Record Dues Payment",
  description: "Appends a payment entry to the member's dues account ledger and updates balance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountBalance: reqDbl(),
    lastPaymentDate: reqTs(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyRequest = defineCreateObjectAction({
  objectType: objSupplyRequest,
  apiName: "submit-supply-request",
  displayName: "Submit Supply Request",
  description: "Files a new administrative supply request linked to an event or general operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDescription: reqStr(),
    requestedDate: reqTs(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignStaffShift = defineCreateObjectAction({
  objectType: objStaffShift,
  apiName: "assign-staff-shift",
  displayName: "Assign Staff Shift",
  description: "Creates or updates a staff shift assignment for a given date and time slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    startTime: reqStr(),
    endTime: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
