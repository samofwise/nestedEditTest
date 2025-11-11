import { useEffect } from 'react';
import { SignupForm } from '../models/SignupForm';
import { useFormStore } from '../store/formStore';
import PageEditor from './PageEditor';

const SignupFormEditor = ({ signupForm }: Props) => {
  const setPage = useFormStore((state) => state.setPage);
  const currentPageId = useFormStore((state) => state.page.id);

  useEffect(() => {
    setPage(signupForm.pages[0]);
  }, [signupForm.pages, setPage]);

  const save = () => {
    const currentPage = useFormStore.getState().page;
    console.log('Saving form - Current page with edits:', currentPage);
  };

  return (
    <>
      <section className="flex gap-0 border-b border-gray-300">
        {signupForm.pages.map((page) => {
          const isActive = page.id === currentPageId;
          return (
            <button
              key={page.id}
              onClick={() => setPage(page)}
              className={`
                px-6 py-3 font-medium text-sm transition-colors
                border-b-2 -mb-px
                ${
                  isActive
                    ? 'border-blue-600 text-blue-600 bg-white'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300 bg-gray-50'
                }
              `}
            >
              {page.name}
            </button>
          );
        })}
        <button
          onClick={save}
          className="ml-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Save
        </button>
      </section>
      <PageEditor />
    </>
  );
};

export default SignupFormEditor;

interface Props {
  signupForm: SignupForm;
}
