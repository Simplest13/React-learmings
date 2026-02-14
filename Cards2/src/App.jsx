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
            profilePic: "https://i.pinimg.com/1200x/08/08/45/0808451bc6ef6ff426bb39880f956551.jpg",
            followers: 61000,
            views: 38900,
            profileViews: 1900
        },
        {
            id: 2,
            name: "Chetaniya",
            profilePic: "https://i.pinimg.com/1200x/3a/63/e6/3a63e6e6de9a3b18239fbccc6ecd684a.jpg",
            followers: 15000,
            views: 39500,
            profileViews: 6800
        },
        {
            id: 3,
            name: "Dhruv",
            profilePic: "https://i.pinimg.com/1200x/84/30/cb/8430cb3e03c9b382a5fc869af245b686.jpg",
            followers: 65000,
            views: 34009,
            profileViews: 1600
        },
        {
            id: 4,
            name: "Kushal",
            profilePic: "https://i.pinimg.com/1200x/17/c0/d1/17c0d1bfcef18ad4a83d5b5b95f328df.jpg",
            followers: 55000,
            views: 25000,
            profileViews: 1200
        },
    ]

  return (
    <div className='container'>
      {user.map(function(item) {
        return <Card name={item.name} profilePic={item.profilePic} followers={item.followers} views={item.views} profileViews={item.profileViews} />
        })}
    </div>
  )
}

export default App