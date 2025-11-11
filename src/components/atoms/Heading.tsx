import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Heading } from '../../models/contentModels/Heading';

const HeadingComponent = ({ model }: Props) => {
  const Tag = `h${model.level}` as keyof JSX.IntrinsicElements;

  return <Tag className={clsx(model.className)}>{model.text}</Tag>;
};

const EditableHeadingComponent = ({ model }: Props) => {
  const [editText, setEditText] = useState(model.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const Tag = `h${model.level}` as keyof JSX.IntrinsicElements;

  useEffect(() => {
    setEditText(model.text);
  }, [model.text]);

  return (
    <Tag className={clsx(model.className)}>
      <input
        ref={inputRef}
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className="bg-transparent border-none outline-none w-full rounded px-1 transition-all hover:bg-blue-50/30 hover:outline-2 hover:outline-blue-300 hover:outline-dashed focus:bg-blue-50/50 focus:outline-2 focus:outline-blue-500 focus:outline-solid"
        style={{ font: 'inherit', color: 'inherit' }}
      />
    </Tag>
  );
};

export default HeadingComponent;

interface Props {
  model: Heading;
}

export { EditableHeadingComponent };
