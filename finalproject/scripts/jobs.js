// filter search
const params = new URLSearchParams(window.location.search);

// retrieve value user enter from job.html
const keyword = params.get("keyword");
const category = params.get("job-category"); //i will come back to this

// Get a reference to the dialog element
const mydialog = document.querySelector("#mydialog");
const mytitle = document.querySelector("#mydialog h2");
const myclose = document.querySelector("#mydialog button");
const myinfo = document.querySelector("#mydialog p");

myclose.addEventListener("click", () => mydialog.close());

const jobContainer = document.querySelector("#job-container");

async function getJobDetails() {
  try {
    const response = await fetch("data/jobs.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    // console.table(data);

    // check if user enter a keyword, call searchJobs or else call displayJobs to display all jobs
    if (keyword) {
      searchJobs(data);
    } else {
      displayJobs(data);
    }
  } catch (error) {
    console.error(error);
  }
}

// function to handle searchjobs
function searchJobs(data) {
  const filteredJobs = data.filter((job) => {
    const searchContent = `${job.jobTitle} ${job.companyName} ${job.category}`;
    const keywordFilter = searchContent.toLowerCase().includes(keyword.toLowerCase());
    return keywordFilter;
  })
  // display the filteresearch
  if (filteredJobs.length === 0) {
    jobContainer.textContent = "Job Not found"
  } else {
    displayJobs(filteredJobs);
  }
  
}

// Local storage. Retrieve savedJobs
let savedJobs = localStorage.getItem("savedJobs");
// Check if jobs were previously saved
if (savedJobs) {
  savedJobs = JSON.parse(savedJobs); //Convert string job retrieved from Local Storage back into a js array.
} else {
    savedJobs = [];
}

const displayJobs = (jobs) => {
    jobContainer.innerHTML = "";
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
    category.textContent = job.category;

    viewDetails.textContent = "View details";

    saveJob.textContent = "Save job";

    jobItem.setAttribute("data-category", job.category);

    // Add classes
    jobItem.classList.add("job-item");
    infoDiv.classList.add("job-info");
    viewDetails.classList.add("job-dialog");

    // Append the div with the created elements
    infoDiv.appendChild(company);
    infoDiv.appendChild(location);
    infoDiv.append(category);
    infoDiv2.appendChild(viewDetails);
    infoDiv2.appendChild(saveJob);
    jobItem.appendChild(jobTitle);
    jobItem.appendChild(infoDiv);
    jobItem.appendChild(infoDiv2);

    //   add item to main container
    jobContainer.appendChild(jobItem);

    //  view details in the modal
    viewDetails.addEventListener("click", () => {
      mytitle.textContent = job.jobTitle;

      myinfo.innerHTML = `
        <p><strong>company: </strong> ${job.companyName}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Category:</strong> ${job.category}</p>
        <p><strong>Description:</strong> ${job.description}</p>
        `;
      mydialog.showModal();
    });
      
      // event listerner to add job
      saveJob.addEventListener("click", () => {
          // Check if the job has already been saved
          let jobExists = false;

          //  Check every job inside savedjob and check if it exist
          savedJobs.forEach((savedJob) => {
              if (savedJob.jobTitle === job.jobTitle) {
                  jobExists = true;
              }
          });

          if (jobExists) {
            saveJob.textContent = "Already saved"
          } else {
              savedJobs.push(job);

              localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
          }
          
      })
      
  });
};

getJobDetails();
