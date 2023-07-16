import React from 'react';

function SignUp() {
  const [accountType, setAccountType] = useState('employer');

  return (
    <section
      className='fixed flex top-0 bottom-0 left-0 right-0  p-12 w-full h-full '
      style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
    >
      <div className='bg-white   p-8 m-auto w-full md:w-4/5 xl:w-2/5 rounded-lg h-full overflow-y-auto'>
        <GrClose className='text-4xl ml-auto bg-lgray p-2 hover:bg-dgray rounded-md' />

        <h1 className='text-center text-black font-bold text-3xl py-6'>
          Create a free forEntry Account
        </h1>
        <form action='' className='flex flex-col gap-6'>
          <div className='flex flex-col gap-2'>
            <label htmlFor='' className='text-lg text-dgray'>
              Email
            </label>
            <input
              type='email'
              className='bg-lgray h-12 rounded-md outline-none p-2'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor='' className='text-lg text-dgray'>
              Password
            </label>
            <input
              type='password'
              className='bg-lgray h-12 rounded-md outline-none p-2'
            />
          </div>
          <div className='flex flex-col gap-2 mt-4'>
            <label htmlFor='' className='font-bold'>
              Account Type
            </label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className='bg-vlblue rounded outline-one p-4'
            >
              <option value='employer'>Employer</option>
              <option value='candidate'>Candidate</option>
            </select>
          </div>
          <button className='bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray'>
            Register
          </button>
        </form>
        <h1 className='text-center font-bold mb-2'> OR</h1>
        <button className='bg-dgray w-full font-bold hover:bg-lgray h-12 rounded-md text-lgray hover:text-dgray'>
          SignUp with Google
        </button>
      </div>
    </section>
  );
}

export default SignUp;
