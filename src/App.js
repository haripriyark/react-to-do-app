import './App.css';
import styles from './Style.module.css';

function App() {
  return (
    <div className="App">
      <header><h1 className={`${styles.done} ${styles.roundBorder}`}>My To-Do App</h1></header>
    </div>
  );
}

export default App;
