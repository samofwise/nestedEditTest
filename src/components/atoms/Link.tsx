import clsx from 'clsx';
import { Link } from '../../models/contentModels/Link';

const LinkComponent = ({ model }: Props) => {
  return (
    <a
      href={model.href}
      target={model.target}
      className={clsx(model.className)}
    >
      {model.text}
    </a>
  );
};

export default LinkComponent;

interface Props {
  model: Link;
}
