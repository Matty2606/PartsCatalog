/**
 * DTO для регистрации пользователя
 */
export class RegisterDto {
  name!: string;
  email!: string;
  password!: string;
  age?: number;
}

/**
 * DTO для входа
 */
export class LoginDto {
  email!: string;
  password!: string;
}

/**
 * DTO для создания детали
 */
export class CreatePartDto {
  name!: string;
  article_number!: string;
  description?: string;
  price!: number;
  quantity!: number;
  supplier_id!: number;
  category_id!: number;
}

/**
 * DTO для обновления детали
 */
export class UpdatePartDto {
  name?: string;
  article_number?: string;
  description?: string;
  price?: number;
  quantity?: number;
  supplier_id?: number;
  category_id?: number;
}

/**
 * DTO для создания категории
 */
export class CreateCategoryDto {
  name!: string;
  description?: string;
}

/**
 * DTO для создания поставщика
 */
export class CreateSupplierDto {
  name!: string;
  contact_email!: string;
  phone!: string;
  address!: string;
}
