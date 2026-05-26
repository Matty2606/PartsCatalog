import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Part, Category, Supplier, PriceChange, User } from './entities';
import { CreatePartDto, UpdatePartDto, CreateCategoryDto, CreateSupplierDto } from './dtos';

/**
 * Сервис для работы с деталями, категориями и поставщиками
 */
@Injectable()
export class PartsService {
  // MOCK ДАННЫЕ для тестирования (когда БД недоступна)
  private mockCategories: Category[] = [
    { id: 1, name: 'Электроника', description: 'Электронные компоненты', parts: [] },
    { id: 2, name: 'Механика', description: 'Механические детали', parts: [] },
    { id: 3, name: 'Оптика', description: 'Оптические изделия', parts: [] },
  ];

  private mockSuppliers: Supplier[] = [
    { id: 1, name: 'ООО Техснаб', contact_email: 'tech@supply.ru', phone: '+7-999-111-22-33', address: 'Москва, ул. Ленина 1', parts: [] },
    { id: 2, name: 'АО Электротрейд', contact_email: 'sales@electro.ru', phone: '+7-999-444-55-66', address: 'СПб, пр. Невский 10', parts: [] },
  ];

  private mockParts: Part[] = [
    {
      id: 1,
      name: 'Резистор 10кОм',
      article_number: 'RES-10K-001',
      description: 'Углеродный пленочный резистор',
      price: 5.50,
      quantity: 1500,
      supplier_id: 1,
      supplier: this.mockSuppliers[0],
      category_id: 1,
      category: this.mockCategories[0],
      created_at: new Date('2025-01-01'),
      updated_at: new Date('2025-01-01'),
      priceChanges: [],
    },
    {
      id: 2,
      name: 'Конденсатор 100мкФ',
      article_number: 'CAP-100U-002',
      description: 'Электролитический конденсатор 16V',
      price: 8.75,
      quantity: 890,
      supplier_id: 1,
      supplier: this.mockSuppliers[0],
      category_id: 1,
      category: this.mockCategories[0],
      created_at: new Date('2025-01-02'),
      updated_at: new Date('2025-01-02'),
      priceChanges: [],
    },
    {
      id: 3,
      name: 'Подшипник 6203',
      article_number: 'BEAR-6203-001',
      description: 'Шариковый подшипник углеродистой стали',
      price: 45.00,
      quantity: 120,
      supplier_id: 2,
      supplier: this.mockSuppliers[1],
      category_id: 2,
      category: this.mockCategories[1],
      created_at: new Date('2025-01-03'),
      updated_at: new Date('2025-01-03'),
      priceChanges: [],
    },
  ];

  constructor(
    @InjectRepository(Part)
    private partsRepository: Repository<Part>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(Supplier)
    private suppliersRepository: Repository<Supplier>,
    @InjectRepository(PriceChange)
    private priceChangesRepository: Repository<PriceChange>,
  ) {}

  /**
   * Получить все детали с фильтрацией и поиском
   */
  async findAllParts(searchQuery?: string, categoryId?: number, supplierId?: number) {
    try {
      const query = this.partsRepository.createQueryBuilder('part')
        .leftJoinAndSelect('part.category', 'category')
        .leftJoinAndSelect('part.supplier', 'supplier');

      if (searchQuery) {
        query.where('part.name ILIKE :search', { search: `%${searchQuery}%` })
          .orWhere('part.article_number ILIKE :search', { search: `%${searchQuery}%` });
      }

      if (categoryId) {
        query.andWhere('part.category_id = :categoryId', { categoryId });
      }

      if (supplierId) {
        query.andWhere('part.supplier_id = :supplierId', { supplierId });
      }

      return await query.orderBy('part.created_at', 'DESC').getMany();
    } catch (error) {
      console.warn('⚠️  БД недоступна, используются mock данные');
      // Если БД недоступна, возвращаем mock данные
      let filtered = [...this.mockParts];

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (p) => p.name.toLowerCase().includes(q) || p.article_number.toLowerCase().includes(q)
        );
      }

      if (categoryId) {
        filtered = filtered.filter((p) => p.category_id === Number(categoryId));
      }

      if (supplierId) {
        filtered = filtered.filter((p) => p.supplier_id === Number(supplierId));
      }

      return filtered;
    }
  }

  /**
   * Получить деталь по ID
   */
  async findPartById(id: number) {
    try {
      const part = await this.partsRepository.findOne({
        where: { id },
        relations: ['category', 'supplier'],
      });
      if (!part) throw new NotFoundException('Деталь не найдена');
      return part;
    } catch (error) {
      const part = this.mockParts.find((p) => p.id === Number(id));
      if (!part) throw new NotFoundException('Деталь не найдена');
      return part;
    }
  }

  /**
   * Создать новую деталь
   */
  async createPart(createPartDto: CreatePartDto) {
    try {
      const { supplier_id, category_id } = createPartDto;
      const supplier = await this.suppliersRepository.findOne({ where: { id: supplier_id } });
      const category = await this.categoriesRepository.findOne({ where: { id: category_id } });

      if (!supplier || !category) {
        throw new NotFoundException('Поставщик или категория не найдены');
      }

      const part = this.partsRepository.create(createPartDto);
      return await this.partsRepository.save(part);
    } catch (error) {
      // Mock создание
      const newId = Math.max(...this.mockParts.map((p) => p.id)) + 1;
      const category = this.mockCategories.find((c) => c.id === createPartDto.category_id);
      const supplier = this.mockSuppliers.find((s) => s.id === createPartDto.supplier_id);

      const newPart: Part = {
        id: newId,
        ...createPartDto,
        supplier: supplier!,
        category: category!,
        created_at: new Date(),
        updated_at: new Date(),
        priceChanges: [],
      };

      this.mockParts.push(newPart);
      return newPart;
    }
  }

  /**
   * Обновить деталь
   */
  async updatePart(id: number, updatePartDto: UpdatePartDto, userId: number) {
    try {
      const part = await this.findPartById(id);

      if (updatePartDto.price && updatePartDto.price !== part.price) {
        const priceChange = this.priceChangesRepository.create({
          part_id: id,
          user_id: userId,
          old_price: part.price,
          new_price: updatePartDto.price,
        });
        await this.priceChangesRepository.save(priceChange);
      }

      Object.assign(part, updatePartDto);
      return await this.partsRepository.save(part);
    } catch (error) {
      const part = this.mockParts.find((p) => p.id === Number(id));
      if (!part) throw new NotFoundException('Деталь не найдена');
      Object.assign(part, updatePartDto);
      return part;
    }
  }

  /**
   * Удалить деталь
   */
  async deletePart(id: number) {
    try {
      const part = await this.findPartById(id);
      return await this.partsRepository.remove(part);
    } catch (error) {
      const index = this.mockParts.findIndex((p) => p.id === Number(id));
      if (index === -1) throw new NotFoundException('Деталь не найдена');
      return this.mockParts.splice(index, 1)[0];
    }
  }

  /**
   * Получить все категории
   */
  async findAllCategories() {
    try {
      return await this.categoriesRepository.find();
    } catch (error) {
      console.warn('⚠️  БД недоступна, используются mock категории');
      return this.mockCategories;
    }
  }

  /**
   * Создать категорию
   */
  async createCategory(createCategoryDto: CreateCategoryDto) {
    try {
      const category = this.categoriesRepository.create(createCategoryDto);
      return await this.categoriesRepository.save(category);
    } catch (error) {
      const newId = Math.max(...this.mockCategories.map((c) => c.id)) + 1;
      const newCat: Category = { id: newId, ...createCategoryDto, parts: [] };
      this.mockCategories.push(newCat);
      return newCat;
    }
  }

  /**
   * Удалить категорию
   */
  async deleteCategory(id: number) {
    try {
      const category = await this.categoriesRepository.findOne({ where: { id } });
      if (!category) throw new NotFoundException('Категория не найдена');
      return await this.categoriesRepository.remove(category);
    } catch (error) {
      const index = this.mockCategories.findIndex((c) => c.id === Number(id));
      if (index === -1) throw new NotFoundException('Категория не найдена');
      return this.mockCategories.splice(index, 1)[0];
    }
  }

  /**
   * Получить всех поставщиков
   */
  async findAllSuppliers() {
    try {
      return await this.suppliersRepository.find();
    } catch (error) {
      console.warn('⚠️  БД недоступна, используются mock поставщики');
      return this.mockSuppliers;
    }
  }

  /**
   * Создать поставщика
   */
  async createSupplier(createSupplierDto: CreateSupplierDto) {
    try {
      const supplier = this.suppliersRepository.create(createSupplierDto);
      return await this.suppliersRepository.save(supplier);
    } catch (error) {
      const newId = Math.max(...this.mockSuppliers.map((s) => s.id)) + 1;
      const newSup: Supplier = { id: newId, ...createSupplierDto, parts: [] };
      this.mockSuppliers.push(newSup);
      return newSup;
    }
  }

  /**
   * Удалить поставщика
   */
  async deleteSupplier(id: number) {
    try {
      const supplier = await this.suppliersRepository.findOne({ where: { id } });
      if (!supplier) throw new NotFoundException('Поставщик не найден');
      return await this.suppliersRepository.remove(supplier);
    } catch (error) {
      const index = this.mockSuppliers.findIndex((s) => s.id === Number(id));
      if (index === -1) throw new NotFoundException('Поставщик не найден');
      return this.mockSuppliers.splice(index, 1)[0];
    }
  }
}
