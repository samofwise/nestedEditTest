import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Heading } from '../../models/contentModels/Heading';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const HeadingComponent = ({ model }: Props) => {
  const Tag = `h${model.level}` as keyof JSX.IntrinsicElements;

  return <Tag className={clsx(model.className)}>{model.text}</Tag>;
};

const EditableHeadingComponent = memo(({ id }: { id: string }) => {
  // Use selector to only subscribe to this specific element
  // Zustand will only rerender when this element's reference changes
  const model = useFormStore(selectElementById<Heading>(id));
  if (!model) return null;

  // Get stable update function (won't cause re-renders)
  const updateById = useFormStore((state) => state.updateById);
  const [editText, setEditText] = useState(model.text);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const Tag = `h${model.level}` as keyof JSX.IntrinsicElements;

  useEffect(() => {
    setEditText(model.text);
    // Auto-resize textarea when model text changes
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [model.text]);

  useEffect(() => {
    // Auto-resize textarea when editText changes
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [editText]);

  const updateText = (text: string) => {
    setEditText(text);
    updateById(model.id, { text: text });
  };

  const handleBlur = () => {
    if (editText.trim() !== editText) {
      updateText(editText.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      updateText(model.text);
      inputRef.current?.blur();
    }
  };

  return (
    <Tag className={clsx(model.className)}>
      <textarea
        ref={inputRef}
        value={editText}
        onChange={(e) => updateText(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onFocus={(e) => e.stopPropagation()}
        rows={1}
        className="bg-transparent border-none outline-none w-full rounded px-1 transition-all hover:bg-blue-50/30 hover:outline-2 hover:outline-blue-300 hover:outline-dashed focus:bg-blue-50/50 focus:outline-2 focus:outline-blue-500 focus:outline-solid resize-none overflow-hidden"
        style={{ font: 'inherit', color: 'inherit' }}
      />
    </Tag>
  );
}, compareWithIds);

export default HeadingComponent;

interface Props {
  model: Heading;
}

export { EditableHeadingComponent };
