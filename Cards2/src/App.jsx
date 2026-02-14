import React from 'react'
import Card from './components/Card'

const App = () => {

    const user = [
        {
            id: 1,
            name: "Shivam",
            profilePic: "https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg",
            followers: 45000,
            views: 23900,
            profileViews: 1000
        },
        {
            id: 2,
            name: "Prithvi",
            profilePic: "https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg",
            followers: 61000,
            views: 38900,
            profileViews: 1900
        },
        {
            id: 2,
            name: "Chetaniya",
            profilePic: "https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg",
            followers: 15000,
            views: 39500,
            profileViews: 6800
        },
        {
            id: 3,
            name: "Dhruv",
            profilePic: "https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg",
            followers: 65000,
            views: 34009,
            profileViews: 1600
        },
        {
            id: 4,
            name: "Kushal",
            profilePic: "https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg",
            followers: 55000,
            views: 25000,
            profileViews: 1200
        },
    ]

  return (
    <div className='container'>
      {user.map(function(item) {
        return <Card item./>
        })}
    </div>
  )
}

export default App