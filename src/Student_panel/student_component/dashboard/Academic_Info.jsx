import React from 'react'
import Heading from '../Heading'

function Academic_Info({data}) {
  console.log(data)
  return (  
    <div className="container-fluid mb-5">
      <div className="my-4 mx-3">
        <Heading title='Acedemic info'/>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-y-[40px]">
          
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
             
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Institute:</h1>
                <h2 className="text-md text-gray-700">{data?.institute}</h2>
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Course :</h1>
                <h2 className="text-md text-gray-700">{data?.course}</h2>
              </div>
              
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Subject :</h1>
                <h2 className="text-md text-gray-700">{data?.subject}</h2>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Academic_Info