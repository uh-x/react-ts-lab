function App() {
  const name: string = "Umar";
  const a = 5;
  const b = 10;
  const handleClick = () => {
    alert('Hello Umar');};

  return (
    <div>
      <h1 style={{ color: 'blue' }}>Hello {name}</h1>
      <h2>{a + b}</h2>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default App;