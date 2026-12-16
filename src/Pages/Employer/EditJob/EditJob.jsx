import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Wrapper from "../../../assets/wrappers/DashboardFormPage";
import FormRow from "../../../components/FormRow/FormRow";
import FormRowSelect from "../../../components/FormRow/FormRowSelect";
import FormRowTextArea from "../../../components/FormRowTextArea/FormRowTextArea";
import Loading from "../../../components/Loading/Loading";
import {
  clearValues,
  editJob,
  handleChange,
  setEditJob,
} from "../../../features/jobSlice/jobSlice";
import { mapJobFromDB } from "../../../utils/mappers";
import { loadSupabase } from "../../../utils/loadSupabase";

/**
 * EditJob page - Form for employers to edit existing job listings
 *
 * Features:
 * 1. Fetches job data by ID from URL params (/employer/edit-job/:id)
 * 2. Pre-fills form with existing job data using setEditJob action
 * 3. Editable fields: title, location, job_type, salary_min, salary_max, description, requirements, status
 * 4. Status dropdown with open/closed options
 * 5. Validates salary_max >= salary_min before submission
 * 6. Prevents editing jobs not owned by current employer (via RLS)
 * 7. Redirects to /employer dashboard with success message on submit
 *
 */
const EMPTY_ERRORS = { title: "", location: "", description: "", salary: "" };

const EditJob = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id: jobId } = useParams();

  const {
    isLoading,
    title,
    location,
    job_type,
    job_type_options,
    salary_min,
    salary_max,
    description,
    requirements,
    status,
    status_options,
    editJobId,
  } = useSelector((store) => store.job);

  const { user } = useSelector((store) => store.user);

  // Local state for fetching and validation
  const [isFetching, setIsFetching] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [fieldErrors, setFieldErrors] = useState(EMPTY_ERRORS);

  /**
   * Fetch job data on component mount
   * Verifies ownership via RLS - only employer's own jobs will be returned
   */
  useEffect(() => {
    const fetchJob = async () => {
      if (!jobId) {
        setFetchError("Invalid job ID");
        setIsFetching(false);
        return;
      }

      try {
        const supabase = await loadSupabase();
        // Fetch job by ID - RLS ensures only owner can access for editing
        const { data, error } = await supabase
          .from("jobs")
          .select("*")
          .eq("id", jobId)
          .single();

        if (error) {
          // Handle "not found" case - could mean job doesn't exist or user doesn't own it
          if (error.code === "PGRST116") {
            setFetchError(
              "Job not found or you don't have permission to edit it",
            );
          } else {
            setFetchError(error.message || "Failed to load job");
          }
          setIsFetching(false);
          return;
        }

        if (!data) {
          setFetchError("Job not found");
          setIsFetching(false);
          return;
        }

        // Additional check: verify the current user is the employer who owns this job
        if (data.employer_id !== user?.id) {
          setFetchError("You don't have permission to edit this job");
          setIsFetching(false);
          return;
        }

        // Map and dispatch to populate form
        const job = mapJobFromDB(data);
        dispatch(setEditJob(job));
        setIsFetching(false);
      } catch (err) {
        console.error("Error fetching job:", err);
        setFetchError("Failed to load job. Please try again.");
        setIsFetching(false);
      }
    };

    fetchJob();

    // Cleanup: clear form values when unmounting
    return () => {
      dispatch(clearValues());
    };
  }, [jobId, user?.id, dispatch]);

  /**
   * Handle form field changes and dispatch to Redux store
   */
  const handleJobInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    dispatch(handleChange({ name, value }));

    // Clear a field's error as soon as the user starts correcting it
    const errorKey =
      name === "salary_min" || name === "salary_max" ? "salary" : name;
    if (fieldErrors[errorKey]) {
      setFieldErrors((prev) => ({ ...prev, [errorKey]: "" }));
    }
  };

  /**
   * Validate required fields and the salary range (max >= min when both set)
   * @returns {boolean} True if valid, false otherwise
   */
  const validateForm = () => {
    const errors = {
      title: title.trim() ? "" : "Job title is required",
      location: location.trim() ? "" : "Location is required",
      description: description.trim() ? "" : "Job description is required",
      salary:
        salary_min && salary_max && Number(salary_max) < Number(salary_min)
          ? "Maximum salary must be greater than or equal to minimum salary"
          : "",
    };
    setFieldErrors(errors);
    return !Object.values(errors).some(Boolean);
  };

  /**
   * Handle form submission
   * Validates required fields and salary range, then dispatches editJob
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate fields; errors render inline next to each input
    if (!validateForm()) {
      return;
    }

    // Dispatch editJob thunk with job ID and updated data
    const result = await dispatch(
      editJob({
        jobId: editJobId,
        job: {
          title,
          location,
          job_type,
          salary_min,
          salary_max,
          description,
          requirements,
          status,
        },
      }),
    );

    // On success, redirect to employer dashboard
    if (!result.error) {
      navigate("/employer");
    }
  };

  /**
   * Handle cancel - clear form and navigate back to dashboard
   */
  const handleCancel = () => {
    dispatch(clearValues());
    navigate("/employer");
  };

  // Show loading state while fetching job data
  if (isFetching) {
    return (
      <Wrapper>
        <Loading />
      </Wrapper>
    );
  }

  // Show error state if job couldn't be loaded
  if (fetchError) {
    return (
      <Wrapper>
        <div className="form">
          <h1>Error</h1>
          <p className="fetch-error">{fetchError}</p>
          <button
            type="button"
            className="btn btn-block"
            onClick={() => navigate("/employer")}
          >
            Back to Dashboard
          </button>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <h1>Edit Job</h1>

        {/* Display company name from profile (read-only) */}
        <p className="form-subtitle">
          Editing job for:{" "}
          <strong>{user?.company_name || "Your Company"}</strong>
        </p>

        <div className="form-center">
          {/* Title - Required */}
          <FormRow
            type="text"
            name="title"
            labelText="Job Title *"
            value={title}
            handleChange={handleJobInput}
            error={fieldErrors.title}
          />

          {/* Location - Required */}
          <FormRow
            type="text"
            name="location"
            labelText="Location *"
            value={location}
            handleChange={handleJobInput}
            error={fieldErrors.location}
          />

          {/* Job Type - Required (select) */}
          <FormRowSelect
            name="job_type"
            labelText="Job Type *"
            value={job_type}
            handleChange={handleJobInput}
            list={job_type_options}
          />

          {/* Status - Open/Closed (select) */}
          <FormRowSelect
            name="status"
            labelText="Job Status *"
            value={status}
            handleChange={handleJobInput}
            list={status_options}
          />

          {/* Salary Min - Optional */}
          <FormRow
            type="number"
            name="salary_min"
            labelText="Minimum Salary"
            value={salary_min}
            handleChange={handleJobInput}
          />

          {/* Salary Max - Optional with validation */}
          <div className="form-row">
            <label htmlFor="salary_max" className="form-label">
              Maximum Salary
            </label>
            <input
              id="salary_max"
              type="number"
              name="salary_max"
              value={salary_max}
              onChange={handleJobInput}
              className="form-input"
              aria-describedby={fieldErrors.salary ? "salary-error" : undefined}
              aria-invalid={fieldErrors.salary ? "true" : undefined}
            />
            {fieldErrors.salary && (
              <p id="salary-error" className="field-error" role="alert">
                {fieldErrors.salary}
              </p>
            )}
          </div>

          {/* Description - Required (textarea, spans full width) */}
          <div className="form-full-width">
            <FormRowTextArea
              name="description"
              labelText="Job Description *"
              value={description}
              handleChange={handleJobInput}
              required
              error={fieldErrors.description}
            />
          </div>

          {/* Requirements - Optional (textarea, spans full width) */}
          <div className="form-full-width">
            <FormRowTextArea
              name="requirements"
              labelText="Requirements"
              value={requirements}
              handleChange={handleJobInput}
            />
          </div>

          {/* Action buttons */}
          <div className="btn-container">
            <button
              type="button"
              className="btn btn-block clear-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-block submit-btn"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </Wrapper>
  );
};

export default EditJob;
