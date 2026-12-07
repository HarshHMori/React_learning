import Card from './components/Card'


const App = () => {
  
  
  const job_openings = [
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      company: "Google",
      datePosted: "2 days ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
      company: "Amazon",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$32/hour",
      location: "Bengaluru, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
      company: "Meta",
      datePosted: "1 week ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$48/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
      company: "Apple",
      datePosted: "3 days ago",
      post: "iOS App Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$42/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
      company: "Microsoft",
      datePosted: "10 days ago",
      post: "Cloud Solutions Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$45/hour",
      location: "Pune, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
      company: "Netflix",
      datePosted: "2 weeks ago",
      post: "Backend Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$55/hour",
      location: "Bengaluru, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
      company: "NVIDIA",
      datePosted: "4 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
      company: "Adobe",
      datePosted: "3 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$28/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
      company: "Oracle",
      datePosted: "6 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$38/hour",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
      company: "Salesforce",
      datePosted: "10 weeks ago",
      post: "DevOps Engineer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$46/hour",
      location: "Gurugram, India"
    }
  ];


  return (
    <div className='parent'>
      {job_openings.map(function(elem, idx){
        return <div key={idx}>
          <Card company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} />
        </div>
      })}
    </div>
  )
}

export default App