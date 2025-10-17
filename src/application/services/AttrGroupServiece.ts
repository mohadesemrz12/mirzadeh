import { AttrGroup } from "../../domin/entities/AttrGroup";
import { AttrGroupRepository } from "../../domin/repositories/AttrGroupRepository";
import { CreatAttrGroupUseCase } from "../use-cases/AttrGroup/CreateAttrGroupUseCase";

export class AttrGroupServies {
  constructor(private attrGroupRepo: AttrGroupRepository) {}

  createAttrGroup(input: { name: string; label: string }): Promise<AttrGroup> {
    const createAttrGroupUseCase = new CreatAttrGroupUseCase(
      this.attrGroupRepo
    );

    return createAttrGroupUseCase.execute(input);
  }
}
