import clsx from 'clsx';
import { Form } from '../../models/contentModels/Form';

const FormComponent = ({ model }: Props) => {
  return <form className={clsx(model.className)}>
    <label>Name</label>
    <input type="text" />
    <label>Email</label>
    <input type="email" />
    <button type="submit">Submit</button>
  </form>;
};

export default FormComponent;

interface Props {
  model: Form;
}
