import React from 'react'

function Heading({title}) {
  return (
    <>
    <div className="border-b pb-1 mb-4 flex justify-start">
          <h1 className="uppercase font-semibold text-xl ">{title}</h1>
        </div>
    </>
  )
}

export default Heading