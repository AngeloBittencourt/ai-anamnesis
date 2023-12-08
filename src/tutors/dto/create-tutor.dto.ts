import { ApiProperty } from '@nestjs/swagger';

export class CreateAiTutorDto {
  constructor(
    anamnesisId: string,
    name: string,
    gender: string,
    age: number,
    job: string,
    bio: string,
    keywords: string,
    avatar: string,
  ) {
    this.anamnesisId = anamnesisId;
    this.name = name;
    this.gender = gender;
    this.age = age;
    this.job = job;
    this.bio = bio;
    this.keywords = keywords;
    this.avatar = avatar;
  }

  anamnesisId: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  gender: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  job: string;

  @ApiProperty()
  bio: string;

  keywords: string;

  avatar: string;
}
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

  @ApiProperty()
  name: string;

  @ApiProperty()
  gender: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  job: string;

  @ApiProperty()
  bio: string;
}

export class TutorExpertDto {
  anamnesisId: string;
  @ApiProperty()
  name: string;

  @ApiProperty()
  gender: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  job: string;

  @ApiProperty()
  bio: string;
}
