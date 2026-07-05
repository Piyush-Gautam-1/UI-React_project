import React from 'react'
import Top from './components/Top'
import Center from './components/Center'

const App = () => {
  const user = [
    {
      img : 'https://i.pinimg.com/736x/4e/ae/15/4eae151a0ff83952a46f1ac1d2c8ea2d.jpg',
     intro : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem odit harum id voluptas sapiente repellendus.',
     tag : 'Undeserved'
    },
    {
      img : 'https://i.pinimg.com/736x/bb/f4/ee/bbf4eeedddd4b39d3b9418c878ece647.jpg',
     intro : 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam libero facere iure earum repellat?',
     tag : 'Unsatisfied'},
    {
      img : 'https://i.pinimg.com/736x/42/54/0e/42540e6878e714a67411afcd9595d91e.jpg',
     intro : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus deleniti blanditiis quia, dolor repellat ad.',
     tag : 'Satisfied'
    },
    {
      img : 'https://i.pinimg.com/736x/c1/af/62/c1af624f0820faf74b1665080b8133a8.jpg',
     intro : 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. In quisquam, consequuntur officiis nobis commodi tenetur officia.',
     tag : 'Underpaid'
    }
  ]
  return (
   <div className="h-screen w-full">
    <Top />
    <Center user = {user} />

    </div>
  )
}

export default App
