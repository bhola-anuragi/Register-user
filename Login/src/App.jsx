import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useForm } from "react-hook-form"
import axios from 'axios'

function App() {
  const [count, setCount] = useState(0)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    const userInfo = {
      fullname:data.fullname,
      email:data.email,
      password:data.password
    }

    await axios.post('http://localhost:4001/user/register',userInfo)
    .then((res) => {
      console.log(res.data)
      alert(res.data.message)
    })
    .catch((error) => {
      alert(error.response.data.message)
    })
  }
  
  return (
    <>
      <div className='mt-30 flex justify-center'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='flex border flex-col justify-center items-center px-10 gap-5 py-5'>
            <h1 className='text-4xl font-bold'>Register</h1>
            <div className=''>
              <label htmlFor="fullname">Enter fullname</label>
              <br />
              <input type='text' {...register("fullname", { required: true })} className='border p-2 w-md rounded-sm' placeholder='Ener fullname' id='fullname'/>
              <br />
              {/* errors will return when field validation fails  */}
              {errors.fullname && <span className='text-red-500'>This field is required</span>}
            </div>
            <div className=''>
              <label htmlFor="email">Enter Email</label>
              <br />
              <input type='email' {...register("email", { required: true })} className='border p-2 w-md rounded-sm' placeholder='Ener Email' id='email'/>
              <br />
              {/* errors will return when field validation fails  */}
              {errors.email && <span className='text-red-500'>This field is required</span>}
            </div>
            <div>
              <label htmlFor="password">Enter password</label>
              <br />
              <input type='password' {...register("password", { required: true })} className='border p-2 w-md rounded-sm' placeholder='Ener password' id='password'/>
              <br />
              {/* errors will return when field validation fails  */}
              {errors.password && <span className='text-red-500'>This field is required</span>}
            </div>

            <input type="submit" className='px-6 py-2 rounded-sm bg-blue-500 text-white cursor-pointer'/>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
