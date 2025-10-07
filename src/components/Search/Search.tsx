import { ChangeEvent, FC, FormEvent, useState } from "react";
import styles from "./Search.module.css";

interface SearchProps {
  onSearch: (city: string) => void;
}

const SearchCity: FC<SearchProps> = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className={styles["Search"]}>
      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={handleChange}
      />

      <button type="submit">FIND</button>
    </form>
  );
};

export default SearchCity;
