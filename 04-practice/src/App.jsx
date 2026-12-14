import React from 'react'
import Card from './components/Card'

const App = () => {

  
const users = [
  {
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    name: "James Wilson",
    followers: 12500,
    posts: 145,
    description: "Digital creator sharing lifestyle, travel, and everyday moments."
  },
  {
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    name: "Sophia Miller",
    followers: 28300,
    posts: 210,
    description: "Fashion enthusiast exploring modern styles and beauty trends."
  },
  {
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    name: "Oliver Brown",
    followers: 8700,
    posts: 98,
    description: "Tech lover sharing gadgets, coding tips, and innovations."
  },
  {
    image: "https://randomuser.me/api/portraits/women/4.jpg",
    name: "Emma Davis",
    followers: 45600,
    posts: 320,
    description: "Photographer capturing beautiful places and memorable moments."
  },
  {
    image: "https://randomuser.me/api/portraits/men/5.jpg",
    name: "Noah Taylor",
    followers: 19200,
    posts: 176,
    description: "Fitness enthusiast sharing workouts and healthy lifestyle tips."
  },
  {
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Ava Anderson",
    followers: 63200,
    posts: 405,
    description: "Food blogger discovering recipes and delicious destinations."
  },
  {
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Ethan Thomas",
    followers: 11400,
    posts: 87,
    description: "Traveler exploring new destinations and hidden adventures."
  },
  {
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Isabella Moore",
    followers: 35700,
    posts: 267,
    description: "Artist sharing creative projects, illustrations, and inspiration."
  },
  {
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Lucas Martin",
    followers: 22100,
    posts: 193,
    description: "Music enthusiast sharing playlists, reviews, and discoveries."
  },
  {
    image: "https://randomuser.me/api/portraits/women/10.jpg",
    name: "Mia Jackson",
    followers: 51800,
    posts: 348,
    description: "Lifestyle creator sharing daily inspiration and personal experiences."
  }
];


  return (
    <div className='parent'>
      {users.map(function (elem, index){

        return <div key={index}>
          <Card img={elem.image} name={elem.name} foll={elem.followers} posts={elem.posts} desc={elem.description} />
        </div>

      })}
    </div>
  )
}

export default App