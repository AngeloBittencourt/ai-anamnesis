/**
 * requestToAi
 */
interface Message {
  content: string
  role: string
}

interface Choices {
  index: number
  message: Message
  logprobs: any
  finish_reason: string
}

interface Usage {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
}

export interface IAiRequestInterfaceResponse {
  id: string
  object: string
  created: number
  model: string
  choices: Choices[]
  usage: Usage
  system_fingerprint: string
}

/**
 * requestToAiImage
 */

interface Data {
  url: string
}

export interface IAiImageInterfaceResponse {
  created: number
  data: Data[]
  choices: Choices[]
  usage: Usage
  system_fingerprint: string
}

export interface IChatCompletionsAi {
  content: any
}
