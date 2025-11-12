import clsx from 'clsx';
import { Button } from '../../models/contentModels/Button';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const ButtonComponent = memo(({ id }: { id: string }) => {
  const model = useFormStore(selectElementById<Button>(id));

  if (!model) return null;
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
}, compareWithIds);

export default ButtonComponent;
