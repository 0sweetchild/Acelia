import React from 'react'

function Home() {
  return (
    <>
    <div className='mt-10 ml-20 mr-20 flex gap-10' >
      <div className='mt-20'>
        <h1 className='text-6xl  '>Strategic Insights, Customized Solutions</h1>
        <p>Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.</p>
      <button className='bg-black text-white mt-3 p-4 w-full mr-10 rounded-sm'>Get Started</button>
      </div>
    <img src="https://cdn.cosmos.so/fe5c4dfa-b893-4982-98e6-e9333b661dd6?format=jpeg" alt=""  className='w-200 h-120 rounded-2xl'/>


    </div>
<div className='bg-black w-full h-120 mt-20 text-white'>
<h1 className='text-4xl text-center  flex justify-center p-20'>With over a decade of experience, we deliver <br /> tailored solutions that empower your business to grow</h1>
<div className='flex justify-center gap-20'>
  <div className='text-center'><h1 className='text-3xl'>95%</h1>
  <p>Complete customer  satisfaction</p></div>

  <div className='text-center'><h1 className='text-3xl'>95%</h1>
  <p>Complete customer  satisfaction</p></div>

  <div className='text-center'><h1 className='text-3xl'>95%</h1>
  <p>Complete customer  satisfaction</p></div>
</div>
</div>

<div className='mt-10 ml-20 mr-20'>
  <h1 className='flex gap-2 font-semibold text-2xl items-center'><div className='bg-black h-5  w-5 rounded-full'></div> Services</h1>
  <h1 className='text-6xl mt-10 font-medium'>Explore our <br /> service offerings</h1>
  <p className='mt-5'>Focused on your unique needs, our team delivers solutions that blend deep <br /> industry knowledge and cutting edge strategies to ensure lasting growth.</p>
</div>

    </>  
  )
}

export default Home