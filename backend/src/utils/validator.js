import Joi from 'joi';

const signupSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  username: Joi.string().min(3).required(),
  bio: Joi.string().max(500).optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const courseSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().max(1000).optional(),
  price: Joi.number().min(0).optional(),
  sections: Joi.array().items(
    Joi.object({
      title: Joi.string().required(),
      lessons: Joi.array().items(
        Joi.object({
          title: Joi.string().required(),
          duration: Joi.number().required(),
        })
      ),
    })
  ),
});

const enrollmentSchema = Joi.object({
  courseId: Joi.string().required(),
});

const progressSchema = Joi.object({
  lessonId: Joi.string().required(),
  completed: Joi.boolean().required(),
});

export { signupSchema, loginSchema, courseSchema, enrollmentSchema, progressSchema };