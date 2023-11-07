import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {}

export class Course {
  @ApiProperty()
  courseId: string;

  @ApiProperty()
  title: string;
}
