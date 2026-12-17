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
        const errorData = await response.json();

        throw new Error(
          errorData.error || "Erro ao cadastrar link."
        );
      }

      const data = await response.json();

      setLinks((prevLinks) => [...prevLinks, data]);

      setTitle("");
      setUrl("");

      console.log("Link cadastrado!");

    } catch (error) {
      console.error("Erro no cadastro:", error.message);
    }
  }


  const lastLink = links[links.length - 1];

  return (
    <>
      <header className="hero">
        <nav className="nav">
          <div className="logo">
            <span>MINI</span>
            <span>LINK</span>
          </div>
          <div className="nav-links">
            <a className="pill" href="#como">Como funciona</a>
            <a className="pill" href="#links">Meus links</a>
          </div>
          <a className="pill" href="#novo">Adicionar link</a>
        </nav>

        <div className="title-wrap">
          <span className="hash" aria-hidden="true">#</span>
          <h1>Mini<br />Link<br />Manager</h1>

          <svg className="arrow arrow-top" viewBox="0 0 120 100" aria-hidden="true">
            <path d="M8 45C25 5 95 0 88 35S45 60 70 85M48 82l24 5 6-24" />
          </svg>
          <svg className="arrow arrow-bottom" viewBox="0 0 120 100" aria-hidden="true">
            <path d="M8 85C20 20 65 25 55 55s10 35 52-30M82 26l27-3 1 28" />
          </svg>

          <div className="glass glass-a">
            <span className="avatar">{links.length}</span>
            <b>salvos</b>
            <small>na sua lista</small>
          </div>
          <div className="glass glass-b">
            <span className="avatar">{lastLink ? lastLink.title.charAt(0).toUpperCase() : "+"}</span>
            <b>{lastLink ? lastLink.title : "seu link"}</b>
            <small>{lastLink ? "último adicionado" : "comece agora"}</small>
          </div>
        </div>

        <a className="badge" href="#novo" aria-label="Adicionar um link">
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="ring" d="M50 12a38 38 0 1 1 -0.1 0" />
            </defs>
            <text className="badge-ring">
              <textPath href="#ring" textLength="236">
                Comece agora • Comece agora •
              </textPath>
            </text>
            <path className="badge-arrow" d="M32 62C40 30 56 40 50 52s6 14 20-10M58 42l13-2v13" />
          </svg>
        </a>
      </header>

      <main className="sheet">
        <div className="inner">
          <section className="steps" id="como">
            <article className="card">
              <h2>Dê um<br />título</h2>
              <p>um nome fácil de lembrar</p>
              <span className="chip">Meu portfólio</span>
            </article>
            <article className="card">
              <h2>Cole o<br />endereço</h2>
              <p>começando com http ou https</p>
              <span className="chip chip-blue">https://</span>
            </article>
            <article className="card">
              <h2>Guarde seu<br />link</h2>
              <p>ele aparece na sua lista</p>
              <span className="chip">Total: {links.length}</span>
            </article>
          </section>

          <form id="novo" onSubmit={handleSubmit}>
            <input
              type="text"
              aria-label="Título do link"
              placeholder="Título do link"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
            <input
              type="url"
              aria-label="Endereço do link"
              placeholder="https://exemplo.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              required
            />
            <button type="submit">Adicionar link</button>
          </form>

          <h2 className="section-title" id="links">Meus links</h2>

          {links.length === 0 ? (
            <p>Nenhum link cadastrado ainda. Adicione o primeiro acima.</p>
          ) : (
            <div className="links-list">
              {links.map((link, index) => (
                <article className="card" key={`${link.url}-${index}`}>
                  <h3>{link.title}</h3>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.url}
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default App;