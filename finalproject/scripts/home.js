const jobContainer = document.querySelector("#job-container");

async function getJobDetails() {
  try {
    const response = await fetch("data/jobs.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
      const data = await response.json();
      
      const selectedJobs = [];

      //   select 4 jobs to display
      while (selectedJobs.length < 4 && data.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.length);

          //   push selected jobs to display
          selectedJobs.push(data[randomIndex])
      }
    displayJobs(selectedJobs); // display the 4 selected job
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
    const category = document.createElement("p");

    const infoDiv2 = document.createElement("div");
    const viewDetails = document.createElement("button");
    const saveJob = document.createElement("button");

    // Add content to element
    jobTitle.textContent = job.jobTitle;
    company.textContent = job.companyName;
    location.textContent = job.location;

    // Add classes
    jobItem.classList.add("job-item");
    infoDiv.classList.add("job-info");

    // Append the div with the created elements
    infoDiv.appendChild(company);
    infoDiv.appendChild(location);
    infoDiv2.appendChild(viewDetails);
    jobItem.appendChild(jobTitle);
    jobItem.appendChild(infoDiv);

    //   add item to main container
    jobContainer.appendChild(jobItem);
  });
};

getJobDetails();
