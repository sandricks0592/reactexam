import React from 'react';
import logo from './logo.svg';
import './App.css';
import TodoList from './Todolist';
import MapTest from './MapTest';
import Clock from './Timer';
import MyWeather from './MyWeather';


{ /* 
    작성자 : hwan
    작성일 : 2030.14.15
    내용 : 나중에 다시 보기 위한 설명입니다.
  */}

function App() {
  let name = "리액트";
  
  return (
    <div className='container'>
        <TodoList></TodoList>
        {/* <Clock></Clock> */}
        <MyWeather weather='맑음'>일기예보</MyWeather>
    </div>
  );

  
}



export default App;
