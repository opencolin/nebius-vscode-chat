/**
 * OpenAI function-call entry emitted by assistant messages.
 */
export interface OpenAIToolCall {
	id: string;
	type: "function";
	function: { name: string; arguments: string };
}

/**
 * OpenAI function tool definition used to advertise tools.
 */
export interface OpenAIFunctionToolDef {
	type: "function";
	function: { name: string; description?: string; parameters?: object };
}

/**
 * OpenAI-style chat message used for router requests.
 */
export interface OpenAIChatMessage {
	role: OpenAIChatRole;
	content?: string;
	name?: string;
	tool_calls?: OpenAIToolCall[];
	tool_call_id?: string;
}

/**
 * A model entry returned by the Nebius Token Factory `/v1/models` endpoint.
 * The endpoint is OpenAI-compatible; fields beyond the OpenAI baseline are
 * optional and used when available to enrich the picker.
 */
export interface NebiusModelItem {
	id: string;
	object: string;
	created?: number;
	owned_by?: string;
	context_length?: number;
	max_model_len?: number;
	supports_tools?: boolean;
	supports_structured_output?: boolean;
	architecture?: NebiusArchitecture;
}

export interface NebiusArchitecture {
	input_modalities?: string[];
	output_modalities?: string[];
}

/**
 * Response envelope for the Nebius Token Factory models listing.
 */
export interface NebiusModelsResponse {
	object: string;
	data: NebiusModelItem[];
}

/**
 * Buffer used to accumulate streamed tool call parts until arguments are valid JSON.
 */
export interface ToolCallBuffer {
	id?: string;
	name?: string;
	args: string;
}

/** OpenAI-style chat roles. */
export type OpenAIChatRole = "system" | "user" | "assistant" | "tool";
