import './App.css';
import Header from './sir_up/Header';
import Course from './sir_up/Course';
import MainBody from './sir_up/MainBody';
import Footer from './sir_up/Footer';

function App() {
  return (
    <div className="App">
       <Header/>
       <Course/> 
       <MainBody/>
       <Footer/>
    </div>
  );
}

export default App;
