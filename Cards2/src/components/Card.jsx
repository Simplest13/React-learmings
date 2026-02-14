import React from 'react'
import {UserRoundPlus} from 'lucide-react'
import { UsersRound } from 'lucide-react';
import { Eye } from 'lucide-react';
import { CirclePlay } from 'lucide-react';

const Card = (props) => {
  return (
    <>
        <div className="card">
            <div className="top">
                <div className="logo">
                    <img src={props.profilePic} alt="" />
                </div>
                <div className="des">
                    <h1>{props.name}</h1>
                    <div className="stats">
                        <div className="stat">
                            <span><UsersRound /></span>
                            <div>
                                <p>Followers</p>
                                <h3>{props.followers}</h3>
                            </div>
                        </div>

                    <div className="stat">
                        <span><Eye /></span>
                        <div>
                            <p>Views</p>
                            <h3>{props.views}</h3>
                        </div>
                    </div>

                    <div className="stat">
                        <span><CirclePlay /></span>
                        <div>
                            <p>ProfileViews</p>
                            <h3>{props.profileViews}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>

          <div className="divider"></div>

            <div className="bottom">
                <button className='btn'>View Profile</button>
                <button className='btn'><UserRoundPlus /></button>
            </div>
        </div>
    </>
  )
}

export default Card