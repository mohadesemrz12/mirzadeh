import { AttrGroup } from "../../../domin/entities/AttrGroup";
import { AttrGroupRepository } from "../../../domin/repositories/AttrGroupRepository";

export class CreatAttrGroupUseCase {
  constructor(private attrGroupRepo: AttrGroupRepository) {}
  async execute(attrGroup: AttrGroup): Promise<AttrGroup> {
    return this.attrGroupRepo.create(attrGroup);
  }
}
