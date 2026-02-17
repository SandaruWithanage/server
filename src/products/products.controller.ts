import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ForbiddenException, Request } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    private checkAdmin(req: any) {
        if (req.user.role !== 'ADMIN') throw new ForbiddenException('Admin access required');
    }

    @Post()
    create(@Request() req: any, @Body() createProductDto: CreateProductDto) {
        this.checkAdmin(req);
        return this.productsService.create(createProductDto);
    }

    @Get()
    findAll(@Request() req: any) {
        this.checkAdmin(req);
        return this.productsService.findAll();
    }

    @Get(':id')
    findOne(@Request() req: any, @Param('id') id: string) {
        this.checkAdmin(req);
        return this.productsService.findOne(+id);
    }

    @Patch(':id')
    update(@Request() req: any, @Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        this.checkAdmin(req);
        return this.productsService.update(+id, updateProductDto);
    }

    @Delete(':id')
    remove(@Request() req: any, @Param('id') id: string) {
        this.checkAdmin(req);
        return this.productsService.remove(+id);
    }
}
