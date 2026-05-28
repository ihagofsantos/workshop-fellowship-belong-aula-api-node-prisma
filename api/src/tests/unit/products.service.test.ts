import { faker } from '@faker-js/faker'
import { expect, describe, it, jest, beforeAll, beforeEach } from '@jest/globals'
import { ProductsService } from '../../modules/products/products.service'
import { ProductType } from '../../shared/types/product.type'
import prisma from '../../shared/database/prisma'
import { CreateProductDto } from '../../modules/products/dto/create-product.dto'
import { UpdateProductDto } from '../../modules/products/dto/update-product.dto'

// Stub
jest.mock('../../shared/database/prisma', () => {
    return {
        product: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        }
    }
})

describe('ProductService test suite', () => {
    let service: ProductsService
    let productsMock: ProductType[]

    beforeAll(() => {
        service = new ProductsService()
        productsMock = faker.helpers.multiple(() => ({
            id: faker.number.int(),
            name: faker.book.title(),
            description: faker.book.genre(),
            price: faker.number.float(),
            stock: faker.number.int(),
            createdAt: faker.date.past(),
            updatedAt: faker.date.past(),
        }), { count: 5 }) as unknown as ProductType[]
    })

    beforeEach(() => {
        jest.clearAllMocks()
    })

    describe('findAll', () => {
        it('should be return all products', async () => {
            const spy = jest.spyOn(prisma.product, 'findMany')
              .mockResolvedValueOnce(productsMock)
            const result = await service.findAll()

            expect(result).toStrictEqual(productsMock)
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({ orderBy: { createdAt: "desc" } })
        })

        it('should be return an empty array when not found products', async () => {
            const spy = jest.spyOn(prisma.product, 'findMany')
              .mockResolvedValueOnce([])
            const result = await service.findAll()

            expect(result).toStrictEqual([])
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({ orderBy: { createdAt: "desc" } })
        })
    })

    describe('findOne', () => {
        it('should be return a product by id', async () => {
            const productMock = productsMock[0]
            const spy = jest.spyOn(prisma.product, 'findUnique')
                .mockResolvedValue(productMock)
            const result = await service.findOne(1)
            expect(result).toStrictEqual(productMock)
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({ where: { id: 1 } })
        })

        it('should be return null when not found product', async () => {
            const spy = jest.spyOn(prisma.product, 'findUnique')
                .mockResolvedValue(null)
            
            const result = await service.findOne(1)
            expect(result).toBeNull()
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({ where: { id: 1 } })
        })
    })
    describe('create', () => {
        it('should be create a new product', async () => {
            const newProductMock: CreateProductDto = {
                name: faker.book.title(),
                description: faker.book.genre(),
                price: faker.number.float(),
                stock: faker.number.int(),
            }

            const createdProductMock = {
                ...newProductMock,
                id: faker.number.int(),
                description: newProductMock.description ?? null,
                createdAt: faker.date.past(),
                updatedAt: faker.date.past(),
            }

            const spy = jest.spyOn(prisma.product, 'create')
                .mockResolvedValue(createdProductMock)

            const result = await service.create(newProductMock)
            expect(result).toStrictEqual(createdProductMock)
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({ data: newProductMock })
        })
    })
    describe('update', () => {
        it('should be update a product by id', async () => {
            const updateMock: UpdateProductDto = {
                name: faker.book.title(),
            }

            const updatedProductMock = {
                ...productsMock[0],
                ...updateMock,
            }

            const spy = jest.spyOn(prisma.product, 'update')
                .mockResolvedValue(updatedProductMock)

            const result = await service.update(1, updateMock)
            expect(result).toStrictEqual(updatedProductMock)
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({
                where: { id: 1 },
                data: updateMock,
            })
        })
    })
    describe('update', () => {
        it('should be update a product by id', async () => {
            const spy = jest.spyOn(prisma.product, 'delete')

            await service.remove(1)
            expect(spy).toHaveBeenCalledTimes(1)
            expect(spy).toHaveBeenCalledWith({
                where: { id: 1 },
            })
        })
    })
})