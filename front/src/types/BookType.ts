export interface GetBook {
  id: number;
  title: string;
  author: string;
  price: number;
  quantity: number;
}

export interface CreateBook {
  title: string;
  author: string;
  price: number;
  quantity: number;
}
