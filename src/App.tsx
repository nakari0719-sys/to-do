import { useState } from "react";
import { LanguageSwitch } from "./components/LanguageSwitch";
import { TodoApp } from "./features/todos/TodoApp";
import { messages, type Language } from "./i18n/messages";

export const App = () => {
  const [language, setLanguage] = useState<Language>("ja");
  const text = messages[language];

  return (
    <main className="min-h-screen px-4 py-8 sm:py-14">
      <section className="mx-auto max-w-2xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold tracking-[0.24em] text-indigo-600">
              REACT LEARNING PROJECT
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              {text.title}
            </h1>
            <p className="mt-3 text-slate-600">{text.subtitle}</p>
          </div>
          <div className="self-end sm:self-auto">
            <LanguageSwitch language={language} onChange={setLanguage} />
          </div>
        </header>
        <TodoApp text={text} />
      </section>
    </main>
  );
};
