import clsx from 'clsx';
import { Image } from '../../models/contentModels/Image';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const ImageComponent = memo(({ id }: { id: string }) => {
  const model = useFormStore(selectElementById<Image>(id));

  if (!model) return null;
  return (
    <img
      src={model.src}
      alt={model.alt}
      className={clsx(model.className)}
      width={model.width}
      height={model.height}
    />
  );
}, compareWithIds);

export default ImageComponent;

interface Props {
  model: Image;
}
