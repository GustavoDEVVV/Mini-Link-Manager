
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [links, setLinks] = useState([]);

  useEffect(() => {
    async function fetchLinks() {
      try {
        const response = await fetch(
          "http://127.0.0.1:5000/api/links"
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar links");
        }

        const data = await response.json();
        setLinks(data);

      } catch (error) {
        console.error("Erro ao buscar links:", error);
      }
    }

    fetchLinks();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const newLink = {
      title,
      url
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/links",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newLink)
        }
      );

      if (!response.ok) {
        throw new Error("Não foi possível cadastrar o link.");
      }

      const data = await response.json();

      setLinks((prevLinks) => [...prevLinks, data]);

      setTitle("");
      setUrl("");

    } catch (error) {
      console.error("Erro ao cadastrar:", error);
    }
  }

  return (
    <main className="container">
      <h1>Mini Link Manager</h1>
      <p>Organize seus links em um só lugar.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título do link"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <input
          type="url"
          placeholder="https://exemplo.com"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          required
        />

        <button type="submit">
          Adicionar link
        </button>
      </form>

      <section className="links-section">
        <h2>Meus links</h2>

        {links.length === 0 ? (
          <p>Nenhum link cadastrado ainda.</p>
        ) : (
          <div className="links-list">
            {links.map((link, index) => (
              <article
                className="link-card"
                key={`${link.url}-${index}`}
              >
                <div>
                  <h3>{link.title}</h3>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.url}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
