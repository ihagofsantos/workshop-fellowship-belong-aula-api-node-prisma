import prisma from "../../shared/database/prisma";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

export class ProductsService {
  findAll() {
    return prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  findOne(id: number) {
    return prisma.product.findUnique({
      where: { id },
    });
  }

  create(data: CreateProductDto) {
    return prisma.product.create({ data });
  }

  update(id: number, data: UpdateProductDto) {
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return prisma.product.delete({
      where: { id },
    });
  }
}
