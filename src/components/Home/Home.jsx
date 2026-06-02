import React from "react";
import { Link, useLoaderData } from "react-router-dom";

const Home = () => {
  const data = useLoaderData();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Pokemon Explorer</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.results.map((pokemon, index) => (
          <Link
            key={pokemon.name}
            to={`/pokemon/${index + 1}`}
            className="bg-white rounded-xl shadow-md p-4 text-center hover:shadow-xl hover:scale-105 transition"
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
              alt={pokemon.name}
              className="mx-auto w-24 h-24"
            />

            <h2 className="capitalize font-semibold mt-3">{pokemon.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
