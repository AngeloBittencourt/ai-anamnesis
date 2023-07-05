export class CreateTutorDto {
  constructor(
    anamnesisId: string,
    name: string,
    gender: string,
    age: number,
    job: string,
    bio: string,
  ) {
    this.anamnesisId = anamnesisId;
    this.name = name;
    this.gender = gender;
    this.age = age;
    this.job = job;
    this.bio = bio;
  }
  anamnesisId: string;
  name: string;
  gender: string;
  age: number;
  job: string;
  bio: string;
}
