import { BaseModel } from "./BaseModel";

export interface Page extends BaseModel {
  name: string;
  children: BaseModel[];
}