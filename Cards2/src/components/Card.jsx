import React from 'react'
import {UserRoundPlus} from 'lucide-react'
import { UsersRound } from 'lucide-react';
import { Eye } from 'lucide-react';
import { CirclePlay } from 'lucide-react';

const Card = () => {
  return (
    <>
        <div className="card">
            <div className="top">
                <div className="logo">
                    <img src="https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg" alt="" />
                </div>
                <div className="des">
                    <h1>Shivam</h1>
                    <div className="stats">
                        <div className="stat">
                            <span><UsersRound /></span>
                            <div>
                                <p>Followers</p>
                                <h3>45000</h3>
                            </div>
                        </div>

                    <div className="stat">
                        <span><Eye /></span>
                        <div>
                            <p>Views</p>
                            <h3>23900</h3>
                        </div>
                    </div>

                    <div className="stat">
                        <span><CirclePlay /></span>
                        <div>
                            <p>ProfileViews</p>
                            <h3>1000</h3>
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