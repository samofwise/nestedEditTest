import clsx from 'clsx';
import { Form } from '../../models/contentModels/Form';
import { useFormStore, selectElementById } from '../../store/formStore';
import { compareWithIds } from '../../utils/memoUtils';
import { memo } from 'react';

const FormComponent = memo(({ id }: { id: string }) => {
  const model = useFormStore(selectElementById<Form>(id));
  if (!model) return null;

  return (
    <form
      className={clsx(
        'flex flex-col gap-4 bg-white shadow-md rounded-lg p-6 max-w-md w-full',
        model.className
      )}
    >
      <div className="flex flex-col gap-1">
        <label
          htmlFor="name"
          className="text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <input
          id="name"
          type="text"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 transition"
          placeholder="Your name"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="text-sm font-medium text-gray-700 mb-1"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 transition"
          placeholder="you@email.com"
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md transition"
      >
        Submit
      </button>
    </form>
  );
}, compareWithIds);

export default FormComponent;

interface Props {
  model: Form;
}
