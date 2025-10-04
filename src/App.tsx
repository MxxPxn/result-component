import React from 'react';
import data from '../data.json';
import './App.css';

  interface DataItem{
    category: string;
    score: number;
    icon: string;
    color: string;
    fontColor: string;
  }
  type DataType = DataItem[];

const App = () => {

  const typedData = data as DataType;

  return ( 
    <div className='component__wrapper'>
      <div className='result-content'>
        <div className='result-header'>
          <h1>Your Result</h1>
        </div>
        <div className='score-container'>
          <span className='score'>76</span>of 100
        </div>
        <span className='great'>Great</span>
        <p>You scored higher than 65% of the people who have taken these tests.</p>
      </div>

      <div className='summary-content'>
        <h2 className='title'>Summary</h2>
        <div className='summary-item-wrapper'>
        {typedData.map((item,index)=>(
        <div
        key={index}
        className='summary-item'
        style={{backgroundColor:item.color}}
        >
          <div className='item-details'>
            <img src={item.icon} alt={item.category} />
            <span style={{ color: item.fontColor}}>{item.category}</span>
          </div>
          <div className='item-score'>
            <span className='summary-score'>{item.score}</span> / 100
          </div>
          
        </div> 
          
        )) 
        }
        </div>

        <button className='continue-button'>Continue</button>
      </div>
    </div>
   );
}
 
export default App;