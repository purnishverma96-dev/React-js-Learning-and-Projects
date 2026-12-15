import { useState } from "react";
import "./App.css";
const faqs = [
  {
    id: 1,
    title: "What is the difference between State and Props in React?",
    description:
      "Props are used to pass data from a parent component to a child component and are read-only. State is a component's internal data that can change over time based on user interactions.",
  },
  {
    id: 2,
    title: "When should you use the Lifting State Up pattern?",
    description:
      "When two or more sibling components need to share the same data or control each other, you move the state up to their closest common parent component.",
  },
  {
    id: 3,
    title: "Why is the 'key' prop required when rendering lists in JSX?",
    description:
      "The key prop helps React uniquely identify each item in a list so the Virtual DOM can efficiently track which items were added, updated, or removed.",
  },
  {
    id: 4,
    title: "What are Controlled vs. Uncontrolled components?",
    description:
      "In controlled components, form input data is handled by React state. In uncontrolled components, form data is managed directly by the DOM using refs.",
  },
  {
    id: 5,
    title: "What is Derived State and why is it preferred?",
    description:
      "Derived state is a value calculated directly from existing state or props (such as const isOpen = num === curOpen) instead of creating a redundant useState hook.",
  },
];
function App() {
  return (
    <div className="container">
      <FaqList />
    </div>
  );
}
function FaqList() {
  const faqItems = faqs;

  return (
    <ul className="faq-container">
      {faqItems.map((faq) => {
        return <FaqCard faq={faq} key={faq.id} />;
      })}
    </ul>
  );
}
function FaqCard({ faq }) {
  const [isOpen, setIsOpen] = useState(false);
  function handleToggle() {
    setIsOpen((isOpen) => !isOpen);
  }
  return (
    <>
      <li
        className={`faqs-points ${isOpen ? "top-color" : ""}`}
        onClick={handleToggle}
      >
        <p className="faq-question-num">
          {faq.id <= 9 ? `0${faq.id}` : faq.id}
        </p>
        <p className="faq-tital">{faq.title}</p>
        <span className="faq-plus">{isOpen ? "-" : "+"}</span>
        {/* decription */}
        {/* <p>{faq.description}</p> */}
      </li>
      {isOpen && (
        <li className="faq-description">
          <p>{faq.description}</p>
        </li>
      )}
    </>
  );
}

export default App;
