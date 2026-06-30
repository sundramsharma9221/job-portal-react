 import React from 'react'

const Card = (props) => {
  console.log(props.compny);
  return (
    <div>
      <div className="card">
        <div>
          <div className="top">
            <img src={props.logo} alt="Amazon" />
            <button>save</button>
          </div>
          <div className="centre">
            <h3>{props.compny} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>
            <div className='tag'>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>{props.loca}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
