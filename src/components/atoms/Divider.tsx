import clsx from 'clsx';
import { Divider } from '../../models/contentModels/Divider';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const DividerComponent = memo(({ id }: { id: string }) => {
  const model = useFormStore(selectElementById<Divider>(id));
  if (!model) return null;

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
}, compareWithIds);

export default DividerComponent;

interface Props {
  model: Divider;
}
