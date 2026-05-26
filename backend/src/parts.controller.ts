import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { PartsService } from './parts.service';
import { CreatePartDto, UpdatePartDto, CreateCategoryDto, CreateSupplierDto } from './dtos';
import { AuthGuard, AdminGuard } from './auth.guard';


@Controller()
export class PartsController {
  constructor(private partsService: PartsService) {}

  @Get('parts')
  async getParts(
    @Query('search') search?: string,
    @Query('category_id') categoryId?: number,
    @Query('supplier_id') supplierId?: number,
  ) {
    return this.partsService.findAllParts(search, categoryId, supplierId);
  }


  @Get('parts/:id')
  async getPartById(@Param('id') id: number) {
    return this.partsService.findPartById(id);
  }


  @Post('parts')
  @UseGuards(AdminGuard)
  async createPart(@Body() createPartDto: CreatePartDto) {
    return this.partsService.createPart(createPartDto);
  }


  @Patch('parts/:id')
  @UseGuards(AdminGuard)
  async updatePart(
    @Param('id') id: number,
    @Body() updatePartDto: UpdatePartDto,
    @Request() req: any,
  ) {
    return this.partsService.updatePart(id, updatePartDto, req.user.sub);
  }


  @Delete('parts/:id')
  @UseGuards(AdminGuard)
  async deletePart(@Param('id') id: number) {
    return this.partsService.deletePart(id);
  }

  @Get('categories')
  async getCategories() {
    return this.partsService.findAllCategories();
  }


  @Post('categories')
  @UseGuards(AdminGuard)
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.partsService.createCategory(createCategoryDto);
  }


  @Delete('categories/:id')
  @UseGuards(AdminGuard)
  async deleteCategory(@Param('id') id: number) {
    return this.partsService.deleteCategory(id);
  }

  @Get('suppliers')
  async getSuppliers() {
    return this.partsService.findAllSuppliers();
  }


  @Post('suppliers')
  @UseGuards(AdminGuard)
  async createSupplier(@Body() createSupplierDto: CreateSupplierDto) {
    return this.partsService.createSupplier(createSupplierDto);
  }

  @Delete('suppliers/:id')
  @UseGuards(AdminGuard)
  async deleteSupplier(@Param('id') id: number) {
    return this.partsService.deleteSupplier(id);
  }
}
