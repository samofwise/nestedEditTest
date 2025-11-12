import { Heading } from '../models/contentModels/Heading';
import { Paragraph } from '../models/contentModels/Paragraph';
import { Image } from '../models/contentModels/Image';
import { Button } from '../models/contentModels/Button';
import { Link } from '../models/contentModels/Link';
import { Divider } from '../models/contentModels/Divider';
import { Form } from '../models/contentModels/Form';
import { Section } from '../models/Section';
import { EditableHeadingComponent } from '../components/atoms/Heading';
import { EditableParagraphComponent } from '../components/atoms/Paragraph';
import ImageComponent from '../components/atoms/Image';
import ButtonComponent from '../components/atoms/Button';
import LinkComponent from '../components/atoms/Link';
import DividerComponent from '../components/atoms/Divider';
import FormComponent from '../components/atoms/Form';
import { EditableSectionComponent } from '../components/organisms/Section';
import { BaseModel } from '../models/BaseModel';
import { validateModel } from './modelValidator';
import { useFormStore } from '../store/formStore';

type ValidatedModel =
  | Heading
  | Paragraph
  | Image
  | Button
  | Link
  | Divider
  | Form
  | Section;

// Wrapper component that only subscribes to its specific element
// This is the key: using a selector means only this component re-renders
// when THIS specific element changes
// const RenderComponentWrapper = ({ model }: { model: BaseModel }) => {
//   // Zustand selector: only re-renders when THIS element changes
//   const latestModel =
//     useFormStore((state) => state.getElementById(model.id)) || model;

//   const validatedModel = validateModel(latestModel);
//   return <>{getComponentFromValidatedModel(validatedModel)}</>;
// };

const renderComponent = (id: string, type: string): React.ReactNode => {
  switch (type) {
    case 'heading':
      return <EditableHeadingComponent id={id} />;
    case 'paragraph':
      return <EditableParagraphComponent id={id} />;
    case 'image':
      return <ImageComponent id={id} />;
    case 'button':
      return <ButtonComponent id={id} />;
    case 'link':
      return <LinkComponent id={id} />;
    case 'divider':
      return <DividerComponent id={id} />;
    case 'form':
      return <FormComponent id={id} />;
    case 'section':
      return <EditableSectionComponent id={id} renderChild={renderComponent} />;
    default:
      return null;
  }
};

export { renderComponent };
