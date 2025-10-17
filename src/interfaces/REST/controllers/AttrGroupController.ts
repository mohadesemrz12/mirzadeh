import { Request, Response } from "express";
import { AttrGroupRepositoryIMPL } from "../../../infrastructure/database/repositories/AttrRepositories";
import { AttrGroupServies } from "../../../application/services/AttrGroupServiece";


const attrGroupRepo = new AttrGroupRepositoryIMPL();
const attrGroupService = new AttrGroupServies(attrGroupRepo);

export class AttrGroupController {
  async createAttrGroup(req: Request, res: Response) {
      const { name, label } = req.body;
      const attrGroup = await attrGroupService.createAttrGroup({ name, label });
      res.status(201).json(attrGroup);
    }
  }
