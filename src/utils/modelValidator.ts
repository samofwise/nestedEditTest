import { BaseModel } from '../models/BaseModel';
import { headingSchema, Heading } from '../models/contentModels/Heading';
import { paragraphSchema, Paragraph } from '../models/contentModels/Paragraph';
import { imageSchema, Image } from '../models/contentModels/Image';
import { buttonSchema, Button } from '../models/contentModels/Button';
import { linkSchema, Link } from '../models/contentModels/Link';
import { dividerSchema, Divider } from '../models/contentModels/Divider';
import { formSchema, Form } from '../models/contentModels/Form';
import { Section, sectionSchema } from '../models/Section';

type ValidatedModel =
  | Heading
  | Paragraph
  | Image
  | Button
  | Link
  | Divider
  | Form
  | Section;

/**
 * Validates and converts a BaseModel to the correct typed model based on its type field
 */
export function validateModel(model: BaseModel): ValidatedModel {
  console.log('validating model from validateModel', model);
  const { type } = model;

  try {
    switch (type) {
      case 'section':
        return sectionSchema.parse(model) as Section;
      case 'heading':
        console.log('validating heading', model);
        const validatedModel = headingSchema.parse(model);
        console.log('validated heading after parse', validatedModel);
        return validatedModel;
      case 'paragraph':
        return paragraphSchema.parse(model) as Paragraph;
      case 'image':
        return imageSchema.parse(model) as Image;
      case 'button':
        return buttonSchema.parse(model) as Button;
      case 'link':
        return linkSchema.parse(model) as Link;
      case 'divider':
        return dividerSchema.parse(model) as Divider;
      case 'form':
        return formSchema.parse(model) as Form;
      default:
        throw new Error(`Unknown model type: ${type}`);
    }
  } catch (error) {
    console.error(`Error validating model: ${error}`, "type:", type);
    throw error;
  }
}