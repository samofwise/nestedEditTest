import clsx from 'clsx';
import { Image } from '../../models/contentModels/Image';

const ImageComponent = ({ model }: Props) => {
  return (
    <img
      src={model.src}
      alt={model.alt}
      className={clsx(model.className)}
      width={model.width}
      height={model.height}
    />
  );
};

export default ImageComponent;

interface Props {
  model: Image;
}
