import logo from './logo.svg';
import './App.scss';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="React-Logo" />
        <p>
          Bearbeiten Sie <code>src/App.js</code> und speichern Sie die Datei, um die Seite neu zu laden.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          React lernen
        </a>
      </header>
    </div>
  );
}

export default App;
