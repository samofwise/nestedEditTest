import { Fragment } from 'react';
import { renderComponent } from '../utils/modelRenderer';
import { useFormStore } from '../store/formStore';

const PageEditor = () => {
  const page = useFormStore((state) => state.page);

  if (!page.children) {
    return null;
  }

  return (
    <article>
      {page.children.map((child) => (
        <Fragment key={child.id}>{renderComponent(child.id, child.type)}</Fragment>
      ))}
    </article>
  );
};

export default PageEditor;
