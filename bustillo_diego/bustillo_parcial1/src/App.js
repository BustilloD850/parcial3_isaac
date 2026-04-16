import profile from './Bdiego.jpg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={profile} className="App-logo" alt="logo" />
        <p>
          Bustillo Aguirre Diego Alberto UTD
        </p>
        <a
          className="App-link"
          href="https://www.utd.edu.mx"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINK UTD
        </a>
      </header>
    </div>
  );
}

export default App;