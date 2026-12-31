import React from 'react'
import Card from './JobCard'
function App() {
  return (
    <div className='parent'>
      <Card 
      company="Amazon"
        date="5 days ago"
        role="Senior UI/UX Designer"
        salary="$120/hr"
        location="Mumbai, India"
        type="Part time"
        level="Senior level"
        logo="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"/>
      <Card
      company="Google"
        date="2 days ago"
        role="Frontend Developer"
        salary="$100/hr"
        location="Kathmandu, Nepal"
        type="Full time"
        level="Mid level"
        logo="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"/>
      <Card 
      
  company="Netflix"
  date="3 days ago"
  role="Backend Developer"
  salary="$150/hr"
  location="New York, USA"
  type="Full time"
  level="Senior level"
  logo="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
/>

<Card
  company="Microsoft"
  date="1 day ago"
  role="Software Engineer"
  salary="$130/hr"
  location="London, UK"
  type="Full time"
  level="Mid level"
  logo="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"

/>

<Card
  company="Meta"
  date="4 days ago"
  role="React Developer"
  salary="$110/hr"
  location="California, USA"
  type="Part time"
  level="Junior level"
  logo="https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png"

/>

<Card
  company="Apple"
  date="2 days ago"
  role="Product Designer"
  salary="$140/hr"
  location="California, USA"
  type="Full time"
  level="Senior level"
  logo="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
/>

</div>

)
}
      


export default App