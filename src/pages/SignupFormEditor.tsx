import { Fragment } from 'react/jsx-runtime';
import { SignupForm } from '../models/SignupForm';
import { renderComponent } from '../utils/modelRenderer';

const SignupFormEditor = ({ signupForm }: Props) => {
  const currentPage = signupForm.pages[0];
  return (
    <article>
      <h1>{currentPage.name}</h1>
      {currentPage.children.map((child) => (
        <Fragment key={child.id}>{renderComponent(child)}</Fragment>
      ))}
    </article>
  );
};

export default SignupFormEditor;

interface Props {
  signupForm: SignupForm;
}
