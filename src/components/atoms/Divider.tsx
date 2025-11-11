import clsx from 'clsx';
import { Divider } from '../../models/contentModels/Divider';

const DividerComponent = ({ model }: Props) => {
  const orientation = model.orientation || 'horizontal';
  console.log('Divider is re-rendering');

  if (orientation === 'horizontal') {
    return <hr className={clsx('w-full border-t', model.className)} />;
  }

  return (
    <div
      className={clsx('h-full border-l', model.className)}
      role="separator"
      aria-orientation="vertical"
    />
  );
};

export default DividerComponent;

interface Props {
  model: Divider;
}
