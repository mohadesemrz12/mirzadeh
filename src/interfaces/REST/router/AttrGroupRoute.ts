import express from "express";
import { AttrGroupController } from "../controllers/AttrGroupController";


const router = express.Router();

const attrGroupController = new AttrGroupController();

router.route("/").post(attrGroupController.createAttrGroup);

export default router;