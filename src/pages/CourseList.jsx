import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import Course from './Course'

const CourseList = () => {
  const [allCourses, setAllCourses] = useState([])
  const hasFetched = useRef(false)

  useEffect(() => {
    if (hasFetched.current) return
    hasFetched.current = true

    const getCourses = async () => {
      try {
        const res = await axios.get('http://localhost:3000/courses')
        setAllCourses(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    getCourses()
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap justify-center gap-8">
        {allCourses.map((el) => (
          <Course {...el} key={el.cid} />
        ))}
      </div>
    </div>
  )
}

export default CourseList
