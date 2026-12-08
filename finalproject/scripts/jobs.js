// Dialog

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
    saveJob.setAttribute("href", "#");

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

  });

    
};

getJobDetails();



