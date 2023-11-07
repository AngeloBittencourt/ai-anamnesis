import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { CourseTitleDto } from './dto/course-ai.dto';

export interface Category {
  name: string;
  id: string;
}

export interface Courses {
  id?: string;
  anamnesis_id?: string | null;
  title?: string | null;
  seo_title?: string | null;
  seo_url?: string | null;
  seo_description?: string | null;
  description?: string | null;
  promise?: string | null;
  learnings?: string | null;
  puv?: string | null;
  is_for?: string | null;
  is_not?: string | null;
  prerequisites?: string | null;
  professional_id?: string | null;
  category_id?: string | null;
}

@Injectable()
export class CoursesService {
  constructor() {
    // initialize
  }

  async getCategoryData(courseCategory: string): Promise<Category> {
    const cat = await axios.get(
      `${process.env.COURSE_API_URL}/category/${courseCategory}`,
    );
    return cat.data;
  }

  async courseUpdate(courseId: string, data: Courses): Promise<Courses> {
    const course = await axios.patch(
      `${process.env.COURSE_API_URL}/${courseId}`,
      data,
    );
    return course.data;
  }

  async createCourse(
    anamnesisId: string,
    courseInfo: CourseTitleDto,
    tutorId: string,
  ) {
    const course = await axios.post(process.env.COURSE_API_URL, {
      anamnesisId,
      title: courseInfo.title,
      seo_title: courseInfo.seo_title,
      seo_description: courseInfo.seo_description,
      seo_url: courseInfo.seo_url,
      seo_keywords: courseInfo.seo_keywords,
      professional_id: tutorId,
    });
    return course.data;
  }
}
