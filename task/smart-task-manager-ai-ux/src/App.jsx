import { useId } from 'react';
import './App.css';
import TaskManager from './component/TaskManager.jsx';
import Header from './component/Header.jsx';

function App() {
  const containerId = useId();

  return (
    <div className="app-container" id={containerId}>
      <Header />
      <main className="main-content">
        <TaskManager />
      </main>
    </div>
  );
}

export default App;