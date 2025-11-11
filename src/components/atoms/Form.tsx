import clsx from 'clsx';
import { Form } from '../../models/contentModels/Form';

const FormComponent = ({ model, children }: Props) => {
  return <form className={clsx(model.className)}>{children}</form>;
};

export default FormComponent;

interface Props {
  model: Form;
  children?: React.ReactNode;
}
