import clsx from 'clsx';
import { Paragraph } from '../../models/contentModels/Paragraph';
import { useEffect, useRef, useState } from 'react';

const ParagraphComponent = ({ model }: Props) => {
  return <p className={clsx(model.className)}>{model.text}</p>;
};

const EditableParagraphComponent = ({ model }: Props) => {
  const [text, setText] = useState(model.text);

  useEffect(() => {
    setText(model.text);
  }, [model.text]);

  return (
    <p className={clsx(model.className)}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="bg-transparent border-none outline-none w-full rounded px-1 transition-all hover:bg-blue-50/30 hover:outline-2 hover:outline-blue-300 hover:outline-dashed focus:bg-blue-50/50 focus:outline-2 focus:outline-blue-500 focus:outline-solid"
        style={{ font: 'inherit', color: 'inherit' }}
      />
    </p>
  );
};

export default ParagraphComponent;

interface Props {
  model: Paragraph;
}

export { EditableParagraphComponent };
