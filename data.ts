import { faker } from '@faker-js/faker';


export interface PostType {
  id: string;
  user: string;
  avatar: string;
  content: string;
  likes: number;
  shares: number;
  comments: number;
  createdAt: Date;
}

export const generatePosts = (count = 20): PostType[] => {
  return Array.from({ length: count }, (_, i) => {
    const likes = faker.number.int({ min: 0, max: 500 });

    return {
      id: faker.string.uuid(),

      user: faker.person.fullName(),

      avatar: faker.image.avatar(),
      content: faker.helpers.arrayElement([
        faker.lorem.sentence(),
        faker.lorem.sentences(2),
        faker.lorem.paragraph(),
      ]),

      likes,

      comments: Math.floor(likes * faker.number.int({ min: 2, max: 15 }) / 100),
      shares: Math.floor(likes * faker.number.int({ min: 1, max: 8 }) / 100),

      createdAt: faker.date.recent({ days: 7 }),
    };
  });
};
