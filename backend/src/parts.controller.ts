import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { PartsService } from './parts.service';
import { CreatePartDto, UpdatePartDto, CreateCategoryDto, CreateSupplierDto } from './dtos';
import { AuthGuard, AdminGuard } from './auth.guard';

/**
 * Контроллер для работы с деталями, категориями и поставщиками
 */
@Controller()
export class PartsController {
  constructor(private partsService: PartsService) {}

  // ========== ДЕТАЛИ ==========

  /**
   * GET /parts - Получить все детали с поиском и фильтрацией
   * Query параметры: ?search=название, ?category_id=1, ?supplier_id=1
   */
  @Get('parts')
  async getParts(
    @Query('search') search?: string,
    @Query('category_id') categoryId?: number,
    @Query('supplier_id') supplierId?: number,
  ) {
    return this.partsService.findAllParts(search, categoryId, supplierId);
  }

  /**
   * GET /parts/:id - Получить деталь по ID
   */
  @Get('parts/:id')
  async getPartById(@Param('id') id: number) {
    return this.partsService.findPartById(id);
  }

  /**
   * POST /parts - Создать новую деталь (только админ)
   */
  @Post('parts')
  @UseGuards(AdminGuard)
  async createPart(@Body() createPartDto: CreatePartDto) {
    return this.partsService.createPart(createPartDto);
  }

  /**
   * PATCH /parts/:id - Обновить деталь (только админ)
   */
  @Patch('parts/:id')
  @UseGuards(AdminGuard)
  async updatePart(
    @Param('id') id: number,
    @Body() updatePartDto: UpdatePartDto,
    @Request() req: any,
  ) {
    return this.partsService.updatePart(id, updatePartDto, req.user.sub);
  }

  /**
   * DELETE /parts/:id - Удалить деталь (только админ)
   */
  @Delete('parts/:id')
  @UseGuards(AdminGuard)
  async deletePart(@Param('id') id: number) {
    return this.partsService.deletePart(id);
  }

  // ========== КАТЕГОРИИ ==========

  /**
   * GET /categories - Получить все категории
   */
  @Get('categories')
  async getCategories() {
    return this.partsService.findAllCategories();
  }

  /**
   * POST /categories - Создать категорию (только админ)
   */
  @Post('categories')
  @UseGuards(AdminGuard)
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.partsService.createCategory(createCategoryDto);
  }

  /**
   * DELETE /categories/:id - Удалить категорию (только админ)
   */
  @Delete('categories/:id')
  @UseGuards(AdminGuard)
  async deleteCategory(@Param('id') id: number) {
    return this.partsService.deleteCategory(id);
  }

  // ========== ПОСТАВЩИКИ ==========

  /**
   * GET /suppliers - Получить всех поставщиков
   */
  @Get('suppliers')
  async getSuppliers() {
    return this.partsService.findAllSuppliers();
  }

  /**
   * POST /suppliers - Создать поставщика (только админ)
   */
  @Post('suppliers')
  @UseGuards(AdminGuard)
  async createSupplier(@Body() createSupplierDto: CreateSupplierDto) {
    return this.partsService.createSupplier(createSupplierDto);
  }

  /**
   * DELETE /suppliers/:id - Удалить поставщика (только админ)
   */
  @Delete('suppliers/:id')
  @UseGuards(AdminGuard)
  async deleteSupplier(@Param('id') id: number) {
    return this.partsService.deleteSupplier(id);
  }
}
