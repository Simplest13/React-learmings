import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobs = [
  {
    id: 1,
    brandlogo: "https://i.pinimg.com/1200x/45/20/dd/4520ddfc56208707045c56232e946f7f.jpg",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandlogo: "https://i.pinimg.com/1200x/5a/62/70/5a62706bc5603694b1bd08acc40d3096.jpg",
    company: "Amazon",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 3,
    brandlogo: "https://i.pinimg.com/1200x/58/fd/f0/58fdf06da3a593973f8d5c2baaafbb93.jpg",
    company: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandlogo: "https://i.pinimg.com/1200x/12/d0/45/12d04587f205ba8accecb35de93f790b.jpg",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$180/hr",
    location: "Los Angeles, USA"
  },
  {
    id: 5,
    brandlogo: "https://i.pinimg.com/1200x/33/70/40/337040c1d1056182e51b9ad2053b5ec3.jpg",
    company: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$140/hr",
    location: "Cupertino, USA"
  },
  {
    id: 6,
    brandlogo: "https://i.pinimg.com/736x/91/92/1c/91921cec4f8a8cbe3d09e596e0659d81.jpg",
    company: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer (Azure)",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Seattle, USA"
  },
  {
    id: 7,
    brandlogo: "https://i.pinimg.com/1200x/55/4f/68/554f682b3b9f1281542e7951283f2829.jpg",
    company: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$200/hr",
    location: "Austin, USA"
  },
  {
    id: 8,
    brandlogo: "https://i.pinimg.com/1200x/4d/3c/df/4d3cdf398e946991aa7a3c5c4960f06c.jpg",
    company: "Adobe",
    datePosted: "3 weeks ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$100/hr",
    location: "Noida, India"
  },
  {
    id: 9,
    brandlogo: "https://i.pinimg.com/1200x/13/6c/c6/136cc6856f5666bbe48a32197c19b098.jpg",
    company: "Tesla",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$170/hr",
    location: "Texas, USA"
  },
  {
    id: 10,
    brandlogo: "https://i.pinimg.com/736x/2c/ea/3e/2cea3e7494f8f6f763216b708c21f4f2.jpg",
    company: "Uber",
    datePosted: "12 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$130/hr",
    location: "Delhi, India"
  }
];

  return (
    <div className='parent'>
      {jobs.map((elem) => {
        return <Card company={elem.company} logo={elem.brandlogo} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
      })}
      {/* <Card/> */}
   
    </div>
  )
}

export default App  