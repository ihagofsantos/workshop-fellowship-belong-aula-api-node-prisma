import { Request, Response } from "express";
import { ProductsService } from "./products.service";

const service = new ProductsService();

export async function findAll(req: Request, res: Response): Promise<void> {
  const products = await service.findAll();
  res.json(products);
}

export async function findOne(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  // Valida se o ID é um número válido
  if (isNaN(id)) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  const product = await service.findOne(id);

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(product);
}

export async function create(req: Request, res: Response): Promise<void> {
  const product = await service.create(req.body);
  res.status(201).json(product);
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  // Valida se o ID é um número válido
  if (isNaN(id)) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  const existing = await service.findOne(id);
  if (!existing) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  const product = await service.update(id, req.body);
  res.json(product);
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  // Valida se o ID é um número válido
  if (isNaN(id)) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  const existing = await service.findOne(id);
  if (!existing) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  await service.remove(id);
  res.status(204).send();
}
