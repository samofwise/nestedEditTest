import { signupForm } from '../data';
import SignupFormEditor from './SignupFormEditor';

function App() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <h1 className="text-2xl font-bold mb-4">Nested Editing Tester</h1>
      <SignupFormEditor signupForm={signupForm} />
    </section>
  );
}

export default App;
