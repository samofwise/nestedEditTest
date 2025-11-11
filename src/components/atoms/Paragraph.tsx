import clsx from 'clsx';
import { Paragraph } from '../../models/contentModels/Paragraph';
import { useEffect, useState, useRef } from 'react';
import { useFormStore } from '../../store/formStore';

const ParagraphComponent = ({ model }: Props) => {
  return <p className={clsx(model.className)}>{model.text}</p>;
};

const EditableParagraphComponent = ({ model }: Props) => {
  const updateById = useFormStore((state) => state.updateById);
  const [text, setText] = useState(model.text);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setText(model.text);
    // Auto-resize textarea when model text changes
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [model.text]);

  useEffect(() => {
    // Auto-resize textarea when text changes
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);

  const updateText = (newText: string) => {
    setText(newText);
    updateById(model.id, { text: newText });
  };

  const handleBlur = () => {
    if (text.trim() !== text) {
      updateText(text.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      updateText(model.text);
      textareaRef.current?.blur();
    }
  };

  return (
    <p className={clsx(model.className)}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => updateText(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onFocus={(e) => e.stopPropagation()}
        rows={1}
        className="bg-transparent border-none outline-none w-full rounded px-1 transition-all hover:bg-blue-50/30 hover:outline-2 hover:outline-blue-300 hover:outline-dashed focus:bg-blue-50/50 focus:outline-2 focus:outline-blue-500 focus:outline-solid resize-none overflow-hidden"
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
