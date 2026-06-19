import './SearchBar.css';

interface SearchBarProps {
  logo: string;
}

/**
 * Отображает поисковую строку с логотипом
 */
function SearchBar({ logo }: SearchBarProps) {
  return (
    <div className="search-bar">
      <img className="search-bar__logo" src={logo} alt="Logo" />
      <div className="search-bar__input-wrapper">
        <input className="search-bar__input" type="text" placeholder="Найдётся всё" />
        <button className="search-bar__button">Найти</button>
      </div>
    </div>
  );
}

export default SearchBar;