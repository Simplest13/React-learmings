import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const user = [
    {
      img:'https://i.pinimg.com/1200x/0a/3f/31/0a3f31f8fcc5b754e7ca855673697650.jpg',
      intro:'',
      tag:'Satisfied',
    },
    {
      img:'https://i.pinimg.com/736x/70/a1/f7/70a1f7360e9235c5f73b5cda3a2ba71a.jpg',
      intro:'',
      tag:'Underserved',
    },
    { img:'https://i.pinimg.com/1200x/99/c8/74/99c87479ad3d2a919f9e693bcd616df9.jpg',
      intro:'',
      tag:'Underbanked',
    },
    { img:'https://i.pinimg.com/736x/3b/55/9f/3b559f613f431cb2680ada916e029a78.jpg',
      intro:'',
      tag:'Underranked',
    }
  ]

  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App