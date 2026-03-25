import React, { useState } from 'react'
import './App.css'

const moviesData = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: ["Sci-Fi", "Action", "Thriller"],
    director: "Christopher Nolan",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=1200&fit=crop"
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?w=800&h=1200&fit=crop"
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    director: "Christopher Nolan",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=1200&fit=crop"
  },
  {
    id: 4,
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: ["Crime", "Drama"],
    director: "Quentin Tarantino",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=1200&fit=crop"
  },
  {
    id: 5,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
    director: "Lana Wachowski, Lilly Wachowski",
    description: "A computer hacker learns about the true nature of reality and his role in the war against its controllers.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=1200&fit=crop"
  },
  {
    id: 6,
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    genre: ["Drama"],
    director: "David Fincher",
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much more.",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?w=800&h=1200&fit=crop"
  },
  {
    id: 7,
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    genre: ["Drama", "Romance"],
    director: "Robert Zemeckis",
    description: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    image: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=800&h=1200&fit=crop"
  },
  {
    id: 8,
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: ["Drama"],
    director: "Frank Darabont",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop"
  }
]

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.director.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🎬</span>
            <span className="logo-text">CineVault</span>
          </div>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {!selectedMovie && (
        <section className="hero">
          <div className="hero-content">
            <h1>Discover Amazing Movies</h1>
            <p>Your ultimate destination for cinematic excellence</p>
          </div>
        </section>
      )}

      {/* Movie Grid */}
      <main className="main-content">
        {selectedMovie ? (
          <div className="movie-detail">
            <button 
              className="back-button"
              onClick={() => setSelectedMovie(null)}
            >
              ← Back to Movies
            </button>
            <div className="detail-content">
              <div className="detail-image">
                <img src={selectedMovie.image} alt={selectedMovie.title} />
              </div>
              <div className="detail-info">
                <h1>{selectedMovie.title}</h1>
                <div className="meta">
                  <span className="year">{selectedMovie.year}</span>
                  <span className="rating">⭐ {selectedMovie.rating}</span>
                </div>
                <div className="genres">
                  {selectedMovie.genre.map((g, i) => (
                    <span key={i} className="genre-tag">{g}</span>
                  ))}
                </div>
                <p className="director"><strong>Director:</strong> {selectedMovie.director}</p>
                <p className="description">{selectedMovie.description}</p>
                <button className="watch-button">Watch Now</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="movies-grid">
            {filteredMovies.map(movie => (
              <div 
                key={movie.id} 
                className="movie-card"
                onClick={() => setSelectedMovie(movie)}
              >
                <div className="card-image">
                  <img src={movie.image} alt={movie.title} />
                  <div className="card-overlay">
                    <span className="card-rating">⭐ {movie.rating}</span>
                  </div>
                </div>
                <div className="card-info">
                  <h3>{movie.title}</h3>
                  <p className="card-year">{movie.year}</p>
                  <p className="card-genre">{movie.genre.slice(0, 2).join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 CineVault. Made with ❤️ for movie lovers.</p>
      </footer>
    </div>
  )
}

export default App
