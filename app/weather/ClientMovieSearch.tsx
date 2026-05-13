'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

export default function ClientMovieSearch() {
  const [search, setSearch] = useState('batman')
  const [movies, setMovies] = useState<any[]>([])
  const [selectedMovie, setSelectedMovie] = useState<any>(null)

  useEffect(() => {
    const fetchMovies = async () => {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=f1def80d&s=${search}`
      )

      setMovies(response.data.Search || [])
    }

    fetchMovies()
  }, [search])

  const getMovieDetails = async (id: string) => {
    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=f1def80d&i=${id}`
    )

    setSelectedMovie(response.data)
  }

  return (
    <div>
      <h2 className="text-3xl text-cyan-400 font-bold mb-4">
        🔎 Búsqueda en Tiempo Real - CSR
      </h2>

      <input
        type="text"
        placeholder="Buscar película..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-xl mb-6 text-black"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-white rounded-xl overflow-hidden shadow-xl cursor-pointer hover:scale-105 transition"
            onClick={() => getMovieDetails(movie.imdbID)}
          >
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-80 object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-gray-800">
                {movie.Title}
              </h3>

              <p className="text-gray-600">
                {movie.Year}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl p-6 relative">

            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-2 right-4 text-3xl"
            >
              ×
            </button>

            <div className="grid md:grid-cols-2 gap-6">
              <img
                src={selectedMovie.Poster}
                alt={selectedMovie.Title}
                className="w-full rounded-xl"
              />

              <div>
                <h2 className="text-3xl font-bold text-black mb-4">
                  {selectedMovie.Title}
                </h2>

                <p className="text-black mb-2">
                  Año: {selectedMovie.Year}
                </p>

                <p className="text-black mb-2">
                  Género: {selectedMovie.Genre}
                </p>

                <p className="text-black mb-2">
                  IMDB: {selectedMovie.imdbRating}
                </p>

                <p className="text-gray-700 mt-4">
                  {selectedMovie.Plot}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}