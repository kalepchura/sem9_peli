import axios from 'axios'
import ClientMovieSearch from './ClientMovieSearch'

interface Movie {
  imdbID: string
  Title: string
  Poster: string
  Year: string
}

async function getMovies() {
  const response = await axios.get(
    'https://www.omdbapi.com/?apikey=f1def80d&s=marvel'
  )

  return response.data.Search as Movie[]
}

export default async function MoviesPage() {
  const movies = await getMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-white text-center mb-8">
          🎬 Galería de Películas
        </h1>

        <div className="mb-10">
          <h2 className="text-3xl text-yellow-400 font-bold mb-4">
            ⭐ Películas Populares - SSR
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="bg-white rounded-xl overflow-hidden shadow-xl"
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
        </div>

        <ClientMovieSearch />
      </div>
    </div>
  )
}