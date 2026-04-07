import React from 'react'

const Course = ({
  cname,
  course_image,
  course_fee,
  course_duration,
  course_author,
}) => {
  return (
    <div className="flex w-70 flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      
      {/* Image */}
      <img
        src={course_image}
        alt={cname}
        className="h-44 w-full object-cover"
      />

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 text-lg font-semibold text-gray-800">
          {cname}
        </h3>

        <p className="text-sm text-gray-500">
          By {course_author}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Duration: {course_duration}
        </p>

        {/* Push footer to bottom */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-blue-600">
            ₹{course_fee}
          </span>

          <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">
            View
          </button>
        </div>
      </div>

    </div>
  )
}

export default Course