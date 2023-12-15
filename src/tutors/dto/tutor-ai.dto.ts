export class TutorAiDto {
  constructor(
    seq: number,
    name: string,
    gender: string,
    genderAbbreviation: string,
    age: number,
    profession: string,
    description: string,
    keywords: string[]
  ) {
    this.seq = seq
    this.name = name
    this.gender = gender
    this.genderAbbreviation = genderAbbreviation
    this.age = age
    this.profession = profession
    this.description = description
    this.keywords = keywords
  }

  seq: number
  name: string
  gender: string
  genderAbbreviation: string
  age: number
  profession: string
  description: string
  keywords: string[]
}
