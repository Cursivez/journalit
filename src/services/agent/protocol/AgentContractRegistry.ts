import {
  agentContractManifest,
  type AgentToolContracts,
  type AgentToolName,
} from './generated/manifest.generated';
import type { AgentRelayMessage } from './generated/relay.generated';
import {
  agentContractSchemaPack,
  agentRelayEnvelopeSchemaRef,
  agentToolSchemaRefs,
} from './generated/validators.generated';
import { decodeCompressedJson } from '../../../utils/compressedData';
import {
  AgentSchemaValidator,
  type AgentSchemaViolation,
} from './AgentSchemaValidator';
import {
  AgentContractViolationError,
  type AgentContractViolation,
} from './AgentContractViolationError';

const MAX_SAFE_VIOLATIONS = 8;

type AgentRelayValidatedEnvelope =
  | (Omit<Extract<AgentRelayMessage, { type: 'tool.invoke' }>, 'arguments'> & {
      arguments: unknown;
    })
  | (Omit<Extract<AgentRelayMessage, { type: 'tool.result' }>, 'result'> & {
      result: unknown;
    })
  | Exclude<AgentRelayMessage, { type: 'tool.invoke' | 'tool.result' }>;

export type AgentRelayMessageClassification =
  | { kind: 'message'; message: AgentRelayMessage }
  | { kind: 'invalid_envelope'; violations: AgentContractViolation[] }
  | {
      kind: 'invalid_tool_payload';
      messageType: 'tool.invoke' | 'tool.result';
      tool: AgentToolName;
      operationId: string;
      contractDigest: string;
      violations: AgentContractViolation[];
    };

let schemaValidator: AgentSchemaValidator | undefined;

function validateContract(
  ref: string,
  value: unknown
): readonly AgentSchemaViolation[] | null {
  schemaValidator ??= new AgentSchemaValidator(
    decodeCompressedJson(agentContractSchemaPack)
  );
  return schemaValidator.validate(ref, value);
}

function safeViolations(
  errors: readonly AgentSchemaViolation[],
  instancePathPrefix = ''
): AgentContractViolation[] {
  const violations: AgentContractViolation[] = [];
  const seen = new Set<string>();
  for (const { instancePath: path, schemaPath, keyword, message } of errors) {
    const instancePath = `${instancePathPrefix}${path}`;
    const identity = JSON.stringify([instancePath, keyword, message]);
    if (seen.has(identity)) continue;
    seen.add(identity);
    violations.push({ instancePath, schemaPath, keyword, message });
    if (violations.length === MAX_SAFE_VIOLATIONS) break;
  }
  return violations;
}

interface ContractCheck {
  violations: readonly AgentSchemaViolation[];
}

function conforms(ref: string, value: unknown, check: ContractCheck): boolean {
  const errors = validateContract(ref, value);
  if (errors === null) return true;
  check.violations = errors;
  return false;
}

function isToolPayload<
  Tool extends AgentToolName,
  Boundary extends 'request' | 'result',
>(
  tool: Tool,
  boundary: Boundary,
  value: unknown,
  check: ContractCheck
): value is AgentToolContracts[Tool][Boundary] {
  return conforms(agentToolSchemaRefs[tool][boundary], value, check);
}

function isRelayEnvelope(
  value: unknown,
  check: ContractCheck
): value is AgentRelayValidatedEnvelope {
  return conforms(agentRelayEnvelopeSchemaRef, value, check);
}

function hasValidToolPayload(
  envelope: AgentRelayValidatedEnvelope,
  check: ContractCheck
): envelope is AgentRelayMessage {
  switch (envelope.type) {
    case 'tool.invoke':
      return isToolPayload(envelope.tool, 'request', envelope.arguments, check);
    case 'tool.result':
      return isToolPayload(envelope.tool, 'result', envelope.result, check);
    default:
      return true;
  }
}

function parseToolPayload<
  Tool extends AgentToolName,
  Boundary extends 'request' | 'result',
>(
  tool: Tool,
  boundary: Boundary,
  value: unknown
): AgentToolContracts[Tool][Boundary] {
  const check: ContractCheck = { violations: [] };
  if (isToolPayload(tool, boundary, value, check)) return value;
  throw new AgentContractViolationError({
    boundary,
    tool,
    violations: safeViolations(check.violations),
  });
}

export function parseAgentToolRequest<Tool extends AgentToolName>(
  tool: Tool,
  value: unknown
): AgentToolContracts[Tool]['request'] {
  return parseToolPayload(tool, 'request', value);
}

export function parseAgentToolResult<Tool extends AgentToolName>(
  tool: Tool,
  value: unknown
): AgentToolContracts[Tool]['result'] {
  return parseToolPayload(tool, 'result', value);
}

export function classifyAgentRelayMessage(
  value: unknown
): AgentRelayMessageClassification {
  const check: ContractCheck = { violations: [] };
  if (!isRelayEnvelope(value, check)) {
    return {
      kind: 'invalid_envelope',
      violations: safeViolations(check.violations),
    };
  }
  if (!hasValidToolPayload(value, check)) {
    const isInvoke = value.type === 'tool.invoke';
    return {
      kind: 'invalid_tool_payload',
      messageType: value.type,
      tool: value.tool,
      operationId: value.operation_id,
      contractDigest: value.contract_digest,
      violations: safeViolations(
        check.violations,
        isInvoke ? '/arguments' : '/result'
      ),
    };
  }
  return { kind: 'message', message: value };
}

export function parseAgentRelayMessage(value: unknown): AgentRelayMessage {
  const classification = classifyAgentRelayMessage(value);
  if (classification.kind === 'message') return classification.message;
  if (classification.kind === 'invalid_envelope') {
    throw new AgentContractViolationError({
      boundary: 'relay',
      violations: classification.violations,
    });
  }
  throw new AgentContractViolationError({
    boundary: 'relay',
    tool: classification.tool,
    violations: classification.violations,
  });
}

export { agentContractManifest };
export type { AgentRelayMessage, AgentToolContracts, AgentToolName };
