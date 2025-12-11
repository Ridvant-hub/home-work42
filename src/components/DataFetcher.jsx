import { useEffect, useState } from "react";
import axios from "axios";

function DataFetcher() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Приклад запиту до API (можна змінити на будь-який інший API)
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users/1"
        );

        setData(response.data);
      } catch (err) {
        setError(err.message || "Сталася помилка запиту");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <h2>Дані користувача</h2>

      {isLoading && (
        <div className="loading">
          <p>Завантаження даних...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>Помилка: {error}</p>
        </div>
      )}

      {!isLoading && !error && data && (
        <article className="data-display">
          <h3>{data.name}</h3>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Телефон:</strong> {data.phone}</p>
          <p><strong>Веб-сайт:</strong> {data.website}</p>
          <p><strong>Компанія:</strong> {data.company?.name}</p>
          <p><strong>Адреса:</strong> {data.address?.street}, {data.address?.city}</p>
        </article>
      )}
    </section>
  );
}

export default DataFetcher;

