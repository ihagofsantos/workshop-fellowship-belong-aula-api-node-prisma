import { Router } from "express";
import { validate } from "../../shared/middlewares/validate.middleware";
import { createProductSchema } from "./dto/create-product.dto";
import { updateProductSchema } from "./dto/update-product.dto";
import * as ProductsController from "./products.controller";

const router = Router();

router.get("/", ProductsController.findAll);
router.get("/:id", ProductsController.findOne);
router.post("/", validate(createProductSchema), ProductsController.create);
router.put("/:id", validate(updateProductSchema), ProductsController.update);
router.delete("/:id", ProductsController.remove);

export default router;
