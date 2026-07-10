import React from 'react'
import {trainerData} from "../data/Data.js"
import "./styles/Trainers.css"
const Trainers = () => {
  return (
    <section className="trainers reveal" id="trainers">
      <h2 className="section-title"> Meet Our Trainers</h2>
      <div className='trainers-grid'>
        {
          trainerData.map((trainer)=>(
            <div className='trainers-card' key={trainer.id}>
              <img src={trainer.img} alt="" />
              <h3>{trainer.name}</h3>
              <p>{trainer.role}</p>
            </div>
          ))
        }
      </div>

    </section>
  )
}

export default Trainers