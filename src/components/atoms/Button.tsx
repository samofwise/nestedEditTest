import clsx from 'clsx';
import { Button } from '../../models/contentModels/Button';

const ButtonComponent = ({ model }: Props) => {
  return (
    <button
      type="button"
      // onClick={model.onClick}
      // disabled={model.disabled}
      className={clsx(model.className)}
    >
      {model.text}
    </button>
  );
};

export default ButtonComponent;

interface Props {
  model: Button;
}
