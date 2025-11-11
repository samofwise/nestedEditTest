import { Fragment } from 'react';
import clsx from 'clsx';
import { Section } from '../../models/Section';
import { BaseModel } from '../../models/BaseModel';

const FourColumnComponent = ({ model, renderChild }: Props) => {
  return (
    <section
      className={clsx(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
        model.className
      )}
    >
      {model.columns.map((column, columnIndex) => (
        <div key={columnIndex}>
          {column.map((child, index) => (
            <Fragment key={child.id || index}>
              {renderChild ? renderChild(child as BaseModel) : null}
            </Fragment>
          ))}
        </div>
      ))}
    </section>
  );
};

export default FourColumnComponent;

interface Props {
  model: Section;
  renderChild?: (child: BaseModel) => React.ReactNode;
}
