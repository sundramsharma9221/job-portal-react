
import Card from './componants/Card'


const App = () => {
    
const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs18efuMTNPZmW0BE8cD4aI2J9ZGbWFTL4QQ&s",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5rWZfaHFA2ELPky0Ya160YwPmnPIkwssD4Q&s",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT05HCETd2qH-Hwon4UW7qa1mRIvDZOqotkw&s",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Cupertino, California"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuYra-9rZ3nOandWR3-Vj2zZCfHUVf_c25oA&s",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$48/hour",
    location: "Menlo Park, California"
  },
  {
    brandLogo: "https://imgs.search.brave.com/OkEKmNpOGwqjMqucY74nAB_p3y2B-LTUnA6ABNTEzVw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/dmVjdG9yc3RvY2su/Y29tL2kvNTAwcC8z/OS84Ny9hbWF6b24t/bG9nby1zbWlsZS1p/Y29uLXZlY3Rvci0z/NDI0Mzk4Ny5qcGc",
    companyName: "Amazon",
    datePosted: "3 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Seattle, Washington"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLS8Yw6LV0Z6X4A-wKyNOAB0fbmpMx6tIeLQ&s",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Los Gatos, California"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvkRmsL7mAkXKS19fL0lQAMsck4AjD1WZy4Q&s",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$62/hour",
    location: "Santa Clara, California"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd4VkquIw02P3tfo4PaanET87YCqwY3WqB9Q&s",
    companyName: "Adobe",
    datePosted: "8 weeks ago",
    post: "JavaScript Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9oHDEeoRfBwTGeNDmVP1e8SuZlbZP3byU1w&s",
    companyName: "Salesforce",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$53/hour",
    location: "San Francisco, California"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCkRWeXN7tDfhA3nOMMPrtQa0pAAsDzfnyow&s",
    companyName: "Oracle",
    datePosted: "10 weeks ago",
    post: "Database Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$57/hour",
    location: "Austin, Texas"
  }
];
console.log(jobOpenings);
  return(
      <div className='parant'>
     
       {jobOpenings.map(function(elem,idx){
       

        return <div key={idx}>
           <Card  compny={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} loca={elem.location} date={elem.datePosted} logo={elem.brandLogo}/>
        </div>
       })}
      </div>
    
      )
}

export default App
