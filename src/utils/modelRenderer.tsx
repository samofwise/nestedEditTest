import { Heading } from '../models/contentModels/Heading';
import { Paragraph } from '../models/contentModels/Paragraph';
import { Image } from '../models/contentModels/Image';
import { Button } from '../models/contentModels/Button';
import { Link } from '../models/contentModels/Link';
import { Divider } from '../models/contentModels/Divider';
import { Form } from '../models/contentModels/Form';
import { Section } from '../models/Section';
import HeadingComponent, {
  EditableHeadingComponent,
} from '../components/atoms/Heading';
import ParagraphComponent, {
  EditableParagraphComponent,
} from '../components/atoms/Paragraph';
import ImageComponent from '../components/atoms/Image';
import ButtonComponent from '../components/atoms/Button';
import LinkComponent from '../components/atoms/Link';
import DividerComponent from '../components/atoms/Divider';
import FormComponent from '../components/atoms/Form';
import SectionComponent from '../components/organisms/Section';
import { BaseModel } from '../models/BaseModel';
import { validateModel } from './modelValidator';

type ValidatedModel =
  | Heading
  | Paragraph
  | Image
  | Button
  | Link
  | Divider
  | Form
  | Section;

const renderComponent = (model: BaseModel): React.ReactNode => {
  const validatedModel = validateModel(model);
  return getComponentFromValidatedModel(validatedModel);
};

const getComponentFromValidatedModel = (
  model: ValidatedModel
): React.ReactNode => {
  switch (model.type) {
    case 'heading':
      return <EditableHeadingComponent model={model} />;
    case 'paragraph':
      return <EditableParagraphComponent model={model} />;
    case 'image':
      return <ImageComponent model={model} />;
    case 'button':
      return <ButtonComponent model={model} />;
    case 'link':
      return <LinkComponent model={model} />;
    case 'divider':
      return <DividerComponent model={model} />;
    case 'form':
      return <FormComponent model={model} />;
    case 'section':
      return <SectionComponent model={model} renderChild={renderComponent} />;
    default:
      return null;
  }
};

export { renderComponent };
