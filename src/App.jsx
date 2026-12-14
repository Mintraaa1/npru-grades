import "./App.css";
import GradeHeader from "./components/GradeHeader.jsx";
import CourseList from "./components/CourseList.jsx";

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:px-6 lg:px-8">
      <GradeHeader />
      <CourseList />
    </main>
  );
}

export default App;
