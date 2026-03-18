import React from 'react';
import logo from './logo.svg';
import './App.css';

{ /* 
    작성자 : hwan
    작성일 : 2030.14.15
    내용 : 나중에 다시 보기 위한 설명입니다.
  */}

function App() {
  let name = "리액트";
  
  return (
    <div className="container">
        <h1 className='test'>안녕하세요, 
        {
          name === '리액트' ? ('yes'):('no')
        }</h1>
      <p >반갑습니다.</p>
      
    </div>
  );

  
}



export default App;
