export class NewsCategoryItemResponse {
  id: string;
  title: string;
  slug: string;
  createdAt: Date;
}

export class CategoryNewsResponce {
  id: string;
  title: string;
  createdAt: Date;
}

export class NewsCategoriesResponce {
  id: string;
  title: string;
  slug: string;
  createdAt: Date;
  news: CategoryNewsResponce[];
}