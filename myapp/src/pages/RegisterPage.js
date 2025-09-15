import { useState } from 'react';
import './RegisterPage.css';
import { RegisterApi } from '../services/Api';

export default function RegisterPage() {
  const initialStateErrors = {
    email: { required: false },
    password: { required: false },
    name: { required: false },
    custom_error: null,
  };

  const [errors, setErrors] = useState(initialStateErrors);

  const [loading, setLoading] = useState(false); // fixed casing

  const [inputs, setInputs] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    let errors = { ...initialStateErrors };
    let haserror = false;
    if (inputs.name === '') {
      errors.name.required = true;
      haserror = true;
    }
    if (inputs.email === '') {
      errors.email.required = true;
       haserror = true;
    }
    if (inputs.password === '') {
      errors.password.required = true;
       haserror = true;
    }


    if (!haserror){
      setLoading(true)
      RegisterApi(inputs).then((response)=>{
        console.log(response);
      }).catch((err)=>{
          console.log(err);
      }).finally(()=>{
           setLoading(false);
      })
    }
    setErrors(errors);
  };

  const handleInput = (event) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value });
  };

  return (
    <section className="register-block">
      <div className="container">
        <div className="row">
          <div className="col register-sec">
            <h2 className="text-center">Register Now</h2>
            <form onSubmit={handleSubmit} className="register-form" action="">
              <div className="form-group">
                <label htmlFor="name" className="text-uppercase">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  onChange={handleInput}
                  name="name"
                  id="name"
                />
                {errors.name.required && (
                  <span className="text-danger">Name is required.</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="text-uppercase">
                  Email
                </label>
                <input
                  type="text"
                  className="form-control"
                  onChange={handleInput}
                  name="email"
                  id="email"
                />
                {errors.email.required && (
                  <span className="text-danger">Email is required.</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="text-uppercase">
                  Password
                </label>
                <input
                  className="form-control"
                  type="password"
                  onChange={handleInput}
                  name="password"
                  id="password"
                />
                {errors.password.required && (
                  <span className="text-danger">Password is required.</span>
                )}
              </div>

              <div className="form-group">
                {errors.custom_error && (
                  <span className="text-danger">{errors.custom_error}</span>
                )}

                {loading && (
                  <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                )}

                <input
                  type="submit"
                  className="btn btn-login float-right"
                  value="Register" disabled={loading} />
              </div>

              <div className="clearfix"></div>
              <div className="form-group">
                Already have an account? Please{' '}
                {/* better accessibility: use Link (react-router-dom) or button */}
                <a href="/login">Login</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

   
   