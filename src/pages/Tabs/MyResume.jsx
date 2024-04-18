import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import state from "../../store/state";
import { useSnapshot } from "valtio";
import UpdateProfile from "../../components/UpdateProfile";
import Doc from "../../assets/doc-round_svgrepo.com.svg";
import { BsEye, BsThreeDotsVertical } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";
import {languagesList,educationList,workExperienceList, certificationsList} from "../../store/resume"

const MyResume = () => {

 
  const navigate=useNavigate()
  const snap = useSnapshot(state);
  const [skillsList,setSkillsList]=useState([{id:"1",skill:"Agile"},{id:"2",skill:" C#"},{id:"3",skill:"Java"},{id:"4",skill:"HTML"},{id:"5",skill:"UI/UX"}])
  const [Edit,setEdit]=useState({
    property:"none",
    skillIndex:0,
    value:""
  })
  
  
  useEffect(() => {
    state.tab = "myResume";
    return () => {
      state.tab = "";
    };
  }, []);
// const setSkill= (index)=>{
//   const skills=skillsList
//   skills[index]="changed"
//   setSkillsList(skills)
//   console.log(skillsList);
// }
console.log(Edit);
  // This is function renders skills for skill section
  const Skills = () => {
    return (

      <div>
          <div className="flex justify-between mt-8">
                  <p className="font-semibold">Skills</p>
                  <small onClick={()=>setEdit({
                    property:"skill",
                    value:"",
                    skillIndex:skillsList.length
                  })} 
                  className="text-dblue font-semibold cursor-pointer">Add Skills</small>
                </div>
        <div className="gap-4 mt-4 flex flex-wrap">
        {skillsList.map((skill,index)=>{
          return(
            <span onClick={()=>{
              setEdit({
                property:"skill",
                skillIndex:index,
                value:skill.skill
              })
            }} className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center cursor-pointer">
            {skill.skill}
          </span>
          )
        })}
        </div>
      </div>
    );
  };


  const Certifications = ()=>{
    return(
              <div className="mt-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Certifications</p>
                  <small className="text-dblue font-semibold cursor-pointer">
                    Add Certifications
                  </small>
                </div>
              </div>
    )
  }

  const Languages = ()=>{
    return(
              <div className="mt-8 mb-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Languages</p>
                  <small className="text-dblue font-semibold cursor-pointer">
                    Add Languages
                  </small>
                </div>
              </div>
    )
  }


  const WorkExperience = ()=>{
    return(
    <div className="mt-8">
      <div className="flex justify-between">
        <p className="font-semibold">Work Experience</p>
        <small 
          onClick={()=>setEdit({
            property:"workExperience",
            value:"",
            skillIndex:workExperienceList.length
          })} 
        className="text-dblue font-semibold cursor-pointer">
          Add Work Experience
        </small>
      </div>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-2">
        {workExperienceList.map((experience,index)=>{
          return(
                  <div onClick={()=>{
                    setEdit({
                      property:"workExperience",
                      skillIndex:index,
                      value:{
                        company:experience.company,
                        role:experience.role
                      }
                    })
                  }} className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                    <span>
                      <p className="font-semibold text-sm">{experience.company}</p>
                      <small>{experience.role}</small>
                    </span>
                    <span className="my-auto">
                      <BiEditAlt />
                    </span>
                  </div>
          )
        })}
      </div>
    </div>
    )
  }

  const Education = ()=> {
    return(
              <div className="mt-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Education</p>
                  <small
                    onClick={()=>setEdit({
                      property:"education",
                      value:"",
                      skillIndex:educationList.length
                    })} 
                  className="text-dblue font-semibold cursor-pointer">
                    Add Education
                  </small>
                </div>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-2">
                  {educationList.map((education,index)=>{
                    return(
                          <div onClick={()=>{
                            setEdit({
                              property:"education",
                              skillIndex:index,
                              value:{
                                degree:education.degree,
                                fieldOfStudy:education.fieldOfStudy
                              }
                            })
                          }} className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                            <span>
                              <p className="font-semibold text-sm">{education.degree}</p>
                              <small>{education.fieldOfStudy}</small>
                            </span>
                            <span className="my-auto">
                              <BiEditAlt />
                            </span>
                          </div>
                    )
                  })}
                </div>
              </div>
    )
  }

  const SkillsPopup=()=>{
    
    return(
          <div className={`fixed flex items-center justify-center h-screen w-screen bg-black top-0 left-0 z-40  ${Edit.property==="skill"?"":"hidden"}`}
    style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
    >
      <div className="relative bg-white   p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 rounded-lg max-h-screen overflow-y-auto">
        <div onClick={()=>setEdit({showPopup:false})} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
          <span className=" text-xl text-white pb-1">x</span>
        </div>
        <h1 className="w-full pb-2 text-center font-bold text-dblue">Notifications</h1>
           
           <div className='flex flex-col gap-1 text-sm'>
          <label htmlFor=''>
            Skill
          </label>
          <input value={value}
              type="text"
               onChange={(e)=>setValue(e.target.value)}
              /> 
        </div>
      </div>
    </div>
    
    )
  }
  
  return (
    <section className="flex justify-center align-center pt-5 pb-8">
      <div className="w-11/12 mx-auto">
        <div>
          <div>
            <h1 className="text-4xl text-dblue font-semibold mb-4" onClick={()=>{setSkill(Edit.skillIndex,)}}>
              My Resume
            </h1>
            <p className="mb-8">Add and Update your Resume</p>
          </div>
          {/* update profile image section */}

          <section>
            <UpdateProfile />
          </section>

          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">Added Resume</p>
                <p>Update your personal experience information</p>
              </div>
              <div onClick={()=> navigate("/resume")} className="mt-4">
                <div  className="cursor-pointer py-1 px-4 border border-dblue rounded-md flex justify-between">
                  <div className="flex gap-4">
                    <span>
                      <img src={Doc} alt="" />
                    </span>
                    <span className="my-auto">
                      <p>Petr_Xander_resume1.pdf</p>
                      <small className="text-dgray">
                        Added 24 August, 2023
                      </small>
                    </span>
                  </div>
                  <div className="flex gap-4 my-auto">
                    <span>
                      <BsEye />
                    </span>
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  </div>
                </div>
              </div>
              <div onClick={()=> navigate("/resume")} className="mt-4">
                <div className="py-1 px-4 cursor-pointer border border-dblue rounded-md flex justify-between">
                  <div className="flex gap-4">
                    <span>
                      <img src={Doc} alt="" />
                    </span>
                    <span className="my-auto">
                      <p>Petr_Xander_resume2.pdf</p>
                      <small className="text-dgray">
                        Added 14 August, 2023
                      </small>
                    </span>
                  </div>
                  <div className="flex gap-4 my-auto">
                    <span>
                      <BsEye />
                    </span>
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-center gap-8">
                <button className="bg-dblue p-2 text-white rounded-md text-xs md:text-sm">
                  Upload new picture
                </button>
                <button className="bg-black p-2 text-white rounded-md text-xs md:text-sm">
                  Remove
                </button>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Resume Highlights
                </p>
                <p>
                  Update Qualifications and Skills to match job and employers to
                  find you
                </p>
              </div>
                <Education/>
              <hr className="mt-6 text-lgray" />
                <Skills />
              <hr className="mt-6 text-lgray" />
                <WorkExperience/>
              <hr className="mt-6 text-lgray" />
                  <Certifications/>
              <hr className="mt-6 text-lgray" />
              <Languages/>
            </div>
          </section>
        </div>
      </div>

      {/* begining of skill popup */}
      <div className={`fixed flex items-center justify-center h-screen w-screen bg-black p-4 top-0 left-0 z-40  ${Edit.property==="skill"?"":"hidden"}`}
        style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
      >
        <div className="relative bg-white   p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 max-w-lg rounded-lg max-h-screen overflow-y-auto">
          <div onClick={()=>setEdit({showPopup:false})} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
            <span className=" text-xl text-white pb-1">x</span>
          </div>
          <h1 className="w-full pb-2 text-center font-bold text-dblue">Notifications</h1>
            
            <div className='flex flex-col gap-2 text-sm'>
            <label htmlFor=''>
              Skill
            </label>
            <input value={Edit.value}
                type="text"
                className="border border-dblue rounded-md outline-none p-2"
                onChange={(e)=>setEdit({...Edit,value:e.target.value})}
            /> 
            <div className="grid grid-cols-2  gap-4 mt-4 w-full">
              <button onClick={()=>setEdit({...Edit,property:"none"})} className="cursor-pointer text-white w-full bg-dblue px-6 xs:px-12 py-2 rounded-md">Save</button>
              <button onClick={()=>setEdit({...Edit,property:"none"})} className="cursor-pointer text-dblue w-full border border-dblue rounded-md px-6 xs:px-12 py-2">Cancel</button>
            </div>
          </div>
          
        </div>
      </div>
      {/* end of skill popup */}
      <div className={`fixed flex items-center justify-center h-screen w-screen bg-black p-6 top-0 left-0 z-40  ${Edit.property==="education"?"":"hidden"}`}
        style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
      >
        <div className="flex flex-col gap-4 relative bg-white   p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 rounded-lg max-h-screen overflow-y-auto">
          <div onClick={()=>setEdit({...Edit,property:"none",value:{degree:"",fieldOfStudy:""}})} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
            <span className=" text-xl text-white pb-1">x</span>
          </div>
          <h1 className="w-full pb-2 text-center font-bold text-dblue">Education</h1>
            
            <div className='flex flex-col gap-1 text-sm'>
              <label htmlFor=''>
                Degree
              </label>
              <input 
                  value={Edit.property==="education"?Edit.value.degree:""}
                  type="text"
                  className="border border-dblue rounded-md outline-none p-2"
                  onChange={(e)=>{
                    
                    setEdit({...Edit,value:{...Edit.value,degree:e.target.value}})
                    console.log();
                  }}
              /> 
            </div>
            <div className='flex flex-col gap-1 text-sm'>
              <label htmlFor=''>
                Field of Study
              </label>
              <input 
                  value={Edit.property==="education"?Edit.value.fieldOfStudy:""}
                  type="text"
                  className="border border-dblue rounded-md outline-none p-2"
                  onChange={(e)=>{
                    
                    setEdit({...Edit,value:{...Edit.value,fieldOfStudy:e.target.value}})
                    console.log();
                  }}
              /> 
            </div>
            <div className="grid grid-cols-2  gap-4 mt-4 w-full">
              <button onClick={()=>setEdit({...Edit,property:"none",value:{degree:"",fieldOfStudy:""}})} className="cursor-pointer text-white w-full bg-dblue px-6 xs:px-12 py-2 rounded-md">Save</button>
              <button onClick={()=>setEdit({...Edit,property:"none",value:{degree:"",fieldOfStudy:""}})} className="cursor-pointer text-dblue w-full border border-dblue rounded-md px-6 xs:px-12 py-2">Cancel</button>
            </div>
        </div>
      </div>

      {/* work experience section */}
      <div className={`fixed flex items-center justify-center h-screen w-screen bg-black p-6 top-0 left-0 z-40  ${Edit.property==="workExperience"?"":"hidden"}`}
        style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
      >
        <div className="flex flex-col gap-4 relative bg-white   p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 rounded-lg max-h-screen overflow-y-auto">
          <div onClick={()=>setEdit({...Edit,property:"none"})} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
            <span className=" text-xl text-white pb-1">x</span>
          </div>
          <h1 className="w-full pb-2 text-center font-bold text-dblue">Work Experience</h1>
            
            <div className='flex flex-col gap-1 text-sm'>
              <label htmlFor=''>
                Company
              </label>
              <input 
                  value={Edit.property==="workExperience"?Edit.value.company:""}
                  type="text"
                  className="border border-dblue rounded-md outline-none p-2"
                  onChange={(e)=>{
                    
                    setEdit({...Edit,value:{...Edit.value,company:e.target.value}})
                    console.log();
                  }}
              /> 
            </div>
            <div className='flex flex-col gap-1 text-sm'>
              <label htmlFor=''>
                Role
              </label>
              <input 
                  value={Edit.property==="workExperience"?Edit.value.role:""}
                  type="text"
                  className="border border-dblue rounded-md outline-none p-2"
                  onChange={(e)=>{
                    
                    setEdit({...Edit,value:{...Edit.value,role:e.target.value}})
                    console.log();
                  }}
              /> 
            </div>
            <div className="grid grid-cols-2  gap-4 mt-4 w-full">
              <button onClick={()=>setEdit({...Edit,property:"none"})} className="cursor-pointer text-white w-full bg-dblue px-6 xs:px-12 py-2 rounded-md">Save</button>
              <button onClick={()=>setEdit({...Edit,property:"none"})} className="cursor-pointer text-dblue w-full border border-dblue rounded-md px-6 xs:px-12 py-2">Cancel</button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default MyResume;
