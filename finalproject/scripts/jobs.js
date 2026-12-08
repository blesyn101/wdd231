const jobContainer = document.querySelector("#job-container");

async function getJobDetails() {
  try {
    const response = await fetch("data/jobs.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
      console.table(data);
      displayJobs(data);
  } catch (error) {
    console.error(error);
  }
}



const displayJobs = (jobs) => {
  jobs.forEach((job) => {
    // Create elements to add to jobContainer
    
    const jobItem = document.createElement("div");
    const jobTitle = document.createElement("h3");
    const infoDiv = document.createElement("div");
    const company = document.createElement("p");
    const location = document.createElement("p");

    const infoDiv2 = document.createElement("div");
    const viewDetails = document.createElement("a");
      const saveJob = document.createElement("a");
      
      const category = document.createElement('p');

    // Add content to element
    jobTitle.textContent = `${job.jobTitle}`;
    company.textContent = job.companyName;
    location.textContent = job.location;

    viewDetails.textContent = "View details";
    viewDetails.setAttribute("href", job.applicationLink);

    saveJob.textContent = "Save job";
    saveJob.setAttribute("href", "#");

    // Add clasess
    jobItem.classList.add("job-item");
    infoDiv.classList.add("job-info");

    // Append the div with the created elements
      infoDiv.appendChild(company);
      infoDiv.appendChild(location);
      infoDiv2.appendChild(viewDetails);
      infoDiv2.appendChild(saveJob);
      jobItem.appendChild(jobTitle);
      jobItem.appendChild(infoDiv);
      jobItem.appendChild(infoDiv2);

    //   add item to main container
    jobContainer.appendChild(jobItem);
  });
};

getJobDetails();

// async function getJobDetails() {
//     const response = await fetch('data/jobs.json');
//     const data = await response.json();
//     console.table(data);
// }
// getJobDetails();
