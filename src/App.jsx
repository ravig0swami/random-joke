import { useState } from "react";

const App = () => {
  // Holds the currently displayed joke; null until one is fetched.
  const [joke, setJoke] = useState(null);

  // Fetches a random joke from the Official Joke API and stores it.
  const getJoke = async () => {
    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke",
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setJoke(data);
    } catch (error) {
      console.error("Could not fetch joke:", error);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-200 to-indigo-100 flex items-center justify-center flex-col gap-10 p-4">
      <div className="w-full max-w-xl sm:max-w-2xl md:max-w-3xl bg-amber-100 flex items-center text-lg sm:text-xl md:text-2xl font-bold rounded-2xl shadow-2xl flex-col p-6 sm:p-8 md:p-10 justify-center min-h-80 gap-4">
        {joke ? (
          <div className="flex flex-col gap-2 text-center font-normal">
            <p className="wrap-break-word">
              <span className="font-bold">Setup: </span>
              {joke.setup}
            </p>
            <p className="wrap-break-word">
              <span className="font-bold">Punchline: </span>
              {joke.punchline} 😂😁
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 text-xl text-center font-normal md:text-3xl sm:text-2xl">
            <p>Hey there 👋 How was your day?</p>
            <p>Wanna hear something funny? 😄</p>
          </div>
        )}
        <button
          onClick={getJoke}
          className="bg-[#334D65] text-white font-normal py-3 px-6 rounded-lg active:scale-90 cursor-pointer w-4/5 mt-4"
        >
          {joke ? "Another one" : "Tell me a joke"}
        </button>
      </div>
      <div className="text-base sm:text-lg md:text-2xl text-gray-600 text-center px-4">
        <p>
          Developed with ❤️ by <span className="italic">Ravi Goswami</span> For
          the <br /> source code visit{" "}
          <a
            href="https://github.com/ravig0swami/random-jokes"
            className="text-blue-500 cursor-pointer"
          >
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
};

export default App;
