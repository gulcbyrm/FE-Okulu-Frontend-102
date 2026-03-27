import { useFavorites } from "../hooks/useFavorites";
import { MovieCard } from "../../movie-search/components/MovieCard";

export function FavoritesPage({ onClick }) {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <div>
      {favorites.length === 0 ? (
        <p>Favori film yok</p>
      ) : (
        favorites.map((movie, index) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            index={index}
            onClick={onClick}
            isFavorite={isFavorite(movie.imdbID)}
            onToggleFavorite={toggleFavorite}
          />
        ))
      )}
    </div>
  );
}
