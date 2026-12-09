import { Category } from "./category.model";

export interface Book{
    id: any;
  title: string;
  author: string;
  isbn: string;
  year: number;
  category: Category;
  available: boolean;
  tags: string[];
}