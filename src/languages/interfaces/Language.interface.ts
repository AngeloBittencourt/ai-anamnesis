export interface Language {
  id: string
  tld: string
  languageDescription: string
  country: string
  language: string
}
export interface NewChoice {
  id: string
  choiceText: string
  questionId: string
  chosen: boolean
}

export interface IpLocation {
  ip: string
  ip_number: string
  ip_version: number
  country_name: string
  country_code2: string
  isp: string
  response_code: string
  response_message: string
}

export interface UserLocation {
  id: number
  geoname_id: number
  locale_code: string
  country_iso_code: string
  country_name: string
}
