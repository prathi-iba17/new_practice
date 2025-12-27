function Home({ setPage }) {
  const programs = [
    { name: "Simple Text + useEffect", key: "text" },
    { name: "Counter", key: "counter" },
    { name: "Live Input", key: "input" },
    { name: "Login Form", key: "login" },
    { name: "Light / Dark Mode", key: "toggle" },
    { name: "Timer", key: "timer" },
    { name: "Fetch Users API", key: "fetch" },
  ];

  return (
    <>
      <h1 className="title">React Practice</h1>
      <div className="grid">
        {programs.map((p) => (
          <div
            key={p.key}
            className="card"
            onClick={() => setPage(p.key)}
          >
            {p.name}
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
