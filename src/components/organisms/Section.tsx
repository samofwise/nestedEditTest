import { Section } from '../../models/Section';
import { BaseModel } from '../../models/BaseModel';
import { Fragment } from 'react';
import clsx from 'clsx';

const SectionComponent = ({ model, renderChild }: Props) => {
  console.log('SectionComponent rendering model', model);
  return (
    <article className={clsx(model.className)}>
      {model.columns.map((column, columnIndex) => (
        <section key={columnIndex}>
          {column.map((child, index) => {
            console.log('SectionComponent rendering child', child);
            return (
              <Fragment key={child.id || index}>{renderChild(child)}</Fragment>
            );
          })}
        </section>
      ))}
    </article>
  );
};

export default SectionComponent;

interface Props {
  model: Section;
  renderChild: (child: BaseModel) => React.ReactNode;
}
