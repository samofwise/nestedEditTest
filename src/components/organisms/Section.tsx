import { Section } from '../../models/Section';
import { BaseModel } from '../../models/BaseModel';
import { Fragment, useState, useRef, memo } from 'react';
import clsx from 'clsx';
import SectionEditorPane from './SectionEditorPane';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';

const SectionComponent = memo(
  ({
    id,
    renderChild,
  }: {
    id: string;
    renderChild: (id: string, type: string) => React.ReactNode;
  }) => {
    // Just use selectElementById - it will only rerender when THIS section changes
    const section = useFormStore(selectElementById<Section>(id));
    if (!section) return null;

    const gridCols = getGridCols(section.columns.length);
    const backgroundColor = section.backgroundColor;

    return (
      <article
        className={clsx('grid gap-6', gridCols, section.className)}
        style={backgroundColor ? { backgroundColor } : undefined}
      >
        {section.columns.map((column, columnIndex) => (
          <section key={columnIndex}>
            {column.map((child, index) => (
              <Fragment key={child.id || index}>
                {renderChild(child.id, child.type)}
              </Fragment>
            ))}
          </section>
        ))}
      </article>
    );
  },
  compareWithIds
);

const EditableSectionComponent = memo(
  ({
    id,
    renderChild,
  }: {
    id: string;
    renderChild: (id: string, type: string) => React.ReactNode;
  }) => {
    const [isEditing, setIsEditing] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const paneRef = useRef<HTMLDivElement>(null);

    const handleFocus = () => {
      setIsEditing(true);
    };

    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
      const relatedTarget = e.relatedTarget as Node | null;
      if (
        paneRef.current &&
        relatedTarget &&
        (paneRef.current.contains(relatedTarget) ||
          paneRef.current === relatedTarget)
      ) {
        return;
      }
      setIsEditing(false);
    };

    return (
      <>
        <article
          ref={sectionRef}
          tabIndex={0}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="relative group cursor-pointer hover:bg-blue-50/30 hover:outline-2 hover:outline-blue-300 hover:outline-dashed focus:bg-blue-50/50 focus:outline-2 focus:outline-blue-500 focus:outline-solid"
        >
          <SectionComponent id={id} renderChild={renderChild} />
        </article>
        {isEditing && (
          <SectionEditorPane
            ref={paneRef}
            sectionId={id}
            onClose={() => {
              setIsEditing(false);
              sectionRef.current?.blur();
            }}
          />
        )}
      </>
    );
  },
  compareWithIds
);

// Memoize to prevent unnecessary re-renders
// const MemoizedSectionComponent = memo(SectionComponent, (prev, next) => {
//   // Only re-render if the section model actually changed
//   return (
//     prev.model.id === next.model.id &&
//     prev.model.className === next.model.className &&
//     JSON.stringify(prev.model.columns) === JSON.stringify(next.model.columns)
//   );
// });

// const MemoizedEditableSectionComponent = memo(
//   EditableSectionComponent,
//   (prev, next) => {
//     return (
//       prev.model.id === next.model.id &&
//       prev.model.className === next.model.className &&
//       prev.model.backgroundColor === next.model.backgroundColor &&
//       JSON.stringify(prev.model.columns) === JSON.stringify(next.model.columns)
//     );
//   }
// );

export default SectionComponent;
export { EditableSectionComponent };

const getGridCols = (columnCount: number): string => {
  const gridColsMap: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return gridColsMap[columnCount] || `grid-cols-${columnCount}`;
};

interface Props {
  model: Section;
  renderChild: (child: BaseModel) => React.ReactNode;
}
