import { Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider } from 'react-router-dom';
import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import NotFoundPage from './pages/NotFoundPage';
import MainLayout from './layout/MainLayout';
import JobPage, { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';

const App = () => {
  // Function to add a new job via POST request
  const addJob = async (jobData) => {
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body : JSON.stringify(jobData)
    })

    return;
  }

  // Function to delete a job via DELETE request
  const deleteJob = async (jobId) => {
    //console.log(`Job with ID ${jobId} deleted.`);
    const res = await fetch (`/api/jobs/${jobId}`, {
      method: 'DELETE'
    });
    
  }

  // Function to update a job via PUT request
  const updateJob = async (jobData) => {
    const res = await fetch(`/api/jobs/${jobData.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(jobData)
    });
    
    return;
  };
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={ <MainLayout/> }>
        <Route index element={ <HomePage/> }/>
        <Route path='/jobs' element={ <JobsPage/> }/>
        <Route 
          path='/jobs/:id' 
          element={ <JobPage deleteJob={deleteJob}/> } 
          loader={jobLoader}
        />
        <Route 
          path='/jobs/add' 
          element={ <AddJobPage addJobSubmit={addJob}/> }
        />
        <Route 
          path='/jobs/:id' 
          element={ <JobPage deleteJob={deleteJob}/> } 
          loader={jobLoader}
        />
        <Route 
          path='/jobs/edit/:id' 
          element={ <EditJobPage updateJobSubmit={updateJob} /> } 
          loader={jobLoader}
        />
        <Route path='*' element={ <NotFoundPage/> }/>
      </Route>
    )
  );

  return <RouterProvider router={ router }/>
}

export default App