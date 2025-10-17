export class AttrGroup {
  public id?: string;
  public name: string;
  public label: string;

  constructor({
    id,
    name,
    label,
  }: {
    id?: string;
    name: string;
    label: string;
  }) {
    this.id = id;
    this.name = name;
    this.label = label;
  }
}
