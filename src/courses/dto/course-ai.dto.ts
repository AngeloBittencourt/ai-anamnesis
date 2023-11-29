export class CourseTitleDto {
  constructor(
    title: string,
    seo_title: string,
    seo_description: string,
    seo_keywords: string[],
    seo_url: string,
  ) {
    this.title = title;
    this.seo_title = seo_title;
    this.seo_description = seo_description;
    this.seo_keywords = seo_keywords;
    this.seo_url = seo_url;
  }

  title: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  seo_url: string;
}

export class CourseCategoryDto {
  constructor(category: string) {
    this.category = category;
  }

  category: string;
}

export class CourseModuleDto {
  constructor(
    order: number,
    title: string,
    benefit: string,
    classes: string[],
  ) {
    this.order = order;
    this.title = title;
    this.benefit = benefit;
    this.classes = classes;
  }

  order: number;
  title: string;
  benefit: string;
  classes: string[];
}

export class CoursePromiseDto {
  constructor(promise: string) {
    this.promise = promise;
  }

  promise: string;
}

export class CourseOtherDataDto {
  constructor(
    description: string,
    learn: string,
    puv: string,
    isFor: string,
    isNot: string,
  ) {
    this.description = description;
    this.learn = learn;
    this.puv = puv;
    this.is_for = isFor;
    this.is_not = isNot;
  }

  description: string;
  learn: string;
  puv: string;
  is_for: string;
  is_not: string;
}

export class CoursePrerequisiteDto {
  constructor(prerequisites: string) {
    this.prerequisites = prerequisites;
  }

  prerequisites: string;
}

export class CourseClasContetDto {
  constructor(content: string) {
    this.content = content;
  }

  content: string;
}

export class ClassAditionalDto {
  constructor(example: string, wrapup: string, lifewide: string) {
    this.example = example;
    this.wrapup = wrapup;
    this.lifewide = lifewide;
  }

  example: string;
  wrapup: string;
  lifewide: string;
}

export class CourseBonusDto {
  constructor(bonusObjection: number, bonusFuture: string) {
    this.bonusObjection = bonusObjection;
    this.bonusFuture = bonusFuture;
  }

  bonusObjection: number;
  bonusFuture: string;
}

export class ClassQuizzDto {
  constructor(
    order: number,
    question: string,
    answers: string[],
    correct: string,
  ) {
    this.order = order;
    this.question = question;
    this.answers = answers;
    this.correct = correct;
  }

  order: number;
  question: string;
  answers: string[];
  correct: string;
}
