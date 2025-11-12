import clsx from 'clsx';
import { Link } from '../../models/contentModels/Link';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const LinkComponent = memo(({ id }: { id: string }) => {
  const model = useFormStore(selectElementById<Link>(id));

  if (!model) return null;

  return (
    <a
      href={model.href}
      target={model.target}
      className={clsx(model.className)}
    >
      {model.text}
    </a>
  );
}, compareWithIds);

export default LinkComponent;

interface Props {
  model: Link;
}
