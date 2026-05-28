import { describe, it, expect } from '@jest/globals'
import request from 'supertest';
import app from '../../app';
import { getTestPrismaClient } from '../setup';

const prisma = getTestPrismaClient();


describe('Products API Test Suite', () => {
    describe('GET /products', () => {
        it('should return an empty list when dont have products', async () => {
            const response = await request(app)
                .get('/products')
                .expect(200);

            expect(response.body).toEqual([]);
            expect(Array.isArray(response.body)).toBe(true);
        });

        it('should be return a list of products', async () => {
            // Cria produtos de teste
            const produto1 = await prisma.product.create({
                data: {
                    name: 'Produto Teste 1',
                    description: 'Descrição do produto 1',
                    price: 99.99,
                    stock: 10,
                },
            });

            const produto2 = await prisma.product.create({
                data: {
                    name: 'Produto Teste 2',
                    description: 'Descrição do produto 2',
                    price: 149.99,
                    stock: 5,
                },
            });

            const response = await request(app)
                .get('/products')
                .expect(200);

            expect(response.body).toHaveLength(2);

            // Verifica se os produtos estão na resposta (ordem não importa)
            const produto1NaResposta = response.body.find((p: any) => p.id === produto1.id);
            const produto2NaResposta = response.body.find((p: any) => p.id === produto2.id);

            expect(produto1NaResposta).toBeDefined();
            expect(produto1NaResposta.name).toBe('Produto Teste 1');
            expect(produto1NaResposta.price).toBe(99.99);

            expect(produto2NaResposta).toBeDefined();
            expect(produto2NaResposta.name).toBe('Produto Teste 2');
            expect(produto2NaResposta.price).toBe(149.99);
        });
    });

    describe('GET /products/:id', () => { 
        it('should be return a a product', async () => {
            const produto = await prisma.product.create({
                data: {
                    name: 'Produto Teste',
                    description: 'Descrição do produto',
                    price: 199.99,
                    stock: 15,
                },
            });

            const response = await request(app)
                .get(`/products/${produto.id}`)
                .expect(200);

            expect(response.body).toHaveProperty('id', produto.id);
            expect(response.body).toHaveProperty('name', 'Produto Teste');
            expect(response.body).toHaveProperty('price', 199.99);
            expect(response.body).toHaveProperty('stock', 15);
        });

        it('should be return a 404 status when product dont exists', async () => {
            const response = await request(app)
                .get('/products/99999')
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });

        it('should be return a 404 status when is an invalid ID', async () => {
            const response = await request(app)
                .get('/products/abc')
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });
    });

    describe('POST /products', () => {
        it('should be create a new product with valid data', async () => {
            const novoProduto = {
                name: 'Novo Produto',
                description: 'Descrição do novo produto',
                price: 299.99,
                stock: 20,
            };

            const response = await request(app)
                .post('/products')
                .send(novoProduto)
                .expect(201);

            expect(response.body).toHaveProperty('id');
            expect(response.body).toHaveProperty('name', 'Novo Produto');
            expect(response.body).toHaveProperty('description', 'Descrição do novo produto');
            expect(response.body).toHaveProperty('price', 299.99);
            expect(response.body).toHaveProperty('stock', 20);
            expect(response.body).toHaveProperty('createdAt');
            expect(response.body).toHaveProperty('updatedAt');
        });

        it('should be create a product without description', async () => {
            const produtoSemDescricao = {
                name: 'Produto sem Descrição',
                price: 99.99,
                stock: 5,
            };

            const response = await request(app)
                .post('/products')
                .send(produtoSemDescricao)
                .expect(201);

            expect(response.body).toHaveProperty('id');
            expect(response.body).toHaveProperty('name', 'Produto sem Descrição');
            expect(response.body).toHaveProperty('description', null);
            expect(response.body).toHaveProperty('price', 99.99);
        });

        it('should be create a product with zero default stock', async () => {
            const produtoSemStock = {
                name: 'Produto sem Stock',
                price: 149.99,
            };

            const response = await request(app)
                .post('/products')
                .send(produtoSemStock)
                .expect(201);

            expect(response.body).toHaveProperty('stock', 0);
        });

        it('should be return an error when create a product without name property', async () => {
            const produtoSemNome = {
                price: 99.99,
            };

            await request(app)
                .post('/products')
                .send(produtoSemNome)
                .expect(400);
        });

        it('should be return error when create a product with negative price', async () => {
            const produtoPrecoNegativo = {
                name: 'Produto Inválido',
                price: -10,
            };

            await request(app)
                .post('/products')
                .send(produtoPrecoNegativo)
                .expect(400);
        });

        it('should be return error when create a product with negative stock', async () => {
            const produtoStockNegativo = {
                name: 'Produto Stock Inválido',
                price: 99.99,
                stock: -5,
            };

            await request(app)
                .post('/products')
                .send(produtoStockNegativo)
                .expect(400);
        });
    });

    describe('PUT /products/:id', () => { 
        it('should be update an exitent product', async () => {
            const produto = await prisma.product.create({
                data: {
                    name: 'Produto Original',
                    description: 'Descrição original',
                    price: 100,
                    stock: 10,
                },
            });

            const dadosAtualizacao = {
                name: 'Produto Atualizado',
                description: 'Descrição atualizada',
                price: 199.99,
                stock: 25,
            };

            const response = await request(app)
                .put(`/products/${produto.id}`)
                .send(dadosAtualizacao)
                .expect(200);

            expect(response.body).toHaveProperty('id', produto.id);
            expect(response.body).toHaveProperty('name', 'Produto Atualizado');
            expect(response.body).toHaveProperty('description', 'Descrição atualizada');
            expect(response.body).toHaveProperty('price', 199.99);
            expect(response.body).toHaveProperty('stock', 25);
        });

        it('should be update partial atributes', async () => {
            const produto = await prisma.product.create({
                data: {
                    name: 'Produto Original',
                    price: 100,
                    stock: 10,
                },
            });

            const dadosParciais = {
                price: 149.99,
            };

            const response = await request(app)
                .put(`/products/${produto.id}`)
                .send(dadosParciais)
                .expect(200);

            expect(response.body).toHaveProperty('id', produto.id);
            expect(response.body).toHaveProperty('name', 'Produto Original');
            expect(response.body).toHaveProperty('price', 149.99);
        });

        it('should be return 404 error when update an inexistent product', async () => {
            const dadosAtualizacao = {
                name: 'Produto Atualizado',
                price: 199.99,
            };

            const response = await request(app)
                .put('/products/99999')
                .send(dadosAtualizacao)
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });

        it('should be return 404 when ID is invalid', async () => {
            const dadosAtualizacao = {
                name: 'Produto Atualizado',
                price: 199.99,
            };

            const response = await request(app)
                .put('/products/abc')
                .send(dadosAtualizacao)
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });

        it('should be return error when update product with negative price', async () => {
            const produto = await prisma.product.create({
                data: {
                    name: 'Produto Original',
                    price: 100,
                    stock: 10,
                },
            });

            const dadosInvalidos = {
                price: -10,
            };

            await request(app)
                .put(`/products/${produto.id}`)
                .send(dadosInvalidos)
                .expect(400);
        });
    });

    describe('DELETE /products/:id', () => {
        it('should be delete a product', async () => {
            const produto = await prisma.product.create({
                data: {
                    name: 'Produto para Deletar',
                    price: 99.99,
                    stock: 5,
                },
            });

            await request(app)
                .delete(`/products/${produto.id}`)
                .expect(204);

            // Verifica se o produto foi realmente removido
            const produtoNoBanco = await prisma.product.findUnique({
                where: { id: produto.id },
            });

            expect(produtoNoBanco).toBeNull();
        });

        it('should be return 404 error when delete an inexistent product', async () => {
            const response = await request(app)
                .delete('/products/99999')
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });

        it('should be return 404 when ID is invalid', async () => {
            const response = await request(app)
                .delete('/products/abc')
                .expect(404);

            expect(response.body).toHaveProperty('message', 'Product not found');
        });

        it('should be remove only one product', async () => {
            const produto1 = await prisma.product.create({
                data: {
                    name: 'Produto 1',
                    price: 100,
                    stock: 10,
                },
            });

            const produto2 = await prisma.product.create({
                data: {
                    name: 'Produto 2',
                    price: 200,
                    stock: 20,
                },
            });

            // Remove o primeiro produto
            await request(app)
                .delete(`/products/${produto1.id}`)
                .expect(204);

            // Verifica se o primeiro foi removido
            const produto1NoBanco = await prisma.product.findUnique({
                where: { id: produto1.id },
            });
            expect(produto1NoBanco).toBeNull();

            // Verifica se o segundo ainda existe
            const produto2NoBanco = await prisma.product.findUnique({
                where: { id: produto2.id },
            });
            expect(produto2NoBanco).toBeDefined();
            expect(produto2NoBanco?.name).toBe('Produto 2');
        });
    });
});
