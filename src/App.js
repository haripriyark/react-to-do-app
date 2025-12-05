import './App.css';
import styles from './Style.module.css';
import Card from './Components/Card';
function App() {
  return (
    <div className="App">
      <header><h1 className={`${styles.done} ${styles.roundBorder}`}>My To-Do App</h1></header>
      <Card />
    </div>
  );
}

export default App;
