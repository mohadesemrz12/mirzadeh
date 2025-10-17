import { AttrGroup } from "../entities/AttrGroup";

export interface AttrGroupRepository {
  create(attrGroup: AttrGroup): Promise<AttrGroup>;
}
