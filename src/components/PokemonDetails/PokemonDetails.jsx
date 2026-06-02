import { useLoaderData, useParams } from "react-router-dom";

function PokemonDetails() {
  const pokemon = useLoaderData();
  const { id } = useParams();

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-xl rounded-xl p-8 w-96 text-center">
        <h1 className="text-3xl font-bold capitalize mb-4">{pokemon.name}</h1>

        <p className="text-gray-500 mb-4">Pokemon ID: {id}</p>

        <img
          className="mx-auto w-40"
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
        />

        <div className="mt-6 space-y-2">
          <p>
            <span className="font-semibold">Height:</span> {pokemon.height}
          </p>

          <p>
            <span className="font-semibold">Weight:</span> {pokemon.weight}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetails;
