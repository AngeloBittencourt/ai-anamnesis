export interface IPromptFieldResponse {
  id: number
  routine: string
  method: string
  json: string
  context: string
  request: string
  complement: string
}

export interface IPromptField {
  setup: string
  request: string
}
