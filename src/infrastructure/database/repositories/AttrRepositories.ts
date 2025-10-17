import { AttrGroup } from "../../../domin/entities/AttrGroup";
import { AttrGroupRepository } from "../../../domin/repositories/AttrGroupRepository";
import { AttrGroupModel } from "../models/AttrGroup";

export class AttrGroupRepositoryIMPL implements AttrGroupRepository {
  async create(attrGroup: AttrGroup): Promise<AttrGroup> {
    const saveedAttrGroup = await AttrGroupModel.create(attrGroup);
    return new AttrGroup({
      id: saveedAttrGroup._id?.toString(),
      name: saveedAttrGroup.name,
      label: saveedAttrGroup.label,
    });
  }
}
