import React from 'react'
import { useNavigate } from 'react-router-dom';
import { v4 as randomId } from 'uuid'
import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast/headless';
const AddCourse = () => {
  let navigate =  useNavigate()
  let [courseData , setCourseData] = useState({
      cid:randomId(),
      cname:'',
      course_image:'',
      course_fee:'',
      course_duration:'',
      course_author:''
  })
  let {cname , course_image , course_fee , course_duration , course_author} = courseData;

  let handleChange=(e)=>{
    let name=e.target.name;
    setCourseData({...courseData,[name]:e.target.value})
  }
  let handleSubmit= async(e)=>{
    e.preventDefault()
    if(course_image && cname){
      let response=await axios.post('http://localhost:3000/courses',courseData)
      if(response.status== 201){
        toast.success('course added successfully')
        navigate('/')
      }
      else{
        toast.error('enter valid data to add the course')
      }
      console.log(response);
      setCourseData({
        cname:'',
        course_image:'',
        course_fee:'',
        course_duration:'',
        course_author:''
      })
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <form className="w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-4" onSubmit={handleSubmit}>
    <h2 className="text-xl font-semibold text-gray-800 text-center">
      Add New Course
    </h2>

    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Course Name
      </label>
      <input
        type="text"
        name='cname'
        value={cname}
        onChange={handleChange}
        placeholder='enter course name'
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Course Image URL
      </label>
      <input
        name='course_image'
        value={course_image}
        onChange={handleChange}
        placeholder='enter course img url'
        type="url"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Course Price
      </label>
      <input
        name='course_fee'
        value={course_fee}
        onChange={handleChange}
        placeholder='enter price of the course'
        type="number"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Course Duration
      </label>
      <input
        name='course_duration'
        value={course_duration}
        onChange={handleChange}
        placeholder='enter course duration'
        type="text"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Course Author
      </label>
      <input
        name='course_author'
        onChange={handleChange}
        value={course_author}
        placeholder='enter course author'
        type="text"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
    >
      Add Course
    </button>
  </form>
</div>

  )
}

export default AddCourse