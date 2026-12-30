import React from 'react'
import { Bookmark } from 'lucide-react'

function Card(props) {
  return (
    <div className="card">

      <div className="top">
        <img src={props.logo} alt="Amazon" />

        <button>
          Save <Bookmark size={14} />
        </button>
      </div>

      <div className="center">

        <h3>{props.company}<span>{props.date}</span></h3>

        <h2>{props.role}</h2>

        <div className="tag">
          <h4>{props.type}</h4>
          <h4>{props.level}</h4>
        </div>

      </div>

      <div className="bottom">

        <div>
          <h3>{props.salary}</h3>
          <p>{props.location}</p>
        </div>

        <button>Apply now</button>

      </div>

    </div>
  )
}

export default Card