
export class RegisterDto {
  name!: string;
  email!: string;
  password!: string;
  age?: number;
}


export class LoginDto {
  email!: string;
  password!: string;
}


export class CreatePartDto {
  name!: string;
  article_number!: string;
  description?: string;
  price!: number;
  quantity!: number;
  supplier_id!: number;
  category_id!: number;
}

export class UpdatePartDto {
  name?: string;
  article_number?: string;
  description?: string;
  price?: number;
  quantity?: number;
  supplier_id?: number;
  category_id?: number;
}


export class CreateCategoryDto {
  name!: string;
  description?: string;
}


export class CreateSupplierDto {
  name!: string;
  contact_email!: string;
  phone!: string;
  address!: string;
}
